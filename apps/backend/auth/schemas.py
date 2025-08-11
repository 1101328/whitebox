from pydantic import BaseModel, EmailStr, Field

class SignUpIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    familyNameKanji: str
    givenNameKanji: str
    familyNameKana: str
    givenNameKana: str

class SignUpCompleteIn(BaseModel):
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

class SignInIn(BaseModel):
    email: EmailStr
    password: str

class VerifyIn(BaseModel):
    token: str
