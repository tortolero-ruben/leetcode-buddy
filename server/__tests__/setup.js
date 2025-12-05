require('dotenv').config();
const request = require('supertest');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

// Use a separate test database
const testDbPath = path.join(__dirname, 'test.db');

// Clean up before tests
beforeAll(() => {
    // Remove old test database
    if (fs.existsSync(testDbPath)) {
        fs.unlinkSync(testDbPath);
    }
    // Set test database path
    process.env.DATABASE_PATH = testDbPath;
    process.env.JWT_SECRET = 'test_secret_key_for_testing';
    process.env.NODE_ENV = 'test';
});

// Clean up after tests
afterAll(() => {
    if (fs.existsSync(testDbPath)) {
        fs.unlinkSync(testDbPath);
    }
});

// Helper to create test app
let app;
const getApp = () => {
    if (!app) {
        // Clear require cache to get fresh app with test DB
        delete require.cache[require.resolve('../db')];
        delete require.cache[require.resolve('../index')];
        delete require.cache[require.resolve('../auth')];

        // Re-require with test database
        const express = require('express');
        const cors = require('cors');
        const bcrypt = require('bcryptjs');
        const db = require('../db');
        const { generateToken, authMiddleware } = require('../auth');

        app = express();
        app.use(cors());
        app.use(express.json());

        // Health check
        app.get('/api/health', (req, res) => {
            res.json({ status: 'ok' });
        });

        // Register
        app.post('/api/auth/register', async (req, res) => {
            try {
                const { email, password, name } = req.body;
                if (!email || !password) {
                    return res.status(400).json({ error: 'Email and password required' });
                }
                const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
                if (existing) {
                    return res.status(400).json({ error: 'Email already registered' });
                }
                const passwordHash = await bcrypt.hash(password, 10);
                const result = db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)').run(email.toLowerCase(), passwordHash, name || null);
                const userId = result.lastInsertRowid;
                const token = generateToken(userId);
                res.json({ token, user: { id: userId, email: email.toLowerCase(), name } });
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        });

        // Login
        app.post('/api/auth/login', async (req, res) => {
            try {
                const { email, password } = req.body;
                if (!email || !password) {
                    return res.status(400).json({ error: 'Email and password required' });
                }
                const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());
                if (!user) {
                    return res.status(401).json({ error: 'Invalid email or password' });
                }
                const valid = await bcrypt.compare(password, user.password_hash);
                if (!valid) {
                    return res.status(401).json({ error: 'Invalid email or password' });
                }
                const token = generateToken(user.id);
                res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        });

        // Get current user
        app.get('/api/auth/me', authMiddleware, (req, res) => {
            const user = db.prepare('SELECT id, email, name FROM users WHERE id = ?').get(req.userId);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json(user);
        });

        // Logs
        app.get('/api/logs', authMiddleware, (req, res) => {
            const logs = db.prepare('SELECT * FROM logs WHERE user_id = ?').all(req.userId);
            res.json(logs);
        });

        app.post('/api/logs', authMiddleware, (req, res) => {
            const { id, problemId, status } = req.body;
            if (!problemId || !status) {
                return res.status(400).json({ error: 'problemId and status required' });
            }
            db.prepare('INSERT INTO logs (id, user_id, problem_id, status, review_date, timestamp) VALUES (?, ?, ?, ?, ?, ?)').run(
                id || `log_${Date.now()}`, req.userId, problemId, status, new Date().toISOString(), new Date().toISOString()
            );
            res.json({ success: true });
        });

        // Settings
        app.get('/api/settings', authMiddleware, (req, res) => {
            const row = db.prepare('SELECT data FROM settings WHERE user_id = ?').get(req.userId);
            res.json(row ? JSON.parse(row.data) : null);
        });

        app.put('/api/settings', authMiddleware, (req, res) => {
            db.prepare('INSERT INTO settings (user_id, data) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data').run(req.userId, JSON.stringify(req.body));
            res.json({ success: true });
        });
    }
    return app;
};

module.exports = { getApp, testDbPath };
