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
    nameKanji: Mapped[str | None] = mapped_column(String(255), nullable=False)
    nameKana: Mapped[str | None] = mapped_column(String(255), nullable=False)

    # Split names (preferred)
    familyNameKanji: Mapped[str | None] = mapped_column(String(255), nullable=False)
    givenNameKanji: Mapped[str | None] = mapped_column(String(255), nullable=False)
    familyNameKana: Mapped[str | None] = mapped_column(String(255), nullable=False)
    givenNameKana: Mapped[str | None] = mapped_column(String(255), nullable=False)

    # 개인정보 (필수)
    gender: Mapped[str] = mapped_column(String(16), nullable=False)
    phone: Mapped[str] = mapped_column(String(32), nullable=False)
    birthday: Mapped[str] = mapped_column(String(16), nullable=False)
    
    # 주소 정보 (필수)
    postalCode: Mapped[str] = mapped_column(String(16), nullable=False)
    prefecture: Mapped[str] = mapped_column(String(64), nullable=False)
    city: Mapped[str] = mapped_column(String(128), nullable=False)
    address1: Mapped[str] = mapped_column(String(128), nullable=False)
    address2: Mapped[str | None] = mapped_column(String(128), nullable=False)
    # Address numeric parts (필수)
    chome: Mapped[str] = mapped_column(String(16), nullable=False)
    ban: Mapped[str] = mapped_column(String(16), nullable=False)
    go: Mapped[str] = mapped_column(String(16), nullable=False)
    # Building name / room number (선택)
    building: Mapped[str] = mapped_column(String(128), nullable=True)
