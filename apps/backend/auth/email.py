import ssl, smtplib
from email.message import EmailMessage
from core.config import settings

def send_verify_mail(to: str, token: str, pre: str | None = None):
    url = f"{settings.FRONTEND_ORIGIN}/auth/verify/{token}"
    msg = EmailMessage()
    sub_pre = f" (pre:{pre[:8]}...)" if pre else ""
    msg["Subject"] = f"【本人確認{sub_pre}】メールアドレス認証のご案内"
    msg["From"] = settings.EMAIL_FROM
    msg["To"] = to
    body = [
        "以下のリンクをクリックして認証を完了してください。",
        url,
        "有効期限：30分",
    ]
    if pre:
        body.append(f"(参照用 pre:{pre})")
    msg.set_content("\n".join(body))
    ctx = ssl.create_default_context()
    with smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, context=ctx) as s:
        if settings.SMTP_USER:
            s.login(settings.SMTP_USER, settings.SMTP_PASS)
        s.send_message(msg)
