"""核心配置模块"""
import os
from typing import Literal
from dotenv import load_dotenv

load_dotenv()

EnvType = Literal["dev", "test", "prod"]


class Settings:
    """应用配置类"""

    def __init__(self) -> None:
        self.env: EnvType = os.getenv("ENV", "dev")  # type: ignore
        self.host: str = os.getenv("HOST", "0.0.0.0")
        self.port: int = int(os.getenv("PORT", "8000"))
        self.debug: bool = os.getenv("DEBUG", "true").lower() == "true"
        self.api_prefix: str = os.getenv("API_PREFIX", "/api")

        cors_origins_str = os.getenv(
            "CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
        )
        self.cors_origins: list[str] = [
            origin.strip() for origin in cors_origins_str.split(",")
        ]

    @property
    def is_dev(self) -> bool:
        return self.env == "dev"

    @property
    def is_prod(self) -> bool:
        return self.env == "prod"


settings = Settings()