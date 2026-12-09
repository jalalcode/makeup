def test_seeded_gift_page_hides_file_until_email(client, auth):
    page = client.get("/api/public/pages/dalil-majani").json()["data"]
    assert page["settings"]["form_mode"] == "gift"
    assert "gift_file" not in page["settings"]  # not exposed before the form

    # email is required in gift mode, phone is not
    r = client.post("/api/public/pages/dalil-majani/leads", json={"name": "هند", "lang": "ar"})
    assert r.status_code == 422 and r.json()["error"] == "errors.email_required"
    r = client.post("/api/public/pages/dalil-majani/leads", json={"name": "هند", "email": "bad", "lang": "ar"})
    assert r.status_code == 422

    r = client.post("/api/public/pages/dalil-majani/leads", json={"name": "هند", "email": "hind@example.com", "lang": "ar"})
    assert r.status_code == 200
    url = r.json()["data"]["download_url"]
    assert url == "/gifts/dalil-malamihi.pdf"
    pdf = client.get(url)
    assert pdf.status_code == 200 and pdf.content.startswith(b"%PDF")

    assert client.post("/api/public/pages/dalil-majani/events", json={"kind": "download", "lang": "ar"}).status_code == 200
    leads = client.get("/api/admin/leads", headers=auth).json()["data"]
    assert any(x["email"] == "hind@example.com" and x["page_slug"] == "dalil-majani" for x in leads)


def test_signup_mode_still_needs_phone(client):
    r = client.post("/api/public/pages/sayidat-al-jamal/leads", json={"name": "سارة", "email": "s@example.com"})
    assert r.status_code == 422 and r.json()["error"] == "errors.phone_required"
    r = client.post("/api/public/pages/sayidat-al-jamal/leads", json={"name": "سارة", "phone": "+212600000001"})
    assert r.json()["data"]["download_url"] is None


def test_gift_template_and_pdf_upload(client, auth):
    page = client.post("/api/admin/pages", json={"name": "Guide", "slug": "guide-fr", "template": "gift", "langs": ["ar", "fr"]}, headers=auth).json()["data"]
    assert page["content"]["fr"]["gift_file"] == page["content"]["ar"]["gift_file"] == "/gifts/dalil-malamihi.pdf"
    assert [s["key"] for s in page["settings"]["sections"] if s["enabled"]] == ["hero", "learn", "form", "faq"]
    assert page["content"]["fr"]["hero"]["headline"].startswith("Découvrez")

    r = client.post("/api/admin/uploads", files={"file": ("g.pdf", b"%PDF-1.7 test", "application/pdf")}, headers=auth)
    assert r.status_code == 201
    fr_pdf = r.json()["data"]["url"]
    page["content"]["fr"]["gift_file"] = fr_pdf
    page["content"]["fr"]["video"]["url"] = "https://youtu.be/abcdefghijk"
    page["published"] = True
    assert client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth).status_code == 200

    # each language gets its own file and video; files stay hidden until the form is sent
    pub = client.get("/api/public/pages/guide-fr").json()["data"]
    assert "gift_file" not in pub["content"]["fr"] and pub["content"]["fr"]["video"]["url"].endswith("abcdefghijk")
    assert pub["content"]["ar"]["video"]["url"] == ""
    fr = client.post("/api/public/pages/guide-fr/leads", json={"name": "Lina", "email": "l@example.com", "lang": "fr"}).json()["data"]
    ar = client.post("/api/public/pages/guide-fr/leads", json={"name": "لينا", "email": "l2@example.com", "lang": "ar"}).json()["data"]
    assert fr["download_url"] == fr_pdf and ar["download_url"] == "/gifts/dalil-malamihi.pdf"

    # a language without its own file falls back to the default language's file
    page["content"]["fr"]["gift_file"] = ""
    client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth)
    fr = client.post("/api/public/pages/guide-fr/leads", json={"name": "Lina", "email": "l3@example.com", "lang": "fr"}).json()["data"]
    assert fr["download_url"] == "/gifts/dalil-malamihi.pdf"
    # a fake PDF and a bad file path are refused
    assert client.post("/api/admin/uploads", files={"file": ("x.pdf", b"<html>", "application/pdf")}, headers=auth).status_code == 415
    page["content"]["fr"]["gift_file"] = "javascript:alert(1)"
    assert client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth).status_code == 422
    page["content"]["fr"]["gift_file"] = ""
    page["content"]["ar"]["video"]["url"] = "javascript:alert(1)"
    assert client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth).status_code == 422
    assert client.post("/api/admin/pages", json={"name": "x", "slug": "gifts"}, headers=auth).status_code == 422


def test_old_pages_keep_shared_video_and_pdf(client, auth):
    """Pages saved before per-language fields: the shared values show up in every language."""
    from sqlmodel import Session
    from app.core.db import engine
    from app.models import Page

    with Session(engine) as db:
        old = Page(slug="old-page", name="old", published=True, langs=["ar", "en"], default_lang="ar",
                   settings={"video_url": "https://youtu.be/zzzzzzzzzzz", "gift_file": "/gifts/dalil-malamihi.pdf", "form_mode": "gift"},
                   content={"ar": {}, "en": {}})
        db.add(old)
        db.commit()
        db.refresh(old)
        pid = old.id

    page = client.get(f"/api/admin/pages/{pid}", headers=auth).json()["data"]
    assert page["content"]["en"]["video"]["url"] == "https://youtu.be/zzzzzzzzzzz"
    assert page["content"]["en"]["gift_file"] == "/gifts/dalil-malamihi.pdf"
    # after a save, clearing one language's video sticks (no refill from the old shared value)
    page["content"]["en"]["video"]["url"] = ""
    saved = client.put(f"/api/admin/pages/{pid}", json=page, headers=auth).json()["data"]
    assert saved["content"]["en"]["video"]["url"] == "" and saved["content"]["ar"]["video"]["url"].endswith("zzzzzzzzzzz")
    assert saved["settings"]["video_url"] == "" and saved["settings"]["gift_file"] == ""
