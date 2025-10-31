import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from './index';

describe('API', () => {
  it('GET /health returns healthy status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('API is healthy');
  });

  it('POST /api/users creates a new user', async () => {
    const userData = {
      email: 'test@example.com',
      name: 'Test User',
    };

    const response = await request(app).post('/api/users').send(userData);
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.email).toBe(userData.email);
    expect(response.body.data.name).toBe(userData.name);
  });

  it('POST /api/users returns 400 for missing fields', async () => {
    const response = await request(app).post('/api/users').send({ email: 'test@example.com' });
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
