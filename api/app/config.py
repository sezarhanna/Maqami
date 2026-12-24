"""Settings read from environment variables.

Twelve-factor rule: configuration that changes between environments
(your laptop, CI, production) lives in the environment, never in code.
"""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="MAQAMI_", env_file=".env", extra="ignore")

    environment: str = "development"
    version: str = "0.1.0"
    # Browser origins allowed to call this API (CORS). Comma-separated in the env var.
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:8080"]


@lru_cache
def get_settings() -> Settings:
    return Settings()
