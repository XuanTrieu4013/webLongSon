from datetime import datetime, timezone
import logging
import re
import secrets

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.dependencies import get_database, rate_limit
from app.core.config import settings
from app.core.security import mask_email, mask_phone
from app.models import Contact

router = APIRouter()
logger = logging.getLogger("longson.contacts")

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
PHONE_RE = re.compile(r"^[0-9+\-\s().]{8,20}$")
CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def _clean_text(value: str) -> str:
    return CONTROL_CHARS_RE.sub("", value).strip()


class ContactCreate(BaseModel):
    fullName: str = Field(..., min_length=2, max_length=120)
    company: str = Field(..., min_length=2, max_length=160)
    email: str = Field(..., min_length=5, max_length=254)
    phone: str = Field(..., min_length=8, max_length=20)
    services: list[str] = Field(default_factory=list, max_length=10)
    message: str = Field(..., min_length=5, max_length=2000)
    website: str = Field(default="", max_length=200)  # Honeypot anti-bot field

    @field_validator("fullName", "company", "message")
    @classmethod
    def sanitize_text(cls, value: str) -> str:
        cleaned = _clean_text(value)
        if not cleaned:
            raise ValueError("Trường thông tin không được để trống.")
        return cleaned

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = _clean_text(value).lower()
        if not EMAIL_RE.match(cleaned):
            raise ValueError("Địa chỉ email chưa đúng định dạng.")
        return cleaned

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        cleaned = _clean_text(value)
        if not PHONE_RE.match(cleaned):
            raise ValueError("Số điện thoại chưa hợp lệ.")
        return cleaned

    @field_validator("services")
    @classmethod
    def sanitize_services(cls, items: list[str]) -> list[str]:
        return [_clean_text(item)[:80] for item in items if _clean_text(item)][:10]


@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    dependencies=[
        Depends(
            rate_limit(
                scope="contact_submit",
                max_requests=settings.CONTACT_RATE_LIMIT_MAX,
                window_seconds=settings.CONTACT_RATE_LIMIT_WINDOW_SECONDS,
            )
        )
    ],
)
async def create_contact(
    payload: ContactCreate,
    db: Session = Depends(get_database),
) -> dict:
    reference_id = f"LS-{datetime.now(timezone.utc).year}-{secrets.randbelow(9000) + 1000}"

    # Silently discard bot submissions filling the hidden honeypot field
    if payload.website.strip():
        logger.warning("Blocked suspected bot contact submission ref=%s", reference_id)
        return {
            "ok": True,
            "referenceId": reference_id,
            "message": "Yêu cầu tư vấn đã được tiếp nhận thành công.",
        }

    saved_to_db = False
    try:
        record = Contact(
            reference_id=reference_id,
            full_name=payload.fullName,
            company=payload.company,
            email=payload.email,
            phone=payload.phone,
            services=payload.services,
            message=payload.message,
            status="new",
        )
        db.add(record)
        db.commit()
        saved_to_db = True
    except SQLAlchemyError:
        db.rollback()
        if settings.is_production:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Không thể lưu yêu cầu lúc này. Vui lòng thử lại sau.",
            )

    logger.info(
        "Contact inquiry accepted ref=%s email=%s phone=%s services=%d persisted=%s",
        reference_id,
        mask_email(payload.email),
        mask_phone(payload.phone),
        len(payload.services),
        saved_to_db,
    )

    return {
        "ok": True,
        "referenceId": reference_id,
        "message": "Yêu cầu tư vấn đã được tiếp nhận thành công.",
    }
