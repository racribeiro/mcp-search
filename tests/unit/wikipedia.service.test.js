const { describe, it, expect } = require('vitest');
const { buildWikiSearchUrl, parseWikipediaHtml } = require('../../src/services/wikipediaService');

describe('wikipedia service', () => {
  it('builds search url', () => {
    const url = buildWikiSearchUrl('ISS');
    expect(url).toContain('search=ISS');
    expect(url).toContain('Special%3ASearch');
  });

  it('parses basic html', () => {
    const html = `
      <h1 id="firstHeading">International Space Station</h1>
      <div id="mw-content-text"><div class="mw-parser-output">
        <p>First paragraph [1]</p>
        <p>Second paragraph</p>
      </div></div>
      <table class="infobox"><tr><td><img src="//img.test/iss.jpg"></td></tr></table>
    `;
    const out = parseWikipediaHtml(html, 'https://en.wikipedia.org/wiki/International_Space_Station');
    expect(out.title).toBe('International Space Station');
    expect(out.summary_text).toContain('First paragraph');
    expect(out.main_image_url).toBe('https://img.test/iss.jpg');
  });
});
