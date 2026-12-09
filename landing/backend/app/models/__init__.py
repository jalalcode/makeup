from datetime import UTC, datetime

from sqlalchemy import JSON, Column
from sqlmodel import Field, SQLModel


def now() -> datetime:
    return datetime.now(UTC)


class Page(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    slug: str = Field(index=True, unique=True)
    name: str  # internal name shown in admin
    published: bool = False
    default_lang: str = "ar"
    langs: list[str] = Field(default_factory=lambda: ["ar"], sa_column=Column(JSON))
    settings: dict = Field(default_factory=dict, sa_column=Column(JSON))  # see schemas.PageSettings
    content: dict = Field(default_factory=dict, sa_column=Column(JSON))  # {lang: LangContent}
    created_at: datetime = Field(default_factory=now)
    updated_at: datetime = Field(default_factory=now)


class Lead(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    page_id: int = Field(foreign_key="page.id", index=True)
    name: str
    phone: str
    email: str = ""
    city: str = ""
    lang: str = "ar"
    status: str = "new"  # new | contacted | paid | cancelled
    created_at: datetime = Field(default_factory=now, index=True)


class Event(SQLModel, table=True):
    """One row per tracked action: view | whatsapp | pay | download | lead."""

    id: int | None = Field(default=None, primary_key=True)
    page_id: int = Field(foreign_key="page.id", index=True)
    kind: str = Field(index=True)
    lang: str = "ar"
    day: str = Field(index=True)  # YYYY-MM-DD, for cheap daily grouping
    created_at: datetime = Field(default_factory=now)
