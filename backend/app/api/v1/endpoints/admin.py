from typing import Any, Literal
import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel
from sqlalchemy import desc, func, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.dependencies import get_database, require_admin
from app.models import Contact, News, Project, Service

router = APIRouter()


class ContactStatusUpdate(BaseModel):
    status: Literal["new", "in_progress", "resolved", "archived"]


@router.get("/dashboard")
async def admin_dashboard(
    claims: dict[str, Any] = Depends(require_admin),
    db: Session = Depends(get_database),
) -> dict[str, Any]:
    stats = {"services": 6, "projects": 6, "news": 3, "contacts": 0}
    try:
        stats = {
            "services": db.scalar(select(func.count()).select_from(Service)) or 0,
            "projects": db.scalar(select(func.count()).select_from(Project)) or 0,
            "news": db.scalar(select(func.count()).select_from(News)) or 0,
            "contacts": db.scalar(select(func.count()).select_from(Contact)) or 0,
        }
    except SQLAlchemyError:
        pass

    return {
        "ok": True,
        "adminId": claims.get("sub"),
        "stats": stats,
    }


@router.get("/contacts")
async def list_contacts(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0, le=10000),
    _: dict[str, Any] = Depends(require_admin),
    db: Session = Depends(get_database),
) -> dict[str, Any]:
    try:
        rows = db.execute(
            select(Contact)
            .order_by(desc(Contact.created_at))
            .offset(offset)
            .limit(limit)
        ).scalars().all()
        total = db.scalar(select(func.count()).select_from(Contact)) or 0
    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Không thể truy vấn danh sách liên hệ.",
        ) from exc

    return {
        "ok": True,
        "total": total,
        "items": [
            {
                "id": str(row.id),
                "referenceId": row.reference_id,
                "fullName": row.full_name,
                "company": row.company,
                "email": row.email,
                "phone": row.phone,
                "services": row.services,
                "status": row.status,
                "createdAt": row.created_at.isoformat() if row.created_at else None,
            }
            for row in rows
        ],
    }


@router.patch("/contacts/{contact_id}/status")
async def update_contact_status(
    contact_id: uuid.UUID,
    payload: ContactStatusUpdate,
    _: dict[str, Any] = Depends(require_admin),
    db: Session = Depends(get_database),
) -> dict[str, Any]:
    try:
        record = db.get(Contact, contact_id)
        if not record:
            raise HTTPException(status_code=404, detail="Không tìm thấy yêu cầu liên hệ.")
        record.status = payload.status
        db.commit()
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Không thể cập nhật trạng thái liên hệ.",
        ) from exc

    return {"ok": True, "id": str(contact_id), "status": payload.status}
