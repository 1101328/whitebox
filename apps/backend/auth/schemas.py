from pydantic import BaseModel, EmailStr, Field

class SignUpIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    # Keep legacy fields optional for backward compatibility
    nameKanji: str
    nameKana: str
    familyNameKanji: str
    givenNameKanji: str
    familyNameKana: str
    givenNameKana: str

    # 필수 개인정보
    gender: str
    phone: str
    birthday: str

    # 필수 주소 정보
    postalCode: str
    prefecture: str
    city: str
    address1: str
    address2: str
    chome: str
    ban: str
    go: str
    building: str | None = None 

class SignInIn(BaseModel):
    email: EmailStr
    password: str

class VerifyIn(BaseModel):
    token: str
