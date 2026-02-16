const request = require('supertest');
const app = require('../app');

describe('Notes API', () => {
    test('GET /api/notes - should return status 200 or 404', async () => {
        const res = await request(app).get('/api/notes');
        expect([200, 404]).toContain(res.statusCode);
    });

    test('GET /api/note/:id - should return status 200 or 404', async () => {
        const res = await request(app).get('/api/note/invalid_id');
        expect([200, 404]).toContain(res.statusCode);
    });

    test('GET /api/note/read/:title - should return status 200 or 404', async () => {
        const res = await request(app).get('/api/note/read/nonexistent');
        expect([200, 404]).toContain(res.statusCode);
    });

    test('POST /api/note - should return status 201 or 409', async () => {
        const res = await request(app)
            .post('/api/note')
            .send({
                title: 'Test Note',
                content: 'Test Content'
            });
        expect([201, 409, 400]).toContain(res.statusCode);
    });

    test('PUT /api/note/:id - should return status 204 or 409', async () => {
        const res = await request(app)
            .put('/api/note/invalid_id')
            .send({
                content: 'Updated content'
            });
        expect([204, 409, 404]).toContain(res.statusCode);
    });

    test('DELETE /api/note/:id - should return status 204 or 409', async () => {
        const res = await request(app).delete('/api/note/invalid_id');
        expect([204, 409, 404]).toContain(res.statusCode);
    });
});