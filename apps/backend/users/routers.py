from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from core.security import current_user_from_cookies
from core.db import get_db
from .schemas import ProfileIn, UserOut, DeleteIn
from users.models import User
from core.security import decode_token, verify_password
from auth.service import complete_user_profile
from auth.schemas import SignUpCompleteIn

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me", response_model=UserOut)
def me(request: Request, db: Session = Depends(get_db)):
    user = current_user_from_cookies(request, db)
    return user

@router.put("/me")
def update_me(payload: ProfileIn, request: Request, db: Session = Depends(get_db)):
    user = current_user_from_cookies(request, db)
    data = payload.model_dump()
    # Compose legacy name fields from split ones if provided
    fam_kj = data.get("familyNameKanji")
    giv_kj = data.get("givenNameKanji")
    fam_kn = data.get("familyNameKana")
    giv_kn = data.get("givenNameKana")
    if fam_kj or giv_kj:
        composed = f"{fam_kj or ''} {giv_kj or ''}".strip()
        data["nameKanji"] = composed
    if fam_kn or giv_kn:
        composed = f"{fam_kn or ''} {giv_kn or ''}".strip()
        data["nameKana"] = composed
    for k, v in data.items():
        setattr(user, k, v)
    db.add(user)
    db.commit()
    return {"ok": True}

@router.post("/profile/complete")
def complete_profile(payload: SignUpCompleteIn, request: Request, db: Session = Depends(get_db)):
    """이메일 인증 후 사용자 프로필을 완성합니다."""
    user = current_user_from_cookies(request, db)
    
    if not user.email_verified:
        raise HTTPException(400, "メール認証が完了していません")
    
    success, error = complete_user_profile(db, user.id, payload.model_dump())
    if not success:
        raise HTTPException(400, error)
    
    return {"ok": True}

@router.delete("/me")
def delete_me(payload: DeleteIn, request: Request, db: Session = Depends(get_db)):
    user = current_user_from_cookies(request, db)
    # 비밀번호 확인 후 계정 삭제
    if not verify_password(payload.password, user.password_hash):
        raise HTTPException(400, "パスワードが一致しません")
    db.delete(user)
    db.commit()
    return {"ok": True}
