import uuid

from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import Response
from starlette.types import ASGIApp, Message, Receive, Scope, Send

from app.core.config import settings


class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    """Attach hardened HTTP security headers and request correlation IDs."""

    async def dispatch(self, request: Request, call_next) -> Response:
        request_id = request.headers.get("X-Request-ID") or str(uuid.uuid4())
        response = await call_next(request)

        response.headers["X-Request-ID"] = request_id
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = (
            "camera=(), microphone=(), geolocation=(), payment=()"
        )
        response.headers["Cross-Origin-Resource-Policy"] = "same-site"

        if settings.is_production:
            response.headers["Strict-Transport-Security"] = (
                "max-age=63072000; includeSubDomains; preload"
            )

        path = request.url.path
        if path.startswith(f"{settings.API_V1_STR}/auth") or path.startswith(
            f"{settings.API_V1_STR}/admin"
        ):
            response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
            response.headers["Pragma"] = "no-cache"

        return response


class RequestSizeLimitMiddleware:
    """Pure ASGI middleware rejecting oversized Content-Length and chunked bodies early."""

    BODY_METHODS = frozenset({"POST", "PUT", "PATCH", "DELETE"})

    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        max_bytes = settings.MAX_REQUEST_BODY_BYTES
        content_length_raw: bytes | None = None
        for key, value in scope.get("headers", ()):
            if key.lower() == b"content-length":
                content_length_raw = value
                break

        if content_length_raw is not None:
            try:
                content_length = int(content_length_raw.decode("ascii"))
            except (UnicodeDecodeError, ValueError):
                response = JSONResponse(
                    status_code=400,
                    content={"ok": False, "detail": "Header Content-Length không hợp lệ."},
                )
                await response(scope, receive, send)
                return

            if content_length < 0:
                response = JSONResponse(
                    status_code=400,
                    content={"ok": False, "detail": "Header Content-Length không hợp lệ."},
                )
                await response(scope, receive, send)
                return

            if content_length > max_bytes:
                response = JSONResponse(
                    status_code=413,
                    content={
                        "ok": False,
                        "detail": "Dung lượng dữ liệu vượt quá giới hạn cho phép.",
                    },
                )
                await response(scope, receive, send)
                return

            await self.app(scope, receive, send)
            return

        if scope.get("method", "").upper() not in self.BODY_METHODS:
            await self.app(scope, receive, send)
            return

        # Enforce hard byte limit for Transfer-Encoding: chunked / unknown-length bodies
        chunks: list[bytes] = []
        total_bytes = 0
        while True:
            message = await receive()
            if message["type"] == "http.disconnect":
                return
            if message["type"] != "http.request":
                continue
            chunk = message.get("body", b"")
            total_bytes += len(chunk)
            if total_bytes > max_bytes:
                response = JSONResponse(
                    status_code=413,
                    content={
                        "ok": False,
                        "detail": "Dung lượng dữ liệu vượt quá giới hạn cho phép.",
                    },
                )
                await response(scope, receive, send)
                return
            if chunk:
                chunks.append(chunk)
            if not message.get("more_body", False):
                break

        body = b"".join(chunks)
        body_sent = False

        async def replay_receive() -> Message:
            nonlocal body_sent
            if not body_sent:
                body_sent = True
                return {"type": "http.request", "body": body, "more_body": False}
            return await receive()

        await self.app(scope, replay_receive, send)
