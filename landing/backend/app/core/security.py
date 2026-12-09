"""Single-admin auth: password from .env, stateless HMAC-signed token."""
import base64
import hashlib
import hmac
import json
import time

from fastapi import Header

from app.core.config import settings
from app.core.responses import fail


def _sign(raw: bytes) -> str:
    return hmac.new(settings.secret_key.encode(), raw, hashlib.sha256).hexdigest()


def check_password(password: str) -> bool:
    return hmac.compare_digest(password.encode(), settings.admin_password.encode())


def create_token() -> str:
    payload = json.dumps({"sub": "admin", "exp": int(time.time()) + settings.token_hours * 3600}).encode()
    body = base64.urlsafe_b64encode(payload).decode()
    return f"{body}.{_sign(body.encode())}"


def verify_token(token: str | None) -> bool:
    if not token or "." not in token:
        return False
    body, sig = token.rsplit(".", 1)
    if not hmac.compare_digest(sig, _sign(body.encode())):
        return False
    try:
        payload = json.loads(base64.urlsafe_b64decode(body.encode()))
    except ValueError:
        return False
    return payload.get("exp", 0) > time.time()


def bearer(authorization: str | None) -> str | None:
    if authorization and authorization.lower().startswith("bearer "):
        return authorization[7:]
    return None


def require_admin(authorization: str | None = Header(default=None)) -> None:
    if not verify_token(bearer(authorization)):
        raise fail("errors.unauthorized", status_code=401)
