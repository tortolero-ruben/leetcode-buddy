// User settings for spaced repetition
const SETTINGS_KEY = 'grind_buddy_settings';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';

// Helper to get auth header
const getAuthHeader = () => {
    const token = localStorage.getItem('grind_buddy_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const DEFAULT_SETTINGS = {
    // Spaced Repetition Settings
    useProgressiveIntervals: true,  // SM-2 style growing intervals
    useEaseFactor: true,            // Adjust intervals based on problem difficulty for user

    // Base intervals (in days) - used when progressive is OFF
    baseIntervals: {
        optimal: 30,
        suboptimal: 14,
        hints: 7,
        solution: 3,
        failed: 1
    },

    // Progressive interval multipliers
    progressiveSettings: {
        initialInterval: 1,         // First review after 1 day
        easyBonus: 1.3,             // Multiplier for "First Try Optimal"
        intervalModifier: 1.0,      // Global multiplier for all intervals
        maxInterval: 180,           // Cap at 6 months
        lapseReset: true,           // Reset to beginning on failure after mastery
    },

    // Ease factor bounds
    easeSettings: {
        initialEase: 2.5,           // Starting ease factor
        minEase: 1.3,               // Minimum ease factor
        maxEase: 3.5,               // Maximum ease factor  
        easeBonus: 0.15,            // Add to ease on optimal
        easePenalty: 0.2,           // Subtract from ease on failure
    }
};

export const SettingsService = {
    getSettings: async () => {
        // Try to get from server
        try {
            const res = await fetch(`${API_BASE}/settings`, {
                headers: { ...getAuthHeader() }
            });
            if (res.ok) {
                const data = await res.json();
                if (data) {
                    return { ...DEFAULT_SETTINGS, ...data };
                }
            }
        } catch (err) {
            console.warn('Server unavailable, using local settings');
        }

        // Fallback to localStorage
        const stored = localStorage.getItem(SETTINGS_KEY);
        if (!stored) {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
            return DEFAULT_SETTINGS;
        }
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    },

    saveSettings: async (settings) => {
        // Save to localStorage for immediate access
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

        // Try to save to server
        try {
            await fetch(`${API_BASE}/settings`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...getAuthHeader()
                },
                body: JSON.stringify(settings)
            });
        } catch (err) {
            console.warn('Failed to save settings to server');
        }
    },

    updateSetting: async (key, value) => {
        const settings = await SettingsService.getSettings();
        settings[key] = value;
        await SettingsService.saveSettings(settings);
        return settings;
    },

    resetToDefaults: async () => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
        try {
            await fetch(`${API_BASE}/settings`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...getAuthHeader()
                },
                body: JSON.stringify(DEFAULT_SETTINGS)
            });
        } catch (err) {
            console.warn('Failed to reset settings on server');
        }
        return DEFAULT_SETTINGS;
    },

    // Sync version for SM2 algorithm (used internally)
    getSettingsSync: () => {
        const stored = localStorage.getItem(SETTINGS_KEY);
        if (!stored) return DEFAULT_SETTINGS;
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    }
};

// SM-2 Algorithm Implementation
export const SM2 = {
    /**
     * Calculate next review date using SM-2 algorithm
     */
    calculateNextReview: (status, cardState = null, settings = null) => {
        settings = settings || SettingsService.getSettingsSync();

        // Initialize card state if new
        const state = cardState || {
            repetitions: 0,
            easeFactor: settings.easeSettings.initialEase,
            interval: 0
        };

        const quality = SM2.statusToQuality(status);

        // If not using progressive intervals, use simple fixed intervals
        if (!settings.useProgressiveIntervals) {
            const days = SM2.getFixedInterval(status, settings);
            const nextDate = new Date();
            nextDate.setDate(nextDate.getDate() + days);
            return {
                nextReviewDate: nextDate,
                newState: { ...state, interval: days }
            };
        }

        // SM-2 Algorithm
        let { repetitions, easeFactor, interval } = state;
        const { progressiveSettings, easeSettings } = settings;

        // Update ease factor if enabled
        if (settings.useEaseFactor) {
            easeFactor = SM2.updateEaseFactor(easeFactor, quality, easeSettings);
        }

        // Calculate new interval
        if (quality < 3) {
            if (progressiveSettings.lapseReset) {
                repetitions = 0;
                interval = progressiveSettings.initialInterval;
            } else {
                interval = Math.max(1, Math.floor(interval * 0.5));
            }
        } else {
            if (repetitions === 0) {
                interval = progressiveSettings.initialInterval;
            } else if (repetitions === 1) {
                interval = 3;
            } else if (repetitions === 2) {
                interval = 7;
            } else {
                interval = Math.round(interval * easeFactor);
            }

            if (quality === 5) {
                interval = Math.round(interval * progressiveSettings.easyBonus);
            }

            repetitions += 1;
        }

        interval = Math.round(interval * progressiveSettings.intervalModifier);
        interval = Math.min(interval, progressiveSettings.maxInterval);
        interval = Math.max(1, interval);

        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + interval);

        return {
            nextReviewDate: nextDate,
            newState: {
                repetitions,
                easeFactor: Math.round(easeFactor * 100) / 100,
                interval
            }
        };
    },

    statusToQuality: (status) => {
        switch (status) {
            case "First Try (Optimal)": return 5;
            case "First Try (Suboptimal)": return 4;
            case "Needed Hints": return 3;
            case "Viewed Solution": return 2;
            case "Failed (Review Later)": return 1;
            default: return 3;
        }
    },

    getFixedInterval: (status, settings) => {
        const { baseIntervals } = settings;
        switch (status) {
            case "First Try (Optimal)": return baseIntervals.optimal;
            case "First Try (Suboptimal)": return baseIntervals.suboptimal;
            case "Needed Hints": return baseIntervals.hints;
            case "Viewed Solution": return baseIntervals.solution;
            case "Failed (Review Later)": return baseIntervals.failed;
            default: return baseIntervals.hints;
        }
    },

    updateEaseFactor: (currentEase, quality, easeSettings) => {
        let newEase = currentEase;

        if (quality >= 4) {
            newEase += easeSettings.easeBonus;
        } else if (quality <= 2) {
            newEase -= easeSettings.easePenalty;
        }

        newEase = Math.max(easeSettings.minEase, newEase);
        newEase = Math.min(easeSettings.maxEase, newEase);

        return newEase;
    }
};
