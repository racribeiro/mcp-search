const express = require('express');
const { parseSearchQuery } = require('../../lib/validation');
const {
  wikipediaSearch,
  webSearchPlaceholder,
  imageSearchPlaceholder,
} = require('../../services/searchService');

const searchRouter = express.Router();

searchRouter.get('/google-web', async (req, res) => {
  const parsed = parseSearchQuery(req.query);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });
  const data = await webSearchPlaceholder(parsed.value);
  return res.status(501).json(data);
});

searchRouter.get('/google-images', async (req, res) => {
  const parsed = parseSearchQuery(req.query);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });
  const data = await imageSearchPlaceholder(parsed.value);
  return res.status(501).json(data);
});

searchRouter.get('/wikipedia', async (req, res) => {
  const parsed = parseSearchQuery(req.query);
  if (!parsed.ok) return res.status(400).json({ error: parsed.error });

  try {
    const data = await wikipediaSearch(parsed.value);
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ error: 'wikipedia_search_failed', details: String(error.message || error) });
  }
});

module.exports = { searchRouter };
