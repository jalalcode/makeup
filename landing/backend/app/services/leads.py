import csv
import io

from sqlmodel import Session, select

from app.core.responses import fail
from app.models import Lead, Page
from app.schemas import LeadIn
from app.services.pages import track


def lead_out(lead: Lead, slug: str | None = None) -> dict:
    return {
        "id": lead.id,
        "page_id": lead.page_id,
        "page_slug": slug,
        "name": lead.name,
        "phone": lead.phone,
        "email": lead.email,
        "city": lead.city,
        "lang": lead.lang,
        "status": lead.status,
        "created_at": lead.created_at.isoformat(),
    }


def create(db: Session, page: Page, data: LeadIn) -> Lead | None:
    if data.website:  # honeypot filled: pretend success, store nothing
        return None
    mode = (page.settings or {}).get("form_mode", "signup")
    if mode == "gift" and not data.email:
        raise fail("errors.email_required", status_code=422)
    if mode == "signup" and not data.phone:
        raise fail("errors.phone_required", status_code=422)
    lang = data.lang if data.lang in page.langs else page.default_lang
    lead = Lead(page_id=page.id, name=data.name.strip(), phone=data.phone, email=data.email, city=data.city.strip(), lang=lang)
    db.add(lead)
    db.commit()
    db.refresh(lead)
    track(db, page, "lead", lang)
    return lead


def listing(db: Session, page_id: int | None = None) -> list[dict]:
    q = select(Lead, Page.slug).join(Page, Page.id == Lead.page_id).order_by(Lead.created_at.desc())
    if page_id:
        q = q.where(Lead.page_id == page_id)
    return [lead_out(lead, slug) for lead, slug in db.exec(q)]


def get_or_404(db: Session, lead_id: int) -> Lead:
    lead = db.get(Lead, lead_id)
    if not lead:
        raise fail("errors.not_found", status_code=404)
    return lead


def _safe(value: str) -> str:
    # stop spreadsheet formula injection when the CSV is opened in Excel
    return "'" + value if value[:1] in ("=", "+", "-", "@") else value


def to_csv(rows: list[dict]) -> str:
    buf = io.StringIO()
    buf.write("﻿")  # BOM so Excel shows Arabic correctly
    cols = ["created_at", "page_slug", "name", "phone", "email", "city", "lang", "status"]
    w = csv.writer(buf)
    w.writerow(cols)
    for r in rows:
        w.writerow([_safe(str(r[c] or "")) for c in cols])
    return buf.getvalue()
