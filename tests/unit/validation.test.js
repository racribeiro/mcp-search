const { describe, it, expect } = require('vitest');
const { parseSearchQuery } = require('../../src/lib/validation');

describe('parseSearchQuery', () => {
  it('rejects missing q', () => {
    const r = parseSearchQuery({});
    expect(r.ok).toBe(false);
  });

  it('accepts valid query', () => {
    const r = parseSearchQuery({ q: 'ISS', page: '1', limit: '5' });
    expect(r.ok).toBe(true);
    expect(r.value.q).toBe('ISS');
  });
});
