from fastapi import APIRouter, Depends, Header
from sqlmodel import Session, select

from app.core.db import get_session
from app.core.responses import fail, ok
from app.core.security import bearer, verify_token
from app.models import Page
from app.schemas import EventIn, LeadIn
from app.services import leads, pages

router = APIRouter(prefix="/api/public", tags=["public"])


def _published(db: Session, slug: str, authorization: str | None = None) -> Page:
    page = pages.by_slug(db, slug)
    # an admin token lets the admin preview unpublished pages
    if not page or (not page.published and not verify_token(bearer(authorization))):
        raise fail("errors.not_found", status_code=404)
    return page


@router.get("/default")
def default_page(db: Session = Depends(get_session)):
    page = db.exec(select(Page).where(Page.published == True).order_by(Page.id)).first()  # noqa: E712
    return ok({"slug": page.slug if page else None})


@router.get("/pages/{slug}")
def get_page(slug: str, db: Session = Depends(get_session), authorization: str | None = Header(default=None)):
    data = pages.page_out(_published(db, slug, authorization))
    data.pop("created_at"), data.pop("updated_at")
    # the PDF is handed out only after the form is sent
    data["settings"].pop("gift_file")
    for c in data["content"].values():
        c.pop("gift_file")
    return ok(data)


@router.post("/pages/{slug}/events")
def event(slug: str, body: EventIn, db: Session = Depends(get_session)):
    page = _published(db, slug)
    lang = body.lang if body.lang in page.langs else page.default_lang
    pages.track(db, page, body.kind, lang)
    return ok(None)


@router.post("/pages/{slug}/leads")
def lead(slug: str, body: LeadIn, db: Session = Depends(get_session)):
    page = _published(db, slug)
    if not page.settings.get("form_enabled", True):
        raise fail("errors.form_closed", status_code=403)
    lead = leads.create(db, page, body)
    gift = None
    if (page.settings or {}).get("form_mode") == "gift":
        gift = pages.gift_for(page, lead.lang if lead else body.lang if body.lang in page.langs else page.default_lang)
    return ok({"download_url": gift or None}, "lead.saved")
