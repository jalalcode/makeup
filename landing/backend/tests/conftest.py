import os
import tempfile

_tmp = tempfile.mkdtemp()
os.environ.update(
    DATABASE_URL=f"sqlite:///{_tmp}/test.db",
    UPLOAD_DIR=f"{_tmp}/uploads",
    ADMIN_PASSWORD="secret",
    SECRET_KEY="test-key",
    FRONTEND_DIST=f"{_tmp}/nodist",
)

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from main import app  # noqa: E402


@pytest.fixture(scope="session")
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="session")
def auth(client):
    token = client.post("/api/admin/login", json={"password": "secret"}).json()["data"]["token"]
    return {"Authorization": f"Bearer {token}"}
