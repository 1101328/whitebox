from pydantic import BaseModel, EmailStr, Field

class SignUpIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    # Keep legacy fields optional for backward compatibility
    nameKanji: str | None = None
    nameKana: str | None = None
    familyNameKanji: str
    givenNameKanji: str
    familyNameKana: str
    givenNameKana: str
    # Optional profile fields at sign-up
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

class SignInIn(BaseModel):
    email: EmailStr
    password: str

class VerifyIn(BaseModel):
    token: str
