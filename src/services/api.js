import { MOCK_PROBLEMS, MOCK_LOGS } from './mockData';
import { SM2, SettingsService } from './settings';
import { getAuthHeader } from '@/contexts/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';

// Helper to make authenticated API calls
const api = {
    get: async (endpoint) => {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            headers: { ...getAuthHeader() }
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `API error: ${res.status}`);
        }
        return res.json();
    },
    post: async (endpoint, data) => {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeader()
            },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `API error: ${res.status}`);
        }
        return res.json();
    },
    put: async (endpoint, data) => {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeader()
            },
            body: JSON.stringify(data)
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `API error: ${res.status}`);
        }
        return res.json();
    }
};

export const ProblemService = {
    getAllProblems: async () => {
        return MOCK_PROBLEMS;
    },

    searchProblems: async (query) => {
        const lowerQuery = query.toLowerCase();
        return MOCK_PROBLEMS.filter(p =>
            p.title.toLowerCase().includes(lowerQuery) ||
            p.id.toString().includes(lowerQuery)
        );
    },

    getProblemById: async (id) => {
        return MOCK_PROBLEMS.find(p => p.id === Number(id));
    }
};

const CardStateService = {
    getAll: async () => {
        try {
            return await api.get('/card-states');
        } catch {
            return {};
        }
    },

    get: async (problemId) => {
        try {
            return await api.get(`/card-states/${problemId}`);
        } catch {
            return null;
        }
    },

    save: async (problemId, state) => {
        try {
            await api.put(`/card-states/${problemId}`, state);
        } catch (err) {
            console.error('Failed to save card state:', err);
        }
    }
};

export const LogService = {
    getLogs: async () => {
        try {
            const logs = await api.get('/logs');
            return logs.map(log => ({
                ...log,
                problemTitle: log.problem_title || log.problemTitle || MOCK_PROBLEMS.find(p => p.id === log.problem_id)?.title
            }));
        } catch {
            console.warn('Server unavailable, using mock data');
            return MOCK_LOGS.map(log => ({
                ...log,
                problemTitle: log.problemTitle || MOCK_PROBLEMS.find(p => p.id === log.problemId)?.title
            }));
        }
    },

    saveLog: async (log) => {
        const settings = await SettingsService.getSettings();
        const existingState = await CardStateService.get(log.problemId);

        const { nextReviewDate, newState } = SM2.calculateNextReview(
            log.status,
            existingState,
            settings
        );

        await CardStateService.save(log.problemId, newState);

        const newLog = {
            id: `log_${Date.now()}`,
            problemId: log.problemId,
            problemTitle: log.problemTitle,
            status: log.status,
            notes: log.notes,
            patterns: log.patterns,
            difficulty: log.difficulty,
            timeComplexity: log.timeComplexity,
            spaceComplexity: log.spaceComplexity,
            timestamp: new Date().toISOString(),
            reviewDate: nextReviewDate.toISOString(),
            sm2State: newState
        };

        await api.post('/logs', newLog);
        return newLog;
    },

    getDueReviews: async () => {
        try {
            return await api.get('/logs/due');
        } catch {
            const logs = await LogService.getLogs();
            const today = new Date();
            today.setHours(23, 59, 59, 999);

            const latestLogsByProblem = {};
            logs.forEach(log => {
                const pid = log.problemId || log.problem_id;
                const existing = latestLogsByProblem[pid];
                if (!existing || new Date(log.timestamp) > new Date(existing.timestamp)) {
                    latestLogsByProblem[pid] = log;
                }
            });

            return Object.values(latestLogsByProblem).filter(log => {
                const reviewDate = log.reviewDate || log.review_date;
                return new Date(reviewDate) <= today;
            });
        }
    },

    getPatternStats: async () => {
        try {
            return await api.get('/stats/patterns');
        } catch {
            const logs = await LogService.getLogs();
            const patternStats = {};

            logs.forEach(log => {
                if (!log.patterns) return;
                log.patterns.forEach(pattern => {
                    if (!patternStats[pattern]) {
                        patternStats[pattern] = { total: 0, successful: 0 };
                    }
                    patternStats[pattern].total += 1;
                    if (log.status === "First Try (Optimal)" || log.status === "First Try (Suboptimal)") {
                        patternStats[pattern].successful += 1;
                    }
                });
            });

            return Object.entries(patternStats).map(([pattern, stats]) => ({
                pattern,
                mastery: stats.total > 0 ? Math.round((stats.successful / stats.total) * 100) : 0,
                total: stats.total
            })).sort((a, b) => a.mastery - b.mastery);
        }
    },

    // New: Get streak stats
    getStreakStats: async () => {
        try {
            return await api.get('/stats/streak');
        } catch {
            return { currentStreak: 0, longestStreak: 0 };
        }
    },

    // New: Get mastery stats
    getMasteryStats: async () => {
        try {
            return await api.get('/stats/mastery');
        } catch {
            return { masteryScore: 0, totalAttempts: 0, successfulAttempts: 0 };
        }
    },

    getRecommendedProblems: async (count = 5) => {
        const logs = await LogService.getLogs();
        const attemptedIds = new Set(logs.map(l => l.problemId || l.problem_id));
        const patternStats = await LogService.getPatternStats();

        const unattempted = MOCK_PROBLEMS.filter(p => !attemptedIds.has(p.id));

        if (unattempted.length === 0) {
            return [];
        }

        const weakPatterns = new Set(
            patternStats.filter(s => s.mastery < 50).map(s => s.pattern)
        );

        const allPatterns = new Set(MOCK_PROBLEMS.flatMap(p => p.patterns));

        const unpracticedPatterns = new Set(
            [...allPatterns].filter(p => !patternStats.find(s => s.pattern === p))
        );

        const seededRandom = (seed) => {
            const x = Math.sin(seed) * 10000;
            return x - Math.floor(x);
        };

        const scored = unattempted.map((problem) => {
            let score = 0;

            const hasWeakPattern = problem.patterns.some(p => weakPatterns.has(p));
            if (hasWeakPattern) score += 30;

            const hasUnpracticedPattern = problem.patterns.some(p => unpracticedPatterns.has(p));
            if (hasUnpracticedPattern) score += 20;

            if (problem.blind75) score += 15;

            const attemptCount = logs.length;
            if (attemptCount < 20) {
                if (problem.difficulty === 'Easy') score += 10;
                else if (problem.difficulty === 'Medium') score += 5;
            } else {
                if (problem.difficulty === 'Medium') score += 10;
                else if (problem.difficulty === 'Hard') score += 5;
            }

            score += seededRandom(problem.id) * 5;

            return { ...problem, score };
        });

        return scored.sort((a, b) => b.score - a.score).slice(0, count);
    },

    getCardState: async (problemId) => {
        return CardStateService.get(problemId);
    }
};

export { SettingsService } from './settings';
