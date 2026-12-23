# LONGSON INVEST — Nền tảng Website & Hệ thống Quản trị

Dự án monorepo cho website chính thức và hệ thống API bảo mật của **Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST)** — cung cấp giải pháp phần mềm & AI, hạ tầng máy chủ – mạng doanh nghiệp, chuyển đổi số, camera IP/AI, giao thông thông minh (ITS) và an toàn bảo mật hệ thống.

## Kiến trúc công nghệ

- **Frontend (`frontend/`):** Next.js 14 (App Router, `force-static`, `next/image` AVIF/WebP), React 18, TypeScript, Tailwind CSS 3 (CSS transitions thuần, không dùng thư viện animation nặng)
- **Backend (`backend/`):** FastAPI, Python 3.12, SQLAlchemy 2, Pydantic v2, JWT `HS256` + Cookie `HttpOnly`, Rate Limiting
- **Database (`database/`):** PostgreSQL (`init.sql` kèm index & constraint)

## Cấu trúc thư mục

```text
webLongSon/
├── frontend/                     # NEXT.JS
│   ├── public/
│   │   ├── images/
│   │   │   ├── logo/             # apple-touch-icon.png
│   │   │   └── services/         # Hình ảnh 6 lĩnh vực cốt lõi
│   │   └── favicon.ico
│   ├── src/
│   │   ├── app/
│   │   │   ├── (website)/        # Các trang công khai tĩnh (force-static)
│   │   │   ├── admin/            # Trang quản trị (đăng nhập + dashboard + services/projects/news/contacts)
│   │   │   ├── api/              # Edge API routes (admin/auth, contact chống spam + rate limit)
│   │   │   ├── icon.svg
│   │   │   ├── layout.tsx        # Metadata, OpenGraph, JSON-LD Organization
│   │   │   ├── globals.css
│   │   │   ├── robots.ts
│   │   │   ├── sitemap.ts
│   │   │   ├── not-found.tsx
│   │   │   └── error.tsx
│   │   ├── components/           # layout/, home/, services/, admin/, common/
│   │   ├── constants/            # company.ts, about.ts, nav.ts, services.ts, projects.ts, news.ts
│   │   ├── lib/                  # security.ts (JWT Web Crypto, CSRF, rate limit, XSS guard)
│   │   ├── services/             # contact.service.ts
│   │   ├── types/                # index.ts
│   │   ├── utils/                # cn.ts
│   │   └── middleware.ts         # Edge JWT guard cho /admin/* & CSRF cho /api/*
│   ├── .env.local
│   ├── next.config.mjs           # CSP, HSTS, Security Headers, AVIF/WebP
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                      # FASTAPI + PYTHON
│   ├── app/
│   │   ├── main.py               # CORS chặt, TrustedHost, ẩn Swagger ở production
│   │   ├── core/                 # config, security, middleware, database, exceptions
│   │   ├── models/               # SQLAlchemy 2 ORM entities
│   │   └── api/                  # dependencies & v1/endpoints (auth, contacts, admin)
│   ├── requirements.txt
│   └── .env
│
├── database/
│   └── init.sql
│
├── .gitignore
└── README.md
```

## Cài đặt & chạy dự án

### 1. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000).

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Database (PostgreSQL)

```bash
psql -U postgres -d longson_db -f database/init.sql
```

## Thông tin liên hệ

**CÔNG TY TNHH ĐẦU TƯ HẠ TẦNG VÀ THƯƠNG MẠI LONG SƠN (LONGSON INVEST)**

- **Mã số thuế:** 0108736557
- **Địa chỉ:** 556 Trần Khát Chân, quận Hai Bà Trưng, thành phố Hà Nội
- **Hotline:** 0966.27.68.68
- **Email:** information@longsonco.vn
- **Giờ làm việc:** Thứ 2 – Thứ 6: 08:00 – 17:30 · Thứ 7: 08:00 – 12:00
