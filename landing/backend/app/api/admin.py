import secrets
from pathlib import Path

from fastapi import APIRouter, Depends, File, UploadFile
from fastapi.responses import Response
from sqlmodel import Session, select

from app.core.config import settings
from app.core.db import get_session
from app.core.responses import fail, ok
from app.core.security import check_password, create_token, require_admin
from app.models import Page
from app.schemas import LeadPatch, LoginIn, PageCreate, PageUpdate
from app.services import leads, pages

router = APIRouter(prefix="/api/admin", tags=["admin"])
auth = [Depends(require_admin)]
UPLOAD_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".pdf"}


@router.post("/login")
def login(body: LoginIn):
    if not check_password(body.password):
        raise fail("errors.bad_password", status_code=401)
    return ok({"token": create_token()}, "auth.login_ok")


@router.get("/me", dependencies=auth)
def me():
    return ok({"user": "admin"})


# ---------- pages ----------
@router.get("/pages", dependencies=auth)
def list_pages(db: Session = Depends(get_session)):
    stats = pages.totals(db)
    rows = []
    for p in db.exec(select(Page).order_by(Page.updated_at.desc())):
        rows.append({
            "id": p.id, "slug": p.slug, "name": p.name, "published": p.published,
            "langs": p.langs, "updated_at": p.updated_at.isoformat(),
            "stats": stats.get(p.id, {"view": 0, "whatsapp": 0, "pay": 0, "download": 0, "lead": 0}),
        })
    return ok(rows)


@router.post("/pages", dependencies=auth, status_code=201)
def create_page(body: PageCreate, db: Session = Depends(get_session)):
    return ok(pages.page_out(pages.create(db, body)), "page.created")


@router.get("/pages/{page_id}", dependencies=auth)
def get_page(page_id: int, db: Session = Depends(get_session)):
    return ok(pages.page_out(pages.get_or_404(db, page_id)))


@router.put("/pages/{page_id}", dependencies=auth)
def update_page(page_id: int, body: PageUpdate, db: Session = Depends(get_session)):
    page = pages.update(db, pages.get_or_404(db, page_id), body)
    return ok(pages.page_out(page), "page.saved")


@router.post("/pages/{page_id}/duplicate", dependencies=auth, status_code=201)
def duplicate_page(page_id: int, db: Session = Depends(get_session)):
    return ok(pages.page_out(pages.duplicate(db, pages.get_or_404(db, page_id))), "page.duplicated")


@router.delete("/pages/{page_id}", dependencies=auth)
def delete_page(page_id: int, db: Session = Depends(get_session)):
    pages.delete(db, pages.get_or_404(db, page_id))
    return ok(None, "page.deleted")


@router.get("/pages/{page_id}/stats", dependencies=auth)
def page_stats(page_id: int, days: int = 30, db: Session = Depends(get_session)):
    pages.get_or_404(db, page_id)
    days = max(1, min(days, 365))
    return ok({"totals": pages.totals(db).get(page_id, {}), "daily": pages.daily(db, page_id, days)})


# ---------- leads ----------
@router.get("/leads", dependencies=auth)
def list_leads(page_id: int | None = None, db: Session = Depends(get_session)):
    return ok(leads.listing(db, page_id))


@router.get("/leads.csv", dependencies=auth)
def export_leads(page_id: int | None = None, db: Session = Depends(get_session)):
    return Response(
        leads.to_csv(leads.listing(db, page_id)),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": 'attachment; filename="leads.csv"'},
    )


@router.patch("/leads/{lead_id}", dependencies=auth)
def patch_lead(lead_id: int, body: LeadPatch, db: Session = Depends(get_session)):
    lead = leads.get_or_404(db, lead_id)
    lead.status = body.status
    db.add(lead)
    db.commit()
    return ok(leads.lead_out(lead), "lead.updated")


@router.delete("/leads/{lead_id}", dependencies=auth)
def delete_lead(lead_id: int, db: Session = Depends(get_session)):
    db.delete(leads.get_or_404(db, lead_id))
    db.commit()
    return ok(None, "lead.deleted")


# ---------- uploads ----------
@router.post("/uploads", dependencies=auth, status_code=201)
async def upload(file: UploadFile = File(...)):
    ext = Path(file.filename or "").suffix.lower()
    if ext not in UPLOAD_EXT:
        raise fail("errors.bad_file_type", status_code=415)
    data = await file.read(settings.max_upload_mb * 1024 * 1024 + 1)
    if ext == ".pdf" and not data.startswith(b"%PDF"):
        raise fail("errors.bad_file_type", status_code=415)
    if len(data) > settings.max_upload_mb * 1024 * 1024:
        raise fail("errors.file_too_big", status_code=413)
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    name = f"{secrets.token_hex(8)}{ext}"
    (settings.upload_dir / name).write_bytes(data)
    return ok({"url": f"/uploads/{name}"}, "upload.ok")
