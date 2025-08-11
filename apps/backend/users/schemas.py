from pydantic import BaseModel, ConfigDict

class ProfileIn(BaseModel):
    # 개인정보
    gender: str
    phone: str
    birthday: str

    # 주소 정보
    postalCode: str
    prefecture: str
    city: str
    chomei: str
    chome: str | None = None
    ban: str | None = None
    go: str | None = None
    banchi: str | None = None
    building: str | None = None

class DeleteIn(BaseModel):
    password: str

class UserOut(BaseModel):
    id: str
    email: str
    email_verified: bool
    nameKanji: str | None = None
    nameKana: str | None = None
    familyNameKanji: str | None = None
    givenNameKanji: str | None = None
    familyNameKana: str | None = None
    givenNameKana: str | None = None
    gender: str | None = None
    phone: str | None = None
    birthday: str | None = None
    postalCode: str | None = None
    prefecture: str | None = None
    city: str | None = None
    chomei: str | None = None
    chome: str | None = None
    ban: str | None = None
    go: str | None = None
    banchi: str | None = None
    building: str | None = None

    # Allow constructing from SQLAlchemy ORM objects
    model_config = ConfigDict(from_attributes=True)
