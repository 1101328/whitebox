import os
from core.db import SessionLocal, init_db
from users.models import User
from core.security import hash_password


def main() -> None:
    init_db()
    email = os.getenv("SEED_EMAIL", "test@test.com")
    password = os.getenv("SEED_PASSWORD", "1234")

    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == email).first()
        if user:
            user.password_hash = hash_password(password)
            user.email_verified = True
            db.add(user)
            db.commit()
            print(f"[seed] Updated existing user: {email}")
        else:
            user = User(
                email=email,
                password_hash=hash_password(password),
                email_verified=True,
                nameKanji="テスト",
                nameKana="テスト",
            )
            db.add(user)
            db.commit()
            print(f"[seed] Created user: {email}")
    finally:
        db.close()


if __name__ == "__main__":
    main()


