# SPECS

## 1) Project Overview

This project will implement an **MCP server** in **Node.js** using **npm**.

Core responsibilities:
- Expose MCP tools for search operations.
- Expose HTTP API endpoints (OpenAPI-described) for the same operations.
- Perform web scraping against Google and Wikipedia result pages.
- Run locally and in containers with a simple developer workflow.

---

## 2) Tech Stack and Runtime

- Language/runtime: Node.js (LTS)
- Package manager: npm
- HTTP framework: Express (or Fastify)
- Validation: zod / joi / JSON schema (implementation choice)
- HTTP client/scraping: `fetch` + `cheerio` (or equivalent)
- Testing:
  - Unit tests: Vitest or Jest
  - API integration tests: Supertest
- OpenAPI: `openapi.yaml` (or generated from code)

---

## 3) Containerization and Developer Commands

The project must be dockerized with:
- `Dockerfile`
- `docker-compose.yml`
- `Makefile`

### Required `Makefile` targets
- `build`: Build image(s)
- `run`: Run one-off container execution
- `up`: Start services in background
- `down`: Stop and remove services
- `logs`: Tail service logs

### Expected behavior
- `make build` builds the application image.
- `make up` starts the MCP/API service via docker compose.
- `make logs` shows live logs from the running service.
- `make down` tears down containers/network.
- `make run` executes the service in foreground for quick local checks.

---

## 4) MCP Tools

The MCP server must expose the following tools:

1. `google_web_search`
2. `google_images_search`
3. `wikipedia_search`

### Tool contracts (minimum)

All tools should accept:
- `query` (string, required)
- Optional pagination/limits:
  - `page` (number, optional)
  - `limit` (number, optional)

All tools should return normalized results:
- `query`
- `source` (`google-web`, `google-images`, `wikipedia`)
- `results` (array)
- `metadata` (timings, total parsed items, warnings)

Each result item should include (as available):
- `title`
- `url`
- `snippet` (optional)
- `thumbnail` (primarily for image search)

---

## 5) Scraping Targets

### Google Web Search
- URL pattern:
  - `https://www.google.com/search?q=<search>`

### Google Image Search
- URL pattern:
  - `https://www.google.com/search?tbm=isch&q=<search>`

### Wikipedia Search
- URL pattern:
  - `https://en.wikipedia.org/w/index.php?search=<test>&title=Special%3ASearch&wprov=acrw1_-1`

Notes:
- Replace `<search>` / `<test>` with URL-encoded user query.
- Use a browser-like `User-Agent` header.
- Add timeout + retry strategy.
- Parser logic must be resilient to markup changes and return partial results when possible.

---

## 6) HTTP API (OpenAPI)

Expose OpenAPI-documented endpoints:

- `GET /api/search/google-web`
- `GET /api/search/google-images`
- `GET /api/search/wikipedia`

### Query parameters
- `q` (string, required)
- `page` (integer, optional)
- `limit` (integer, optional)

### Response shape (200)
```json
{
  "query": "open source llm",
  "source": "google-web",
  "results": [
    {
      "title": "...",
      "url": "https://...",
      "snippet": "..."
    }
  ],
  "metadata": {
    "page": 1,
    "limit": 10,
    "count": 10,
    "duration_ms": 123
  }
}
```

### Error responses
- `400` invalid query params
- `429` upstream/rate-limit related failure
- `500` unexpected scraping/parsing failure

### OpenAPI artifact
- Provide `openapi.yaml` including:
  - server info
  - schemas for request/response
  - examples for all three endpoints
  - error schema

---

## 7) Suggested Project Structure

```text
.
├─ src/
│  ├─ mcp/
│  │  ├─ server.ts
│  │  └─ tools/
│  │     ├─ webSearch.ts
│  │     ├─ imageSearch.ts
│  │     └─ wikipediaSearch.ts
│  ├─ api/
│  │  ├─ app.ts
│  │  └─ routes/
│  │     └─ search.ts
│  ├─ services/
│  │  ├─ googleWebScraper.ts
│  │  ├─ googleImageScraper.ts
│  │  └─ wikipediaScraper.ts
│  └─ lib/
│     ├─ http.ts
│     └─ normalize.ts
├─ tests/
│  ├─ unit/
│  └─ integration/
├─ openapi.yaml
├─ Dockerfile
├─ docker-compose.yml
├─ Makefile
└─ package.json
```

---

## 8) Testing Requirements

Implement tests covering MCP tools, API endpoints, and parser behavior.

### Unit tests
- Query validation logic
- URL builder logic for each provider
- HTML parsing/normalization with fixtures
- Error mapping (timeout, bad response, parse fail)

### Integration tests
- `GET /api/search/google-web` happy path
- `GET /api/search/google-images` happy path
- `GET /api/search/wikipedia` happy path
- `400` for missing/invalid `q`
- Non-200 upstream behavior mapped to API errors

### MCP tool tests
- Tool registration for `google_web_search`, `google_images_search`, `wikipedia_search`
- Correct input/output contract per tool

### Test execution
- `npm test` runs all tests
- Optional split commands:
  - `npm run test:unit`
  - `npm run test:integration`

---

## 9) Non-Functional Requirements

- Structured logging for all searches and failures.
- Request timeouts and retry with backoff for upstream calls.
- Basic rate-limit safeguards to avoid abuse.
- Config via environment variables (timeouts, user agent, max results).
- Deterministic JSON responses.

---

## 10) Definition of Done

- MCP server implemented in Node.js with npm.
- Dockerfile + docker-compose + Makefile targets (`build`, `run`, `up`, `down`, `logs`) working.
- MCP tools implemented: `google_web_search`, `google_images_search`, `wikipedia_search`.
- Scrapers implemented for Google web, Google images, and Wikipedia search URL.
- OpenAPI endpoints implemented:
  - `/api/search/google-web`
  - `/api/search/google-images`
  - `/api/search/wikipedia`
- Automated tests implemented and passing.
