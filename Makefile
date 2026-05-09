MCP_PORT ?= 3075

build:
	docker compose build

run:
	MCP_PORT=$(MCP_PORT) docker compose run --rm -p $(MCP_PORT):3000 app

up:
	MCP_PORT=$(MCP_PORT) docker compose up -d

down:
	MCP_PORT=$(MCP_PORT) docker compose down

logs:
	MCP_PORT=$(MCP_PORT) docker compose logs -f app
