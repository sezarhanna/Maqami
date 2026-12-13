# Shortcuts. Run `make help` to list them.
.PHONY: help dev-api dev-web test lint up down

help:
	@grep -E '^[a-z-]+:.*## ' Makefile | sed 's/:.*## /\t/'

dev-api: ## Run the API with auto-reload on http://localhost:8000
	cd api && uv run uvicorn app.main:app --reload

dev-web: ## Run the frontend dev server on http://localhost:5173
	cd web && npm run dev

test: ## Run all tests
	cd api && uv run pytest -q
	cd web && npm run build

lint: ## Lint and format-check everything
	cd api && uv run ruff check . && uv run ruff format --check .
	cd web && npm run lint

up: ## Build and run everything in Docker on http://localhost:8080
	docker compose up --build

down: ## Stop the Docker containers
	docker compose down
