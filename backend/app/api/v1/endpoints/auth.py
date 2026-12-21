from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_claims, get_database, rate_limit
from app.core.config import settings
from app.core.security import create_access_token, verify_password
from app.models import User

router = APIRouter()


class LoginRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=255)
    password: str = Field(..., min_length=8, max_length=128)


@router.post(
    "/login",
    dependencies=[
        Depends(
            rate_limit(
                scope="auth_login",
                max_requests=settings.AUTH_RATE_LIMIT_MAX,
                window_seconds=settings.AUTH_RATE_LIMIT_WINDOW_SECONDS,
            )
        )
    ],
)
async def login(
    payload: LoginRequest,
    response: Response,
    db: Session = Depends(get_database),
) -> dict[str, Any]:
    normalized_email = payload.email.strip().lower()
    try:
        user = db.execute(
            select(User).where(User.email == normalized_email, User.is_active.is_(True))
        ).scalar_one_or_none()
    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Hệ thống cơ sở dữ liệu xác thực chưa sẵn sàng.",
        ) from exc

    if user is None or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email hoặc mật khẩu không chính xác.",
        )

    token = create_access_token(subject=str(user.id), role=user.role)
    response.set_cookie(
        key=settings.COOKIE_NAME,
        value=token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite=settings.COOKIE_SAMESITE,
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )

    return {
        "ok": True,
        "user": {
            "id": str(user.id),
            "email": user.email,
            "fullName": user.full_name,
            "role": user.role,
        },
    }


@router.post("/logout")
async def logout(response: Response) -> dict[str, bool]:
    response.delete_cookie(
        key=settings.COOKIE_NAME,
        path="/",
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite=settings.COOKIE_SAMESITE,
    )
    return {"ok": True}


@router.get("/me")
async def get_me(claims: dict[str, Any] = Depends(get_current_claims)) -> dict[str, Any]:
    return {
        "ok": True,
        "user": {
            "id": claims.get("sub"),
            "role": claims.get("role"),
        },
    }
