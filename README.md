# google-images-mcp

## Project Summary
This project is a Node.js MCP-oriented search service with Docker-first execution.

Current implementation status:
- `wikipedia_search`: implemented (live scrape flow via Wikipedia search redirect + page parsing).
- `google_web_search`: placeholder (`501 not_implemented`).
- `google_images_search`: placeholder (`501 not_implemented`).

## Goals
- Expose MCP tools:
  - `google_web_search`
  - `google_images_search`
  - `wikipedia_search`
- Expose HTTP API endpoints:
  - `GET /api/search/google-web`
  - `GET /api/search/google-images`
  - `GET /api/search/wikipedia`
- Run in Docker with `Makefile` commands.
- Maintain OpenAPI contract in `openapi.yaml`.

## MCP Endpoint and API Docs
- MCP endpoint: `POST /mcp` (JSON-RPC style methods `tools/list` and `tools/call`) and `GET /mcp` (discovery + tool list).
- HTTP API base URL (Docker): `http://localhost:${MCP_PORT}` (default `http://localhost:3075`).
- OpenAPI file: `./openapi.yaml`.
- OpenAPI YAML endpoint: `GET /openapi.yaml`
- OpenAPI JSON endpoint: `GET /swagger.json`
- Swagger UI: `GET /docs`

## Search Web Methods
### Web search (`google_web_search`) - placeholder
- Planned URL: `https://www.google.com/search?q=<search>`
- Current behavior: returns `501 not_implemented`.

### Image search (`google_images_search`) - placeholder
- Planned URL: `https://www.google.com/search?tbm=isch&q=<search>`
- Current behavior: returns `501 not_implemented`.

### Wikipedia search (`wikipedia_search`) - implemented
- Search URL pattern:
  - `https://en.wikipedia.org/w/index.php?search=<search>&title=Special%3ASearch&wprov=acrw1_-1`
- Behavior:
  - Follows redirect to canonical article page when available.
  - Scrapes title, lead text (summary), and main infobox image.

## Quickstart (Docker)
1. Build image:
```bash
make build
```

2. Start service (default port `3075`):
```bash
make up
```

3. Check logs:
```bash
make logs
```

4. Example calls:
```bash
curl "http://localhost:3075/health"
curl "http://localhost:3075/api/search/wikipedia?q=ISS"
curl "http://localhost:3075/api/search/google-web?q=ISS"
curl "http://localhost:3075/api/search/google-images?q=ISS"
```

5. Stop service:
```bash
make down
```

### Custom port
```bash
MCP_PORT=4000 make up
```
Then call APIs on `http://localhost:4000`.

## Setup
### Requirements
- Docker + Docker Compose plugin
- GNU Make

### Project files
- `Dockerfile`: container image build and dependency install.
- `docker-compose.yml`: service orchestration and host port mapping.
- `Makefile`: helper targets (`build`, `run`, `up`, `down`, `logs`).
- `openapi.yaml`: API contract.

### Local structure (key paths)
- `src/api`: HTTP app and routes
- `src/services`: search service implementations
- `src/mcp`: MCP tool registry scaffold
- `tests`: unit + integration tests
