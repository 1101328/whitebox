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
    nameKanji: Mapped[str | None] = mapped_column("namekanji", String(255), nullable=True)
    nameKana: Mapped[str | None] = mapped_column("namekana", String(255), nullable=True)

    # Split names (preferred)
    familyNameKanji: Mapped[str | None] = mapped_column("familynamekanji", String(255), nullable=True)
    givenNameKanji: Mapped[str | None] = mapped_column("givennamekanji", String(255), nullable=True)
    familyNameKana: Mapped[str | None] = mapped_column("familynamekana", String(255), nullable=True)
    givenNameKana: Mapped[str | None] = mapped_column("givennamekana", String(255), nullable=True)

    # 개인정보 (필수)
    gender: Mapped[str] = mapped_column(String(16), nullable=True)
    phone: Mapped[str] = mapped_column(String(32), nullable=True)
    birthday: Mapped[str] = mapped_column(String(16), nullable=True)
    
    # 주소 정보 (필수)
    postalCode: Mapped[str] = mapped_column("postalcode", String(16), nullable=True)
    prefecture: Mapped[str] = mapped_column(String(64), nullable=True)
    city: Mapped[str] = mapped_column(String(128), nullable=True)
    chomei: Mapped[str] = mapped_column(String(128), nullable=True)
    # Address numeric parts (선택사항)
    chome: Mapped[str | None] = mapped_column(String(16), nullable=True)
    ban: Mapped[str | None] = mapped_column(String(16), nullable=True)
    go: Mapped[str | None] = mapped_column(String(16), nullable=True)
    # 番地 (丁目、番、号 대신 사용)
    banchi: Mapped[str | None] = mapped_column(String(128), nullable=True)
    # Building name / room number (선택)
    building: Mapped[str] = mapped_column(String(128), nullable=True)
