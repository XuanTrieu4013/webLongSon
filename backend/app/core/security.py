from collections import deque
from datetime import datetime, timedelta, timezone
import hmac
import threading
import time
from typing import Any

import jwt
from jwt import InvalidTokenError
from passlib.context import CryptContext

from app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
ALGORITHM = "HS256"


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    if not plain_password or not hashed_password:
        return False
    return pwd_context.verify(plain_password, hashed_password)


def constant_time_equals(a: str, b: str) -> bool:
    return hmac.compare_digest(a.encode("utf-8"), b.encode("utf-8"))


def create_access_token(
    subject: str,
    role: str = "admin",
    expires_delta: timedelta | None = None,
) -> str:
    now = datetime.now(timezone.utc)
    expire = now + (
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    payload: dict[str, Any] = {
        "sub": subject,
        "role": role,
        "type": "access",
        "iss": settings.JWT_ISSUER,
        "aud": settings.JWT_AUDIENCE,
        "iat": int(now.timestamp()),
        "nbf": int(now.timestamp()),
        "exp": int(expire.timestamp()),
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str) -> dict[str, Any]:
    payload = jwt.decode(
        token,
        settings.SECRET_KEY,
        algorithms=[ALGORITHM],
        audience=settings.JWT_AUDIENCE,
        issuer=settings.JWT_ISSUER,
        options={"require": ["sub", "role", "type", "exp", "iat"]},
    )
    if payload.get("type") != "access":
        raise InvalidTokenError("Invalid token type.")
    return payload


def mask_email(email: str) -> str:
    parts = email.split("@", 1)
    if len(parts) != 2:
        return "***"
    local, domain = parts
    visible = local[:2] if len(local) > 2 else local[:1]
    return f"{visible}***@{domain}"


def mask_phone(phone: str) -> str:
    digits = "".join(ch for ch in phone if ch.isdigit())
    if len(digits) < 4:
        return "***"
    return f"***{digits[-3:]}"


class SlidingWindowRateLimiter:
    """Thread-safe bounded in-memory sliding-window rate limiter keyed by client IP & scope."""

    def __init__(self, max_keys: int = 10_000) -> None:
        self._max_keys = max(1, max_keys)
        self._buckets: dict[str, deque[float]] = {}
        self._expires_at: dict[str, float] = {}
        self._checks = 0
        self._lock = threading.Lock()

    def _evict_locked(self, now: float) -> None:
        expired = [k for k, exp in self._expires_at.items() if exp <= now]
        for k in expired:
            self._buckets.pop(k, None)
            self._expires_at.pop(k, None)
        while len(self._buckets) >= self._max_keys:
            oldest_key = next(iter(self._buckets))
            self._buckets.pop(oldest_key, None)
            self._expires_at.pop(oldest_key, None)

    def check(self, key: str, max_requests: int, window_seconds: int) -> tuple[bool, int]:
        now = time.monotonic()
        cutoff = now - window_seconds
        with self._lock:
            self._checks += 1
            if (self._checks & 255) == 0 or (
                key not in self._buckets and len(self._buckets) >= self._max_keys
            ):
                self._evict_locked(now)

            bucket = self._buckets.get(key)
            if bucket is None:
                bucket = deque()
            else:
                while bucket and bucket[0] <= cutoff:
                    bucket.popleft()

            if len(bucket) >= max_requests:
                retry_after = max(1, int(bucket[0] + window_seconds - now))
                self._buckets[key] = bucket
                self._expires_at[key] = bucket[-1] + window_seconds
                return False, retry_after

            bucket.append(now)
            # Re-insert to preserve recency order for bounded eviction
            self._buckets.pop(key, None)
            self._buckets[key] = bucket
            self._expires_at[key] = now + window_seconds
            return True, 0

    def reset(self) -> None:
        with self._lock:
            self._buckets.clear()
            self._expires_at.clear()
            self._checks = 0


rate_limiter = SlidingWindowRateLimiter()
