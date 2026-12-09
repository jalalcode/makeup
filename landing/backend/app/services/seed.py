from sqlmodel import Session, select

from app.models import Page
from app.schemas import LANGS, PageCreate
from app.services import pages


def seed_demo(db: Session) -> None:
    """Create one example page on an empty database."""
    if db.exec(select(Page)).first():
        return
    page = pages.create(db, PageCreate(name="الصفحة الرئيسية للدورة", slug="sayidat-al-jamal", langs=list(LANGS)))
    page.published = True
    db.add(page)
    db.commit()
