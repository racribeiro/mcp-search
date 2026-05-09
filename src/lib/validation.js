function parseIntOrDefault(value, fallback) {
  if (value === undefined) return fallback;
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
}

function parseSearchQuery(query) {
  const q = typeof query.q === 'string' ? query.q.trim() : '';
  if (!q) return { ok: false, error: 'q is required' };

  const page = parseIntOrDefault(query.page, 1);
  const limit = parseIntOrDefault(query.limit, 10);

  if (!Number.isInteger(page) || page < 1) return { ok: false, error: 'page must be an integer >= 1' };
  if (!Number.isInteger(limit) || limit < 1 || limit > 25) return { ok: false, error: 'limit must be an integer between 1 and 25' };

  return { ok: true, value: { q, page, limit } };
}

module.exports = { parseSearchQuery };
