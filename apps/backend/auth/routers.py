from fastapi import APIRouter, Depends, HTTPException, Response, Request
from sqlalchemy.orm import Session
from core.db import get_db
from core.security import set_auth_cookies, issue_token_pair
from .schemas import SignUpIn, SignUpCompleteIn, SignInIn, VerifyIn
from .service import create_user_and_send_email, verify_email_token, complete_user_profile
from users.models import User
from core.security import decode_token, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])

@router.on_event("startup")
def on_startup():
    # 이벤트 핸들러
    pass

@router.post("/sign-up")
def sign_up(payload: SignUpIn, response: Response, db: Session = Depends(get_db)):
    # 1단계: 기본 정보만으로 사용자 생성
    success, error = create_user_and_send_email(
        db,
        payload.email,
        payload.password,
        payload.familyNameKanji,
        payload.givenNameKanji,
        payload.familyNameKana,
        payload.givenNameKana,
    )
    if not success:
        raise HTTPException(400, error)
    return {"ok": True}

@router.post("/verify-email")
def verify_email(payload: VerifyIn, response: Response, db: Session = Depends(get_db)):
    data = decode_token(payload.token)
    if not data or data.get("scope") != "verify":
        raise HTTPException(400, "Invalid token")
    user = verify_email_token(db, data)
    if not user:
        raise HTTPException(400, "Invalid token")
    # 이메일 인증 완료 후 자동 로그인
    access, refresh = issue_token_pair(user.id)
    set_auth_cookies(response, access, refresh)
    return {"ok": True}

@router.post("/sign-in")
def sign_in(payload: SignInIn, response: Response, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        raise HTTPException(400, "メールアドレスまたはパスワードが正しくありません")
    
    if not verify_password(payload.password, user.password_hash):
        raise HTTPException(400, "メールアドレスまたはパスワードが正しくありません")
    
    access, refresh = issue_token_pair(user.id)
    set_auth_cookies(response, access, refresh)
    return {"ok": True}

@router.post("/sign-out")
def sign_out(response: Response):
    response.delete_cookie("access")
    response.delete_cookie("refresh")
    return {"ok": True}
