module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/__tests__/**/*.test.js'],
    collectCoverageFrom: ['*.js', '!jest.config.js'],
    coverageDirectory: 'coverage',
    verbose: true,
    testTimeout: 10000,
    // Run tests serially to avoid database conflicts
    maxWorkers: 1
};
