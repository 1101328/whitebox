from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Boolean
import uuid
from core.db import Base

class User(Base):
    __tablename__ = "users"
    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    email_verified: Mapped[bool] = mapped_column(Boolean, default=False)

    # Backward-compat single-field names
    nameKanji: Mapped[str | None] = mapped_column(String(255), nullable=True)
    nameKana: Mapped[str | None] = mapped_column(String(255), nullable=True)

    # Split names (preferred)
    familyNameKanji: Mapped[str | None] = mapped_column(String(255), nullable=True)
    givenNameKanji: Mapped[str | None] = mapped_column(String(255), nullable=True)
    familyNameKana: Mapped[str | None] = mapped_column(String(255), nullable=True)
    givenNameKana: Mapped[str | None] = mapped_column(String(255), nullable=True)

    postalCode: Mapped[str | None] = mapped_column(String(16), nullable=True)
    prefecture: Mapped[str | None] = mapped_column(String(64), nullable=True)
    city: Mapped[str | None] = mapped_column(String(128), nullable=True)
    address1: Mapped[str | None] = mapped_column(String(128), nullable=True)
    address2: Mapped[str | None] = mapped_column(String(128), nullable=True)
    # Building name / room number (optional)
    building: Mapped[str | None] = mapped_column(String(128), nullable=True)
    # Address numeric parts
    chome: Mapped[str | None] = mapped_column(String(16), nullable=True)
    ban: Mapped[str | None] = mapped_column(String(16), nullable=True)
    go: Mapped[str | None] = mapped_column(String(16), nullable=True)
    # Gender
    gender: Mapped[str | None] = mapped_column(String(16), nullable=True)
    phone: Mapped[str | None] = mapped_column(String(32), nullable=True)
    birthday: Mapped[str | None] = mapped_column(String(16), nullable=True)
