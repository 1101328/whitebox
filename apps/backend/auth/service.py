from sqlalchemy.orm import Session
from users.models import User
from core.security import hash_password, verify_password, make_token
from .email import send_verify_mail

def create_user_and_send_email(db: Session, email: str, password: str,
                               familyNameKanji: str,
                               givenNameKanji: str,
                               familyNameKana: str,
                               givenNameKana: str):
    # Auto-compose legacy full name fields
    nameKanji = f"{familyNameKanji} {givenNameKanji}".strip()
    nameKana = f"{familyNameKana} {givenNameKana}".strip()
    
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
        # 기본값을 빈 문자열로 설정
        gender="",
        phone="",
        birthday="",
        postalCode="",
        prefecture="",
        city="",
        chomei="",
        chome="",
        ban="",
        go="",
        banchi="",
        building=None,
        email_verified=False,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = make_token(user.id, 30, "verify")
    send_verify_mail(email, token)
    return True, None

def complete_user_profile(db: Session, user_id: str, profile_data: dict):
    """이메일 인증 후 사용자 프로필을 완성합니다."""
    user = db.get(User, user_id)
    if not user:
        return False, "User not found"
    
    if not user.email_verified:
        return False, "Email not verified"
    
    # 프로필 정보 업데이트
    for field, value in profile_data.items():
        if hasattr(user, field):
            setattr(user, field, value)
    
    db.add(user)
    db.commit()
    db.refresh(user)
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
