"""Maqami API entry point.

Run locally:  uv run uvicorn app.main:app --reload
Docs:         http://localhost:8000/docs  (generated from the code by FastAPI)
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.config import get_settings

settings = get_settings()

app = FastAPI(
    title="Maqami API",
    version=settings.version,
    description="Identify Arabic maqamat from audio.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)


class Health(BaseModel):
    status: str
    version: str
    environment: str


@app.get("/api/health", response_model=Health, tags=["ops"])
def health() -> Health:
    """Liveness check used by the load balancer and by the frontend."""
    return Health(status="ok", version=settings.version, environment=settings.environment)
