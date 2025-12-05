require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const db = require('./db');
const { generateToken, authMiddleware } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3001;

// Rate limiting for auth endpoints
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // 10 attempts per window
    message: { error: 'Too many attempts. Please try again in 15 minutes.' },
    standardHeaders: true,
    legacyHeaders: false
});

// General rate limiter
const generalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 100, // 100 requests per minute
    message: { error: 'Too many requests. Please slow down.' }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(generalLimiter);

// Validation helpers
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePassword = (password) => {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    if (password.length < 8) return { valid: false, message: 'Password must be at least 8 characters' };
    if (!/[A-Z]/.test(password)) return { valid: false, message: 'Password must contain an uppercase letter' };
    if (!/[a-z]/.test(password)) return { valid: false, message: 'Password must contain a lowercase letter' };
    if (!/[0-9]/.test(password)) return { valid: false, message: 'Password must contain a number' };
    return { valid: true };
};

// Error handler wrapper
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// ============ AUTH ============

// Register
app.post('/api/auth/register', authLimiter, asyncHandler(async (req, res) => {
    const { email, password, name } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
    }

    if (!validateEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
        return res.status(400).json({ error: passwordCheck.message });
    }

    // Check if user exists
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (existing) {
        return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const result = db.prepare(`
        INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)
    `).run(email.toLowerCase(), passwordHash, name || null);

    const userId = result.lastInsertRowid;
    const token = generateToken(userId);

    res.json({
        token,
        user: { id: userId, email: email.toLowerCase(), name }
    });
}));

// Login
app.post('/api/auth/login', authLimiter, asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
    }

    // Find user
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());
    if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user.id);

    res.json({
        token,
        user: { id: user.id, email: user.email, name: user.name }
    });
}));

// Get current user
app.get('/api/auth/me', authMiddleware, (req, res) => {
    const user = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?').get(req.userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});

// ============ LOGS ============

app.get('/api/logs', authMiddleware, (req, res) => {
    const logs = db.prepare(`
        SELECT * FROM logs WHERE user_id = ? ORDER BY timestamp DESC
    `).all(req.userId);

    const parsed = logs.map(log => ({
        ...log,
        problemId: log.problem_id,
        problemTitle: log.problem_title,
        patterns: log.patterns ? JSON.parse(log.patterns) : [],
        sm2State: {
            repetitions: log.sm2_repetitions,
            easeFactor: log.sm2_ease_factor,
            interval: log.sm2_interval
        }
    }));

    res.json(parsed);
});

app.post('/api/logs', authMiddleware, (req, res) => {
    const {
        id, problemId, problemTitle, status, notes,
        patterns, difficulty, timeComplexity, spaceComplexity,
        reviewDate, timestamp, sm2State
    } = req.body;

    if (!problemId || !status) {
        return res.status(400).json({ error: 'problemId and status are required' });
    }

    const stmt = db.prepare(`
        INSERT INTO logs (
            id, user_id, problem_id, problem_title, status, notes,
            patterns, difficulty, time_complexity, space_complexity,
            review_date, timestamp, sm2_repetitions, sm2_ease_factor, sm2_interval
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
        id,
        req.userId,
        problemId,
        problemTitle,
        status,
        notes,
        JSON.stringify(patterns || []),
        difficulty,
        timeComplexity,
        spaceComplexity,
        reviewDate,
        timestamp,
        sm2State?.repetitions || 0,
        sm2State?.easeFactor || 2.5,
        sm2State?.interval || 0
    );

    res.json({ success: true, id });
});

app.get('/api/logs/due', authMiddleware, (req, res) => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const todayStr = today.toISOString();

    const logs = db.prepare(`
        SELECT l1.* FROM logs l1
        INNER JOIN (
            SELECT problem_id, MAX(timestamp) as max_ts
            FROM logs WHERE user_id = ?
            GROUP BY problem_id
        ) l2 ON l1.problem_id = l2.problem_id AND l1.timestamp = l2.max_ts
        WHERE l1.user_id = ? AND l1.review_date <= ?
        ORDER BY l1.review_date ASC
    `).all(req.userId, req.userId, todayStr);

    const parsed = logs.map(log => ({
        ...log,
        problemId: log.problem_id,
        problemTitle: log.problem_title,
        reviewDate: log.review_date,
        patterns: log.patterns ? JSON.parse(log.patterns) : []
    }));

    res.json(parsed);
});

// ============ CARD STATES ============

app.get('/api/card-states/:problemId', authMiddleware, (req, res) => {
    const state = db.prepare(`
        SELECT * FROM card_states WHERE user_id = ? AND problem_id = ?
    `).get(req.userId, req.params.problemId);

    if (state) {
        res.json({
            repetitions: state.repetitions,
            easeFactor: state.ease_factor,
            interval: state.interval
        });
    } else {
        res.json(null);
    }
});

app.get('/api/card-states', authMiddleware, (req, res) => {
    const states = db.prepare(`SELECT * FROM card_states WHERE user_id = ?`).all(req.userId);
    const result = {};
    states.forEach(s => {
        result[s.problem_id] = {
            repetitions: s.repetitions,
            easeFactor: s.ease_factor,
            interval: s.interval
        };
    });
    res.json(result);
});

app.put('/api/card-states/:problemId', authMiddleware, (req, res) => {
    const { repetitions, easeFactor, interval } = req.body;
    const problemId = req.params.problemId;

    const stmt = db.prepare(`
        INSERT INTO card_states (user_id, problem_id, repetitions, ease_factor, interval, last_review)
        VALUES (?, ?, ?, ?, ?, datetime('now'))
        ON CONFLICT(user_id, problem_id) DO UPDATE SET
            repetitions = excluded.repetitions,
            ease_factor = excluded.ease_factor,
            interval = excluded.interval,
            last_review = excluded.last_review
    `);

    stmt.run(req.userId, problemId, repetitions, easeFactor, interval);
    res.json({ success: true });
});

// ============ SETTINGS ============

app.get('/api/settings', authMiddleware, (req, res) => {
    const row = db.prepare(`SELECT data FROM settings WHERE user_id = ?`).get(req.userId);
    if (row) {
        res.json(JSON.parse(row.data));
    } else {
        res.json(null);
    }
});

app.put('/api/settings', authMiddleware, (req, res) => {
    const stmt = db.prepare(`
        INSERT INTO settings (user_id, data) VALUES (?, ?)
        ON CONFLICT(user_id) DO UPDATE SET data = excluded.data
    `);
    stmt.run(req.userId, JSON.stringify(req.body));
    res.json({ success: true });
});

// ============ STATS ============

app.get('/api/stats/patterns', authMiddleware, (req, res) => {
    const logs = db.prepare(`SELECT patterns, status FROM logs WHERE user_id = ?`).all(req.userId);
    const patternStats = {};

    logs.forEach(log => {
        const patterns = log.patterns ? JSON.parse(log.patterns) : [];
        patterns.forEach(pattern => {
            if (!patternStats[pattern]) {
                patternStats[pattern] = { total: 0, successful: 0 };
            }
            patternStats[pattern].total += 1;
            if (log.status === "First Try (Optimal)" || log.status === "First Try (Suboptimal)") {
                patternStats[pattern].successful += 1;
            }
        });
    });

    const result = Object.entries(patternStats).map(([pattern, stats]) => ({
        pattern,
        mastery: stats.total > 0 ? Math.round((stats.successful / stats.total) * 100) : 0,
        total: stats.total
    })).sort((a, b) => a.mastery - b.mastery);

    res.json(result);
});

// Streak calculation
app.get('/api/stats/streak', authMiddleware, (req, res) => {
    const logs = db.prepare(`
        SELECT DATE(timestamp) as date FROM logs 
        WHERE user_id = ? 
        GROUP BY DATE(timestamp)
        ORDER BY date DESC
    `).all(req.userId);

    if (logs.length === 0) {
        return res.json({ currentStreak: 0, longestStreak: 0 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate = null;

    for (const log of logs) {
        const logDate = new Date(log.date + 'T00:00:00');

        if (!lastDate) {
            // First log - check if it's today or yesterday
            const diffDays = Math.floor((today - logDate) / (1000 * 60 * 60 * 24));
            if (diffDays <= 1) {
                tempStreak = 1;
            }
        } else {
            const diffDays = Math.floor((lastDate - logDate) / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
                tempStreak++;
            } else {
                if (currentStreak === 0 && tempStreak > 0) {
                    currentStreak = tempStreak;
                }
                longestStreak = Math.max(longestStreak, tempStreak);
                tempStreak = 1;
            }
        }
        lastDate = logDate;
    }

    // Don't forget the last streak
    if (currentStreak === 0) currentStreak = tempStreak;
    longestStreak = Math.max(longestStreak, tempStreak);

    res.json({ currentStreak, longestStreak });
});

// Mastery score calculation
app.get('/api/stats/mastery', authMiddleware, (req, res) => {
    const logs = db.prepare(`SELECT status FROM logs WHERE user_id = ?`).all(req.userId);
    const cardStates = db.prepare(`SELECT repetitions FROM card_states WHERE user_id = ?`).all(req.userId);

    if (logs.length === 0) {
        return res.json({ masteryScore: 0, totalAttempts: 0, successfulAttempts: 0 });
    }

    let successfulAttempts = 0;
    logs.forEach(log => {
        if (log.status === "First Try (Optimal)" || log.status === "First Try (Suboptimal)") {
            successfulAttempts++;
        }
    });

    // Weight mastery by repetitions (problems with more reps are "more mastered")
    const avgReps = cardStates.length > 0
        ? cardStates.reduce((sum, s) => sum + s.repetitions, 0) / cardStates.length
        : 0;

    // Base mastery from success rate, boosted by repetitions
    const baseRate = (successfulAttempts / logs.length) * 100;
    const repBonus = Math.min(avgReps * 5, 20); // Max 20% bonus from reps
    const masteryScore = Math.min(100, Math.round(baseRate + repBonus));

    res.json({
        masteryScore,
        totalAttempts: logs.length,
        successfulAttempts,
        avgRepetitions: Math.round(avgReps * 10) / 10
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
