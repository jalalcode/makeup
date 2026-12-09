from sqlmodel import Session, select

from app.models import Page
from app.schemas import LANGS, PageCreate
from app.services import pages


def seed_demo(db: Session) -> None:
    """Create one example page on an empty database."""
    if db.exec(select(Page)).first():
        return
    demo = [
        PageCreate(name="الصفحة الرئيسية للدورة", slug="sayidat-al-jamal", langs=list(LANGS)),
        PageCreate(name="الدليل المجاني مقابل البريد", slug="dalil-majani", template="gift", langs=["ar"]),
    ]
    for data in demo:
        page = pages.create(db, data)
        page.published = True
        db.add(page)
    db.commit()
