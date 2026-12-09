def test_login(client):
    r = client.post("/api/admin/login", json={"password": "wrong"})
    assert r.status_code == 401 and r.json()["error"] == "errors.bad_password"
    assert client.get("/api/admin/pages").status_code == 401


def test_page_lifecycle(client, auth):
    r = client.post("/api/admin/pages", json={"name": "Ramadan", "slug": "ramadan-offer", "langs": ["ar", "fr"]}, headers=auth)
    assert r.status_code == 201, r.text
    page = r.json()["data"]
    assert page["content"]["fr"]["hero"]["headline"].startswith("Dame de beauté")
    assert [s["key"] for s in page["settings"]["sections"]][0] == "hero"

    # duplicate slug is refused
    r = client.post("/api/admin/pages", json={"name": "x", "slug": "ramadan-offer"}, headers=auth)
    assert r.status_code == 409 and r.json()["error"] == "errors.slug_taken"
    # reserved / malformed slug
    assert client.post("/api/admin/pages", json={"name": "x", "slug": "admin"}, headers=auth).status_code == 422
    assert client.post("/api/admin/pages", json={"name": "x", "slug": "Bad Slug"}, headers=auth).status_code == 422

    # unpublished page is hidden from visitors, visible to admin preview
    assert client.get("/api/public/pages/ramadan-offer").status_code == 404
    assert client.get("/api/public/pages/ramadan-offer", headers=auth).status_code == 200

    page["published"] = True
    page["content"]["ar"]["hero"]["headline"] = "عرض رمضان"
    page["settings"]["whatsapp_number"] = "+212 600-000000"
    page["settings"]["sections"] = [{"key": "hero", "enabled": True}, {"key": "form", "enabled": True}]
    r = client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth)
    assert r.status_code == 200, r.text
    saved = r.json()["data"]
    assert saved["settings"]["whatsapp_number"] == "212600000000"
    assert len(saved["settings"]["sections"]) == 9  # missing sections appended, disabled

    pub = client.get("/api/public/pages/ramadan-offer").json()["data"]
    assert pub["content"]["ar"]["hero"]["headline"] == "عرض رمضان"

    dup = client.post(f"/api/admin/pages/{page['id']}/duplicate", headers=auth).json()["data"]
    assert dup["slug"] == "ramadan-offer-copy" and dup["published"] is False

    rows = client.get("/api/admin/pages", headers=auth).json()["data"]
    assert {"sayidat-al-jamal", "ramadan-offer", "ramadan-offer-copy"} <= {p["slug"] for p in rows}

    assert client.delete(f"/api/admin/pages/{dup['id']}", headers=auth).status_code == 200
    assert client.get(f"/api/admin/pages/{dup['id']}", headers=auth).status_code == 404


def test_bad_settings_rejected(client, auth):
    page = client.post("/api/admin/pages", json={"name": "c", "slug": "color-test"}, headers=auth).json()["data"]
    page["settings"]["payment_url"] = "javascript:alert(1)"
    r = client.put(f"/api/admin/pages/{page['id']}", json=page, headers=auth)
    assert r.status_code == 422 and "settings.payment_url" in r.json()["data"]["fields"]


def test_upload(client, auth):
    r = client.post("/api/admin/uploads", files={"file": ("a.png", b"\x89PNG....", "image/png")}, headers=auth)
    assert r.status_code == 201
    url = r.json()["data"]["url"]
    assert client.get(url).content == b"\x89PNG...."
    r = client.post("/api/admin/uploads", files={"file": ("a.html", b"<script>", "text/html")}, headers=auth)
    assert r.status_code == 415
