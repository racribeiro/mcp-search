const { load } = require('cheerio');

function buildWikiSearchUrl(query) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special%3ASearch&wprov=acrw1_-1`;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
      accept: 'text/html,application/xhtml+xml',
    },
  });
  if (!response.ok) throw new Error(`wikipedia_http_${response.status}`);
  return response.text();
}

function cleanText(s) {
  return s.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
}

function parseWikipediaHtml(html, resolvedUrl) {
  const $ = load(html);
  const title = cleanText($('#firstHeading').text()) || 'Unknown';

  const paragraphs = [];
  $('#mw-content-text .mw-parser-output > p').each((_i, el) => {
    const t = cleanText($(el).text());
    if (t) paragraphs.push(t);
  });

  const summaryText = paragraphs.slice(0, 5).join('\n\n');
  const leadImg = $('.infobox img').first().attr('src') || '';
  const mainImageUrl = leadImg
    ? (leadImg.startsWith('http') ? leadImg : `https:${leadImg}`)
    : '';

  return {
    title,
    resolved_url: resolvedUrl,
    summary_text: summaryText,
    main_image_url: mainImageUrl,
    source: 'wikipedia',
  };
}

async function wikipediaArticleFromQuery(query) {
  const searchUrl = buildWikiSearchUrl(query);
  const response = await fetch(searchUrl, {
    redirect: 'follow',
    headers: {
      'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
      accept: 'text/html,application/xhtml+xml',
    },
  });

  if (!response.ok) throw new Error(`wikipedia_search_http_${response.status}`);
  const resolvedUrl = response.url;
  const html = await response.text();
  const parsed = parseWikipediaHtml(html, resolvedUrl);

  if (!parsed.summary_text) {
    const html2 = await fetchText(resolvedUrl);
    return parseWikipediaHtml(html2, resolvedUrl);
  }

  return parsed;
}

module.exports = { buildWikiSearchUrl, parseWikipediaHtml, wikipediaArticleFromQuery };
