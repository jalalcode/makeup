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
    page = client.post("/api/admin/pages", json={"name": "Guide", "slug": "guide-fr", "template": "gift", "langs": ["fr"]}, headers=auth).json()["data"]
    assert page["settings"]["gift_file"] == "/gifts/dalil-malamihi.pdf"
    assert [s["key"] for s in page["settings"]["sections"] if s["enabled"]] == ["hero", "learn", "form", "faq"]
    assert page["content"]["fr"]["hero"]["headline"].startswith("Découvrez")

    r = client.post("/api/admin/uploads", files={"file": ("g.pdf", b"%PDF-1.7 test", "application/pdf")}, headers=auth)
    assert r.status_code == 201
    page["settings"]["gift_file"] = r.json()["data"]["url"]
    assert client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth).status_code == 200
    # a fake PDF and a bad file path are refused
    assert client.post("/api/admin/uploads", files={"file": ("x.pdf", b"<html>", "application/pdf")}, headers=auth).status_code == 415
    page["settings"]["gift_file"] = "javascript:alert(1)"
    assert client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth).status_code == 422
    assert client.post("/api/admin/pages", json={"name": "x", "slug": "gifts"}, headers=auth).status_code == 422
