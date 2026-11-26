# backend/core/config.py
from pathlib import Path
from typing import List
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

_BACKEND_DIR   = Path(__file__).resolve().parent.parent   # ...\FastApiDemo\backend
_PROJECT_ROOT  = _BACKEND_DIR.parent                      # ...\FastApiDemo

class Settings(BaseSettings):
    API_PREFIX: str = "/api"
    DEBUG: bool = False
    DATABASE_URL: str
    ALLOWED_ORIGINS: List[str] = []
    OPENAI_API_KEY: str

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_allowed_origins(cls, v):
        if isinstance(v, str):
            return [x.strip() for x in v.split(",") if x.strip()]
        return v

    model_config = SettingsConfigDict(
        # look in backend/ first, then project root
        env_file=(_BACKEND_DIR / ".env", _PROJECT_ROOT / ".env"),
        env_file_encoding="utf-8",
        case_sensitive=True,        # keys in .env MUST be UPPERCASE
        enable_decoding=False,
        extra="ignore",             # don't crash on unrelated vars
    )

settings = Settings()