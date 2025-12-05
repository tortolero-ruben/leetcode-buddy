const request = require('supertest');
const { getApp } = require('./setup');

describe('API Endpoints', () => {
    let app;
    let token;

    beforeAll(async () => {
        app = getApp();

        // Create a test user and get token
        await request(app)
            .post('/api/auth/register')
            .send({
                email: 'api-test@example.com',
                password: 'Password123',
                name: 'API Test'
            });

        const loginRes = await request(app)
            .post('/api/auth/login')
            .send({ email: 'api-test@example.com', password: 'Password123' });

        token = loginRes.body.token;
    });

    describe('GET /api/health', () => {
        it('should return health status', async () => {
            const res = await request(app).get('/api/health');

            expect(res.status).toBe(200);
            expect(res.body.status).toBe('ok');
        });
    });

    describe('Logs API', () => {
        it('should get empty logs initially', async () => {
            const res = await request(app)
                .get('/api/logs')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });

        it('should create a new log', async () => {
            const res = await request(app)
                .post('/api/logs')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    id: 'test_log_1',
                    problemId: 1,
                    status: 'First Try (Optimal)'
                });

            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
        });

        it('should return created log', async () => {
            const res = await request(app)
                .get('/api/logs')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body.length).toBeGreaterThan(0);
            expect(res.body[0].problem_id).toBe(1);
        });

        it('should require auth for logs', async () => {
            const res = await request(app).get('/api/logs');

            expect(res.status).toBe(401);
        });

        it('should reject log without required fields', async () => {
            const res = await request(app)
                .post('/api/logs')
                .set('Authorization', `Bearer ${token}`)
                .send({ problemId: 1 });

            expect(res.status).toBe(400);
        });
    });

    describe('Settings API', () => {
        it('should return null for no settings', async () => {
            const res = await request(app)
                .get('/api/settings')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body).toBeNull();
        });

        it('should save settings', async () => {
            const settings = { useProgressiveIntervals: true, maxInterval: 180 };

            const res = await request(app)
                .put('/api/settings')
                .set('Authorization', `Bearer ${token}`)
                .send(settings);

            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
        });

        it('should return saved settings', async () => {
            const res = await request(app)
                .get('/api/settings')
                .set('Authorization', `Bearer ${token}`);

            expect(res.status).toBe(200);
            expect(res.body.useProgressiveIntervals).toBe(true);
            expect(res.body.maxInterval).toBe(180);
        });

        it('should update existing settings', async () => {
            await request(app)
                .put('/api/settings')
                .set('Authorization', `Bearer ${token}`)
                .send({ useProgressiveIntervals: false, newField: 'test' });

            const res = await request(app)
                .get('/api/settings')
                .set('Authorization', `Bearer ${token}`);

            expect(res.body.useProgressiveIntervals).toBe(false);
            expect(res.body.newField).toBe('test');
        });
    });
});
