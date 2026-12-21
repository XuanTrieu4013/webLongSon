import os
import sys
import unittest
import uuid
from pathlib import Path

from pydantic import ValidationError

# Ensure backend/ is on sys.path regardless of working directory
BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

os.environ.setdefault("ENVIRONMENT", "development")
os.environ.setdefault(
    "SECRET_KEY", "test-secret-key-at-least-32-characters-long-longson"
)
os.environ.setdefault(
    "DATABASE_URL",
    "postgresql+psycopg://postgres:postgres@localhost:5432/longson_test",
)

from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy import delete  # noqa: E402

from app.core.config import Settings  # noqa: E402
from app.core.database import SessionLocal, engine  # noqa: E402
from app.core.security import (  # noqa: E402
    SlidingWindowRateLimiter,
    hash_password,
    rate_limiter,
)
from app.main import app  # noqa: E402
from app.models import Contact, User  # noqa: E402


class LongSonApiTests(unittest.TestCase):
    client_cm: TestClient
    client: TestClient
    admin_email: str
    admin_password: str
    editor_email: str
    editor_password: str
    created_contact_emails: list[str]

    @classmethod
    def setUpClass(cls) -> None:
        suffix = uuid.uuid4().hex[:8]
        cls.admin_email = f"admin-{suffix}@longson.vn"
        cls.admin_password = "LongSonAdmin@2026!"
        cls.editor_email = f"editor-{suffix}@longson.vn"
        cls.editor_password = "LongSonEditor@2026!"
        cls.created_contact_emails = []

        with SessionLocal() as db:
            db.add_all(
                [
                    User(
                        email=cls.admin_email,
                        full_name="Test Admin",
                        password_hash=hash_password(cls.admin_password),
                        role="admin",
                        is_active=True,
                    ),
                    User(
                        email=cls.editor_email,
                        full_name="Test Editor",
                        password_hash=hash_password(cls.editor_password),
                        role="editor",
                        is_active=True,
                    ),
                ]
            )
            db.commit()

        cls.client_cm = TestClient(app, base_url="http://localhost")
        cls.client = cls.client_cm.__enter__()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.client_cm.__exit__(None, None, None)
        with SessionLocal() as db:
            db.execute(
                delete(User).where(
                    User.email.in_([cls.admin_email, cls.editor_email])
                )
            )
            if cls.created_contact_emails:
                db.execute(
                    delete(Contact).where(
                        Contact.email.in_(cls.created_contact_emails)
                    )
                )
            db.commit()
        engine.dispose()

    def setUp(self) -> None:
        rate_limiter.reset()
        self.client.cookies.clear()

    def test_health_and_security_headers(self) -> None:
        res = self.client.get("/health")
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertEqual(body["status"], "ok")
        self.assertEqual(res.headers.get("X-Content-Type-Options"), "nosniff")
        self.assertEqual(res.headers.get("X-Frame-Options"), "DENY")
        self.assertEqual(
            res.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin"
        )
        self.assertTrue(res.headers.get("X-Request-ID"))

    def test_admin_and_me_require_auth(self) -> None:
        self.assertEqual(self.client.get("/api/v1/auth/me").status_code, 401)
        self.assertEqual(
            self.client.get("/api/v1/admin/dashboard").status_code, 401
        )
        self.assertEqual(
            self.client.get("/api/v1/admin/contacts").status_code, 401
        )

    def test_forged_jwt_rejected(self) -> None:
        forged = (
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
            "eyJzdWIiOiJmYWtlIiwicm9sZSI6ImFkbWluIiwidHlwZSI6ImFjY2VzcyIsImV4cCI6OTk5OTk5OTk5OX0."
            "invalidsignature"
        )
        res = self.client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {forged}"},
        )
        self.assertEqual(res.status_code, 401)

    def test_contact_validation_honeypot_and_admin_workflow(self) -> None:
        # Invalid email should be rejected with 422
        invalid = self.client.post(
            "/api/v1/contacts",
            json={
                "fullName": "Test User",
                "company": "Long Son Corp",
                "email": "not-an-email",
                "phone": "0966276868",
                "services": ["ai"],
                "message": "Yêu cầu tư vấn giải pháp AI doanh nghiệp.",
            },
        )
        self.assertEqual(invalid.status_code, 422)

        # Honeypot filled should silently return 201 without persisting
        bot_email = f"bot-{uuid.uuid4().hex[:8]}@spam.example"
        honeypot = self.client.post(
            "/api/v1/contacts",
            json={
                "fullName": "Spam Bot",
                "company": "Bot LLC",
                "email": bot_email,
                "phone": "0966276868",
                "services": ["ai"],
                "message": "Automated spam message payload.",
                "website": "https://spam.example",
            },
        )
        self.assertEqual(honeypot.status_code, 201)

        # Valid contact submission should persist
        lead_email = f"lead-{uuid.uuid4().hex[:8]}@enterprise.vn"
        self.created_contact_emails.append(lead_email)
        created = self.client.post(
            "/api/v1/contacts",
            json={
                "fullName": "Nguyễn Văn An",
                "company": "Công ty ABC",
                "email": lead_email,
                "phone": "0966276868",
                "services": ["ai-software", "its"],
                "message": "Chúng tôi cần tư vấn triển khai hạ tầng camera AI và ITS.",
            },
        )
        self.assertEqual(created.status_code, 201)
        self.assertTrue(created.json()["ok"])
        self.assertTrue(created.json()["referenceId"].startswith("LS-"))

        # Wrong password rejected
        bad_login = self.client.post(
            "/api/v1/auth/login",
            json={"email": self.admin_email, "password": "WrongPassword!"},
        )
        self.assertEqual(bad_login.status_code, 401)

        # Editor login succeeds but cannot access admin-only endpoints (403)
        editor_login = self.client.post(
            "/api/v1/auth/login",
            json={"email": self.editor_email, "password": self.editor_password},
        )
        self.assertEqual(editor_login.status_code, 200)
        self.assertIn("no-store", editor_login.headers.get("Cache-Control", ""))
        self.assertEqual(self.client.get("/api/v1/auth/me").status_code, 200)
        self.assertEqual(
            self.client.get("/api/v1/admin/dashboard").status_code, 403
        )
        self.assertEqual(
            self.client.get("/api/v1/admin/contacts").status_code, 403
        )
        self.assertEqual(self.client.post("/api/v1/auth/logout").status_code, 200)

        # Admin login & dashboard/contacts management
        admin_login = self.client.post(
            "/api/v1/auth/login",
            json={"email": self.admin_email, "password": self.admin_password},
        )
        self.assertEqual(admin_login.status_code, 200)
        self.assertEqual(admin_login.json()["user"]["role"], "admin")

        dash = self.client.get("/api/v1/admin/dashboard")
        self.assertEqual(dash.status_code, 200)
        self.assertIn("contacts", dash.json()["stats"])

        listing = self.client.get("/api/v1/admin/contacts?limit=50")
        self.assertEqual(listing.status_code, 200)
        items = listing.json()["items"]
        self.assertFalse(any(item["email"] == bot_email for item in items))
        matched = next((item for item in items if item["email"] == lead_email), None)
        self.assertIsNotNone(matched)
        assert matched is not None

        patch_res = self.client.patch(
            f"/api/v1/admin/contacts/{matched['id']}/status",
            json={"status": "in_progress"},
        )
        self.assertEqual(patch_res.status_code, 200)
        self.assertEqual(patch_res.json()["status"], "in_progress")

        logout_res = self.client.post("/api/v1/auth/logout")
        self.assertEqual(logout_res.status_code, 200)
        self.assertEqual(self.client.get("/api/v1/auth/me").status_code, 401)

    def test_request_size_limit_rejected(self) -> None:
        res = self.client.post(
            "/api/v1/contacts",
            content=b"x" * 270_000,
            headers={"Content-Type": "application/json"},
        )
        self.assertEqual(res.status_code, 413)

        # Also enforce limit for chunked bodies without Content-Length
        def chunked_payload():
            for _ in range(9):
                yield b"x" * 32_768

        chunked_res = self.client.post(
            "/api/v1/contacts",
            content=chunked_payload(),
            headers={"Content-Type": "application/json"},
        )
        self.assertEqual(chunked_res.status_code, 413)

    def test_rate_limiter_memory_bounded(self) -> None:
        limiter = SlidingWindowRateLimiter(max_keys=3)
        for i in range(10):
            allowed, _ = limiter.check(f"scope:10.0.0.{i}", max_requests=5, window_seconds=60)
            self.assertTrue(allowed)
        self.assertLessEqual(len(limiter._buckets), 3)

    def test_production_security_validator(self) -> None:
        with self.assertRaises(ValidationError):
            Settings(
                _env_file=None,
                ENVIRONMENT="production",
                SECRET_KEY="change-this-secret-key-in-production",
                COOKIE_SECURE=True,
                CORS_ORIGINS=["https://longson.vn"],
                TRUSTED_HOSTS=["longson.vn"],
            )
        with self.assertRaises(ValidationError):
            Settings(
                _env_file=None,
                ENVIRONMENT="production",
                SECRET_KEY="a" * 64,
                COOKIE_SECURE=False,
                CORS_ORIGINS=["https://longson.vn"],
                TRUSTED_HOSTS=["longson.vn"],
            )
        with self.assertRaises(ValidationError):
            Settings(
                _env_file=None,
                ENVIRONMENT="production",
                SECRET_KEY="a" * 64,
                COOKIE_SECURE=True,
                CORS_ORIGINS=["*"],
                TRUSTED_HOSTS=["longson.vn"],
            )


if __name__ == "__main__":
    unittest.main()
