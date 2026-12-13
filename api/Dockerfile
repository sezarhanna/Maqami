# ---- Stage 1: install dependencies into a virtual environment ----
FROM python:3.12-slim AS build
RUN pip install --no-cache-dir "uv>=0.11,<0.12"
WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy
# Copy only the dependency files first: Docker caches this layer, so code
# changes do not reinstall every package.
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project
COPY app ./app

# ---- Stage 2: small runtime image, no build tools ----
FROM python:3.12-slim
WORKDIR /app
# Run as an unprivileged user: if the app is ever compromised, the attacker is not root.
RUN useradd --create-home --uid 10001 maqami
COPY --from=build /app /app
ENV PATH="/app/.venv/bin:$PATH" PYTHONUNBUFFERED=1
USER maqami
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s CMD python -c "import urllib.request,sys; sys.exit(0 if urllib.request.urlopen('http://localhost:8000/api/health').status==200 else 1)"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
