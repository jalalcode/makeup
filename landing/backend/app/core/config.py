from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[2]  # backend/


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BASE_DIR / ".env", extra="ignore")

    admin_password: str = "change-me"
    secret_key: str = "dev-secret-change-me"
    token_hours: int = 72
    database_url: str = f"sqlite:///{BASE_DIR / 'landing.db'}"
    cors_origins: str = "http://localhost:5173"
    upload_dir: Path = BASE_DIR / "uploads"
    max_upload_mb: int = 10
    gifts_dir: Path = BASE_DIR / "app" / "static" / "gifts"  # bundled free files (lead magnets)
    frontend_dist: Path = BASE_DIR.parent / "frontend" / "dist"
    seed_demo: bool = True
    production: bool = False  # set PRODUCTION=true on the host: refuses default secrets

    @property
    def cors_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
