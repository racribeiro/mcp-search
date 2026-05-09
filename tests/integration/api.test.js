const request = require('supertest');
const { describe, it, expect } = require('vitest');
const { app } = require('../../src/api/app');

describe('search api', () => {
  it('returns 400 without q', async () => {
    const res = await request(app).get('/api/search/wikipedia');
    expect(res.status).toBe(400);
  });

  it('returns 501 for google web placeholder', async () => {
    const res = await request(app).get('/api/search/google-web?q=ISS');
    expect(res.status).toBe(501);
    expect(res.body.error).toBe('not_implemented');
  });

  it('returns 501 for google images placeholder', async () => {
    const res = await request(app).get('/api/search/google-images?q=ISS');
    expect(res.status).toBe(501);
    expect(res.body.error).toBe('not_implemented');
  });

  it('lists mcp tools', async () => {
    const res = await request(app).get('/mcp');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.tools)).toBe(true);
  });

  it('exposes swagger json', async () => {
    const res = await request(app).get('/swagger.json');
    expect(res.status).toBe(200);
    expect(res.body.openapi).toBe('3.0.3');
  });

  it('exposes openapi yaml', async () => {
    const res = await request(app).get('/openapi.yaml');
    expect(res.status).toBe(200);
    expect(String(res.text)).toContain('openapi: 3.0.3');
  });
});
