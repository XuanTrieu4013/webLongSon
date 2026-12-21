from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

DEFAULT_INSECURE_SECRET = "change-this-secret-key-in-production"


class Settings(BaseSettings):
    PROJECT_NAME: str = "LONGSON INVEST API"
    VERSION: str = "1.1.0"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = "development"

    SECRET_KEY: str = Field(default=DEFAULT_INSECURE_SECRET, min_length=32)
    JWT_ISSUER: str = "longson-invest-api"
    JWT_AUDIENCE: str = "longson-invest-admin"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    COOKIE_NAME: str = "ls_admin_session"
    COOKIE_SECURE: bool = False
    COOKIE_SAMESITE: str = "lax"

    DATABASE_URL: str = "postgresql+psycopg://postgres:postgres@localhost:5432/longson_db"
    DB_POOL_SIZE: int = 3
    DB_MAX_OVERFLOW: int = 2
    DB_POOL_RECYCLE: int = 1800
    DB_POOL_TIMEOUT: int = 10
    DB_CONNECT_TIMEOUT: int = 5
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    TRUSTED_HOSTS: list[str] = ["localhost", "127.0.0.1"]

    MAX_REQUEST_BODY_BYTES: int = 262_144  # 256 KB
    CONTACT_RATE_LIMIT_MAX: int = 5
    CONTACT_RATE_LIMIT_WINDOW_SECONDS: int = 600
    AUTH_RATE_LIMIT_MAX: int = 5
    AUTH_RATE_LIMIT_WINDOW_SECONDS: int = 900

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def is_production(self) -> bool:
        return self.ENVIRONMENT.lower() == "production"

    @model_validator(mode="after")
    def validate_production_security(self) -> "Settings":
        if self.is_production:
            if self.SECRET_KEY == DEFAULT_INSECURE_SECRET or len(self.SECRET_KEY) < 32:
                raise ValueError(
                    "Production requires a strong SECRET_KEY (>= 32 random characters)."
                )
            if not self.COOKIE_SECURE:
                raise ValueError("Production requires COOKIE_SECURE=true.")
            if "*" in self.CORS_ORIGINS or "*" in self.TRUSTED_HOSTS:
                raise ValueError("Wildcard CORS_ORIGINS or TRUSTED_HOSTS is forbidden in production.")
        return self


settings = Settings()
