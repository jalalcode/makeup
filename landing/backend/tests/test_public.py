def test_default_and_seed(client):
    slug = client.get("/api/public/default").json()["data"]["slug"]
    assert slug == "sayidat-al-jamal"
    page = client.get(f"/api/public/pages/{slug}").json()["data"]
    assert set(page["langs"]) == {"ar", "fr", "en"}


def test_events_leads_and_stats(client, auth):
    slug = "sayidat-al-jamal"
    assert client.post(f"/api/public/pages/{slug}/events", json={"kind": "view", "lang": "fr"}).status_code == 200
    assert client.post(f"/api/public/pages/{slug}/events", json={"kind": "hack"}).status_code == 422

    r = client.post(f"/api/public/pages/{slug}/leads", json={"name": "سلمى", "phone": "+212 600 11 22 33", "city": "فاس", "lang": "ar"})
    assert r.status_code == 200 and r.json()["message"] == "lead.saved"
    # honeypot: accepted silently, not stored
    client.post(f"/api/public/pages/{slug}/leads", json={"name": "bot", "phone": "123456789", "website": "x"})
    assert client.post(f"/api/public/pages/{slug}/leads", json={"name": "a", "phone": "abc"}).status_code == 422
    # formula injection is neutralised in CSV
    client.post(f"/api/public/pages/{slug}/leads", json={"name": "=HYPERLINK(1)", "phone": "0600000000"})

    leads = client.get("/api/admin/leads", headers=auth).json()["data"]
    names = [x["name"] for x in leads]
    assert "سلمى" in names and "bot" not in names

    csv = client.get("/api/admin/leads.csv", headers=auth).text
    assert "سلمى" in csv and "'=HYPERLINK(1)" in csv

    lid = leads[0]["id"]
    assert client.patch(f"/api/admin/leads/{lid}", json={"status": "paid"}, headers=auth).json()["data"]["status"] == "paid"
    assert client.patch(f"/api/admin/leads/{lid}", json={"status": "weird"}, headers=auth).status_code == 422

    pid = client.get(f"/api/public/pages/{slug}").json()["data"]["id"]
    stats = client.get(f"/api/admin/pages/{pid}/stats?days=7", headers=auth).json()["data"]
    assert stats["totals"]["view"] >= 1 and stats["totals"]["lead"] >= 2
    assert len(stats["daily"]) == 7 and stats["daily"][-1]["view"] >= 1
