from sqlalchemy.orm import Session
from users.models import User
from core.security import hash_password, verify_password, make_token
from .email import send_verify_mail

def create_user_and_send_email(db: Session, email: str, password: str,
                               nameKanji: str | None,
                               nameKana: str | None,
                               familyNameKanji: str,
                               givenNameKanji: str,
                               familyNameKana: str,
                               givenNameKana: str,
                               postalCode: str | None = None,
                               prefecture: str | None = None,
                               city: str | None = None,
                               address1: str | None = None,
                               address2: str | None = None,
                               building: str | None = None,
                               chome: str | None = None,
                               ban: str | None = None,
                               go: str | None = None,
                               gender: str | None = None):
    # Auto-compose legacy full name fields if not provided
    if not nameKanji:
        composed_kanji = f"{familyNameKanji} {givenNameKanji}".strip()
        nameKanji = composed_kanji
    if not nameKana:
        composed_kana = f"{familyNameKana} {givenNameKana}".strip()
        nameKana = composed_kana
    exists = db.query(User).filter(User.email == email).first()
    if exists:
        return False, "Email already registered"
    user = User(
        email=email,
        password_hash=hash_password(password),
        nameKanji=nameKanji,
        nameKana=nameKana,
        familyNameKanji=familyNameKanji,
        givenNameKanji=givenNameKanji,
        familyNameKana=familyNameKana,
        givenNameKana=givenNameKana,
        postalCode=postalCode,
        prefecture=prefecture,
        city=city,
        address1=address1,
        address2=address2,
        building=building,
        chome=chome,
        ban=ban,
        go=go,
        gender=gender,
        email_verified=False,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = make_token(user.id, 30, "verify")
    send_verify_mail(email, token)
    return True, None

def verify_email_token(db: Session, token_data: dict):
    user_id = token_data["sub"]
    user = db.get(User, user_id)
    if not user:
        return None
    user.email_verified = True
    db.add(user)
    db.commit()
    return user

def issue_token_pair(user_id: str):
    access = make_token(user_id, 30, "access")
    refresh = make_token(user_id, 60*24*14, "refresh")
    return access, refresh
