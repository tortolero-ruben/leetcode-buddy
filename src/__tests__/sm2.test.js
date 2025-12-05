import { describe, it, expect } from 'vitest';
import { SM2, SettingsService } from '../services/settings';

describe('SM2 Algorithm', () => {
    describe('statusToQuality', () => {
        it('should return 5 for First Try (Optimal)', () => {
            expect(SM2.statusToQuality('First Try (Optimal)')).toBe(5);
        });

        it('should return 4 for First Try (Suboptimal)', () => {
            expect(SM2.statusToQuality('First Try (Suboptimal)')).toBe(4);
        });

        it('should return 3 for Needed Hints', () => {
            expect(SM2.statusToQuality('Needed Hints')).toBe(3);
        });

        it('should return 2 for Viewed Solution', () => {
            expect(SM2.statusToQuality('Viewed Solution')).toBe(2);
        });

        it('should return 1 for Failed', () => {
            expect(SM2.statusToQuality('Failed (Review Later)')).toBe(1);
        });
    });

    describe('calculateNextReview', () => {
        it('should return initial interval for new card', () => {
            const result = SM2.calculateNextReview('First Try (Optimal)', null);

            expect(result.newState.repetitions).toBe(1);
            expect(result.newState.interval).toBeGreaterThan(0);
            expect(result.nextReviewDate).toBeInstanceOf(Date);
        });

        it('should increase interval on success', () => {
            const initialState = { repetitions: 1, easeFactor: 2.5, interval: 3 };
            const result = SM2.calculateNextReview('First Try (Optimal)', initialState);

            expect(result.newState.repetitions).toBe(2);
            expect(result.newState.interval).toBeGreaterThanOrEqual(3);
        });

        it('should reset on failure with lapseReset enabled', () => {
            const initialState = { repetitions: 5, easeFactor: 2.5, interval: 30 };
            const result = SM2.calculateNextReview('Failed (Review Later)', initialState);

            expect(result.newState.repetitions).toBe(0);
            expect(result.newState.interval).toBe(1);
        });

        it('should apply easy bonus for optimal performance', () => {
            const state = { repetitions: 3, easeFactor: 2.5, interval: 7 };
            const optimalResult = SM2.calculateNextReview('First Try (Optimal)', state);
            const suboptimalResult = SM2.calculateNextReview('First Try (Suboptimal)', { ...state });

            // Optimal should have longer interval due to easy bonus
            expect(optimalResult.newState.interval).toBeGreaterThanOrEqual(suboptimalResult.newState.interval);
        });
    });

    describe('updateEaseFactor', () => {
        const easeSettings = {
            initialEase: 2.5,
            minEase: 1.3,
            maxEase: 3.5,
            easeBonus: 0.15,
            easePenalty: 0.2
        };

        it('should increase ease on quality >= 4', () => {
            const newEase = SM2.updateEaseFactor(2.5, 5, easeSettings);
            expect(newEase).toBeGreaterThan(2.5);
        });

        it('should decrease ease on quality <= 2', () => {
            const newEase = SM2.updateEaseFactor(2.5, 1, easeSettings);
            expect(newEase).toBeLessThan(2.5);
        });

        it('should not go below minEase', () => {
            const newEase = SM2.updateEaseFactor(1.4, 1, easeSettings);
            expect(newEase).toBeGreaterThanOrEqual(easeSettings.minEase);
        });

        it('should not go above maxEase', () => {
            const newEase = SM2.updateEaseFactor(3.4, 5, easeSettings);
            expect(newEase).toBeLessThanOrEqual(easeSettings.maxEase);
        });
    });
});
