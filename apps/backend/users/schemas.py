from pydantic import BaseModel, ConfigDict

class ProfileIn(BaseModel):
    postalCode: str
    prefecture: str
    city: str
    address1: str
    address2: str | None = None
    building: str | None = None
    chome: str
    ban: str
    go: str
    gender: str
    phone: str
    birthday: str  # YYYY-MM-DD
    familyNameKanji: str | None = None
    givenNameKanji: str | None = None
    familyNameKana: str | None = None
    givenNameKana: str | None = None

class DeleteIn(BaseModel):
    password: str

class UserOut(BaseModel):
    id: str
    email: str
    nameKanji: str | None = None
    nameKana: str | None = None
    familyNameKanji: str | None = None
    givenNameKanji: str | None = None
    familyNameKana: str | None = None
    givenNameKana: str | None = None
    postalCode: str | None = None
    prefecture: str | None = None
    city: str | None = None
    address1: str | None = None
    address2: str | None = None
    building: str | None = None
    chome: str | None = None
    ban: str | None = None
    go: str | None = None
    gender: str | None = None
    phone: str | None = None
    birthday: str | None = None
    email_verified: bool

    # Allow constructing from SQLAlchemy ORM objects
    model_config = ConfigDict(from_attributes=True)
