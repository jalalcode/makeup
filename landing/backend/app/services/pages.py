from collections import defaultdict
from datetime import date, timedelta

from sqlalchemy import func
from sqlmodel import Session, select

from app.core.responses import fail
from app.models import Event, Lead, Page, now
from app.schemas import LangContent, PageCreate, PageSettings, PageUpdate
from app.services.templates import starter_content, starter_settings


def _content(p: Page, lang: str) -> dict:
    """Content of one language; pages saved before per-language video/PDF inherit the old shared values."""
    c = LangContent.model_validate((p.content or {}).get(lang, {}))
    s = p.settings or {}
    if not c.video.url and s.get("video_url"):
        c.video.url = s["video_url"]
    if not c.gift_file and s.get("gift_file"):
        c.gift_file = s["gift_file"]
    return c.model_dump(mode="json")


def gift_for(p: Page, lang: str) -> str:
    """File to hand out after the gift form: the visitor's language, else the default language."""
    return _content(p, lang)["gift_file"] or _content(p, p.default_lang)["gift_file"]


def page_out(p: Page) -> dict:
    return {
        "id": p.id,
        "slug": p.slug,
        "name": p.name,
        "published": p.published,
        "default_lang": p.default_lang,
        "langs": p.langs,
        "settings": PageSettings.model_validate(p.settings or {}).model_dump(mode="json"),
        "content": {lang: _content(p, lang) for lang in p.langs},
        "created_at": p.created_at.isoformat(),
        "updated_at": p.updated_at.isoformat(),
    }


def get_or_404(db: Session, page_id: int) -> Page:
    page = db.get(Page, page_id)
    if not page:
        raise fail("errors.not_found", status_code=404)
    return page


def by_slug(db: Session, slug: str) -> Page | None:
    return db.exec(select(Page).where(Page.slug == slug)).first()


def _slug_free(db: Session, slug: str, except_id: int | None = None) -> None:
    other = by_slug(db, slug)
    if other and other.id != except_id:
        raise fail("errors.slug_taken", status_code=409)


def create(db: Session, data: PageCreate) -> Page:
    _slug_free(db, data.slug)
    page = Page(
        slug=data.slug,
        name=data.name,
        langs=data.langs,
        default_lang=data.langs[0],
        settings=starter_settings(data.template),
        content=starter_content(data.template, data.langs),
    )
    db.add(page)
    db.commit()
    db.refresh(page)
    return page


def update(db: Session, page: Page, data: PageUpdate) -> Page:
    _slug_free(db, data.slug, page.id)
    if data.default_lang not in data.langs:
        raise fail("errors.validation", status_code=422)
    content = dict(page.content or {})  # keep content of languages switched off, in case they come back
    for lang in data.langs:
        content[lang] = data.content.get(lang, LangContent()).model_dump(mode="json")
    page.name, page.slug, page.published = data.name, data.slug, data.published
    page.langs, page.default_lang = data.langs, data.default_lang
    # video and PDF now live in each language's content; drop the old shared values
    page.settings = data.settings.model_dump(mode="json") | {"video_url": "", "gift_file": ""}
    page.content = content
    page.updated_at = now()
    db.add(page)
    db.commit()
    db.refresh(page)
    return page


def duplicate(db: Session, page: Page) -> Page:
    base, n = f"{page.slug}-copy", 1
    slug = base
    while by_slug(db, slug):
        n += 1
        slug = f"{base}-{n}"
    copy = Page(
        slug=slug,
        name=f"{page.name} (2)",
        published=False,
        default_lang=page.default_lang,
        langs=list(page.langs),
        settings=dict(page.settings or {}),
        content=dict(page.content or {}),
    )
    db.add(copy)
    db.commit()
    db.refresh(copy)
    return copy


def delete(db: Session, page: Page) -> None:
    for model in (Event, Lead):
        for row in db.exec(select(model).where(model.page_id == page.id)):
            db.delete(row)
    db.delete(page)
    db.commit()


def totals(db: Session) -> dict[int, dict]:
    """{page_id: {view, whatsapp, pay, lead}} for all pages."""
    out: dict[int, dict] = defaultdict(lambda: {"view": 0, "whatsapp": 0, "pay": 0, "download": 0, "lead": 0})
    for pid, kind, n in db.exec(select(Event.page_id, Event.kind, func.count()).group_by(Event.page_id, Event.kind)):
        out[pid][kind] = n
    for pid, n in db.exec(select(Lead.page_id, func.count()).group_by(Lead.page_id)):
        out[pid]["lead"] = n
    return out


def daily(db: Session, page_id: int, days: int) -> list[dict]:
    start = date.today() - timedelta(days=days - 1)
    series = {(start + timedelta(d)).isoformat(): {"view": 0, "whatsapp": 0, "pay": 0, "download": 0, "lead": 0} for d in range(days)}
    rows = db.exec(
        select(Event.day, Event.kind, func.count())
        .where(Event.page_id == page_id, Event.day >= start.isoformat())
        .group_by(Event.day, Event.kind)
    )
    for day, kind, n in rows:
        if day in series:
            series[day][kind] = n
    return [{"day": d, **v} for d, v in series.items()]


def track(db: Session, page: Page, kind: str, lang: str) -> None:
    db.add(Event(page_id=page.id, kind=kind, lang=lang, day=date.today().isoformat()))
    db.commit()
