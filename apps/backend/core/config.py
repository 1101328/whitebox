from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "sqlite:///./app.db"

    # Security (required)
    JWT_SECRET: str

    # Origins
    FRONTEND_ORIGIN: str = "https://localhost"
    BACKEND_ORIGIN: str = "http://localhost:8000"

    # SMTP (host/port have sensible defaults; credentials required)
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 465
    SMTP_USER: str
    SMTP_PASS: str
    EMAIL_FROM: str

    # Load from environment and .env
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
