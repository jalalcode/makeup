from typing import Any, Generic, TypeVar

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from starlette.exceptions import HTTPException as StarletteHTTPException

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    success: bool
    data: T | None = None
    error: str | None = None
    message: str | None = None


def ok(data: Any = None, message: str | None = None) -> dict:
    return {"success": True, "data": data, "error": None, "message": message}


def fail(error: str, message: str | None = None, status_code: int = 400) -> HTTPException:
    """Return an exception to `raise`; `error` is an i18n key (e.g. "errors.not_found")."""
    return HTTPException(status_code=status_code, detail={"error": error, "message": message})


def install_handlers(app: FastAPI) -> None:
    @app.exception_handler(StarletteHTTPException)
    async def http_exc(_: Request, exc: StarletteHTTPException):
        detail = exc.detail
        if isinstance(detail, dict):
            error, message = detail.get("error"), detail.get("message")
        else:
            error = {401: "errors.unauthorized", 404: "errors.not_found"}.get(exc.status_code, "errors.generic")
            message = str(detail) if detail else None
        return JSONResponse(
            status_code=exc.status_code,
            content={"success": False, "data": None, "error": error, "message": message},
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exc(_: Request, exc: RequestValidationError):
        fields = [".".join(str(p) for p in e["loc"][1:]) for e in exc.errors()]
        return JSONResponse(
            status_code=422,
            content={"success": False, "data": {"fields": fields}, "error": "errors.validation", "message": None},
        )
