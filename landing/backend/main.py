from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlmodel import Session

from app.api import admin, public
from app.core.config import settings
from app.core.db import engine, init_db
from app.core.responses import fail, install_handlers, ok
from app.services.seed import seed_demo


@asynccontextmanager
async def lifespan(_: FastAPI):
    if settings.production and (
        settings.admin_password in ("", "change-me") or settings.secret_key == "dev-secret-change-me"
    ):
        raise RuntimeError("Set ADMIN_PASSWORD and SECRET_KEY before running in production.")
    init_db()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    if settings.seed_demo:
        with Session(engine) as db:
            seed_demo(db)
    yield


app = FastAPI(title="Landing pages", lifespan=lifespan)
install_handlers(app)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_list,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return ok({"status": "up"})


app.include_router(public.router)
app.include_router(admin.router)

settings.upload_dir.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.upload_dir), name="uploads")
if settings.gifts_dir.is_dir():
    app.mount("/gifts", StaticFiles(directory=settings.gifts_dir), name="gifts")

# Production: serve the built React app (frontend/dist) from the same server.
dist = settings.frontend_dist
if (dist / "index.html").exists():
    app.mount("/assets", StaticFiles(directory=dist / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        if path.startswith("api/"):
            raise fail("errors.not_found", status_code=404)
        f = (dist / path).resolve()
        if path and f.is_file() and f.is_relative_to(dist.resolve()):
            return FileResponse(f)
        return FileResponse(dist / "index.html")
