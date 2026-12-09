"""Request/response schemas. Page content is validated here so the public page
always receives every field (missing ones are filled with defaults)."""
import re
from datetime import datetime

from pydantic import BaseModel, Field, field_validator

LANGS = ("ar", "fr", "en")
SECTION_KEYS = ("hero", "video", "learn", "units", "countdown", "pricing", "testimonials", "faq", "form")
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
LEAD_STATUSES = ("new", "contacted", "paid", "cancelled")
FORM_MODES = ("signup", "gift")  # signup: name + phone; gift: name + email, then a file download
TEMPLATES = ("course", "gift", "blank")


# ---------- page content (one per language) ----------
class Hero(BaseModel):
    badge: str = ""
    headline: str = ""
    subheadline: str = ""
    cta_label: str = ""


class TitledList(BaseModel):
    title: str = ""
    items: list[str] = []


class Unit(BaseModel):
    title: str = ""
    text: str = ""


class Units(BaseModel):
    title: str = ""
    items: list[Unit] = []


class Pricing(BaseModel):
    title: str = ""
    price: str = ""
    old_price: str = ""
    currency: str = ""
    features: list[str] = []
    note: str = ""
    cta_label: str = ""


class Testimonial(BaseModel):
    name: str = ""
    city: str = ""
    text: str = ""


class Testimonials(BaseModel):
    title: str = ""
    items: list[Testimonial] = []


class Faq(BaseModel):
    q: str = ""
    a: str = ""


class Faqs(BaseModel):
    title: str = ""
    items: list[Faq] = []


class Simple(BaseModel):
    title: str = ""
    text: str = ""


def _http(v: str) -> str:
    if v and not v.startswith(("https://", "http://")):
        raise ValueError("must be a http(s) link")
    return v


def _local_or_http(v: str) -> str:
    if v and not v.startswith(("/uploads/", "/gifts/", "https://", "http://")):
        raise ValueError("must be an uploaded file or a http(s) link")
    return v


class Video(BaseModel):
    title: str = ""
    text: str = ""
    url: str = ""  # YouTube link or direct .mp4, per language

    _url = field_validator("url")(_http)


class Seo(BaseModel):
    title: str = ""
    description: str = ""


class LangContent(BaseModel):
    hero: Hero = Hero()
    video: Video = Video()
    learn: TitledList = TitledList()
    units: Units = Units()
    countdown: Simple = Simple()
    pricing: Pricing = Pricing()
    testimonials: Testimonials = Testimonials()
    faq: Faqs = Faqs()
    form: Simple = Simple()  # title + text (success message lives in translations)
    whatsapp_message: str = ""
    gift_file: str = ""  # PDF given after the gift form, per language (never sent to visitors before the form)
    seo: Seo = Seo()

    _gift = field_validator("gift_file")(_local_or_http)


# ---------- page settings (language-independent) ----------
class Section(BaseModel):
    key: str
    enabled: bool = True

    @field_validator("key")
    @classmethod
    def known(cls, v: str) -> str:
        if v not in SECTION_KEYS:
            raise ValueError("unknown section")
        return v


def default_sections() -> list[Section]:
    return [Section(key=k) for k in SECTION_KEYS]


class PageSettings(BaseModel):
    primary_color: str = "#b8336a"
    hero_image: str = ""
    video_url: str = ""  # legacy: one video for all languages; now per language in content.video.url
    countdown_end: datetime | None = None
    form_enabled: bool = True
    form_mode: str = "signup"
    gift_file: str = ""  # legacy: one file for all languages; now per language in content.gift_file
    whatsapp_number: str = ""  # international format, digits only, e.g. 2126XXXXXXXX
    payment_url: str = ""
    sections: list[Section] = Field(default_factory=default_sections)

    @field_validator("primary_color")
    @classmethod
    def color(cls, v: str) -> str:
        if not re.fullmatch(r"#[0-9a-fA-F]{6}", v):
            raise ValueError("bad color")
        return v

    @field_validator("whatsapp_number")
    @classmethod
    def digits(cls, v: str) -> str:
        return re.sub(r"\D", "", v)

    _http = field_validator("payment_url", "video_url")(_http)

    @field_validator("form_mode")
    @classmethod
    def mode_ok(cls, v: str) -> str:
        if v not in FORM_MODES:
            raise ValueError("bad form mode")
        return v

    _local = field_validator("gift_file", "hero_image")(_local_or_http)

    @field_validator("sections")
    @classmethod
    def complete(cls, v: list[Section]) -> list[Section]:
        seen, out = set(), []
        for s in v:
            if s.key not in seen:
                seen.add(s.key)
                out.append(s)
        out += [Section(key=k, enabled=False) for k in SECTION_KEYS if k not in seen]
        return out


# ---------- requests ----------
def _check_slug(v: str) -> str:
    v = v.strip().lower()
    if not SLUG_RE.fullmatch(v) or len(v) > 60 or v in {"admin", "api", "uploads", "assets", "gifts"}:
        raise ValueError("bad slug")
    return v


def _check_langs(v: list[str]) -> list[str]:
    v = [x for x in dict.fromkeys(v) if x in LANGS]
    if not v:
        raise ValueError("at least one language")
    return v


class LoginIn(BaseModel):
    password: str


class PageCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    slug: str
    template: str = "course"  # course | gift | blank
    langs: list[str] = list(LANGS)

    @field_validator("template")
    @classmethod
    def template_ok(cls, v: str) -> str:
        if v not in TEMPLATES:
            raise ValueError("bad template")
        return v

    _slug = field_validator("slug")(_check_slug)
    _langs = field_validator("langs")(_check_langs)


class PageUpdate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    slug: str
    published: bool
    default_lang: str
    langs: list[str]
    settings: PageSettings
    content: dict[str, LangContent]

    _slug = field_validator("slug")(_check_slug)
    _langs = field_validator("langs")(_check_langs)


class EventIn(BaseModel):
    kind: str
    lang: str = "ar"

    @field_validator("kind")
    @classmethod
    def kind_ok(cls, v: str) -> str:
        if v not in ("view", "whatsapp", "pay", "download"):
            raise ValueError("bad kind")
        return v


class LeadIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(default="", max_length=30)  # required in signup mode (checked in services.leads)
    email: str = Field(default="", max_length=120)
    city: str = Field(default="", max_length=80)
    lang: str = "ar"
    website: str = ""  # honeypot: humans leave it empty

    @field_validator("phone")
    @classmethod
    def phone_ok(cls, v: str) -> str:
        if v.strip() and not re.fullmatch(r"\+?[0-9 ()\-]{6,30}", v.strip()):
            raise ValueError("bad phone")
        return v.strip()

    @field_validator("email")
    @classmethod
    def email_ok(cls, v: str) -> str:
        v = v.strip()
        if v and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", v):
            raise ValueError("bad email")
        return v


class LeadPatch(BaseModel):
    status: str

    @field_validator("status")
    @classmethod
    def status_ok(cls, v: str) -> str:
        if v not in LEAD_STATUSES:
            raise ValueError("bad status")
        return v
