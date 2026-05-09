const { wikipediaArticleFromQuery } = require('./wikipediaService');

async function wikipediaSearch({ q, page, limit }) {
  const start = Date.now();
  const item = await wikipediaArticleFromQuery(q);

  return {
    query: q,
    source: 'wikipedia',
    results: [item],
    metadata: {
      page,
      limit,
      count: 1,
      duration_ms: Date.now() - start,
    },
  };
}

async function webSearchPlaceholder({ q, page, limit }) {
  return {
    query: q,
    source: 'google-web',
    results: [],
    metadata: { page, limit, count: 0 },
    error: 'not_implemented',
    message: 'google_web_search is currently a placeholder',
  };
}

async function imageSearchPlaceholder({ q, page, limit }) {
  return {
    query: q,
    source: 'google-images',
    results: [],
    metadata: { page, limit, count: 0 },
    error: 'not_implemented',
    message: 'google_images_search is currently a placeholder',
  };
}

module.exports = {
  wikipediaSearch,
  webSearchPlaceholder,
  imageSearchPlaceholder,
};
