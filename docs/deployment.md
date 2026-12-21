# Hướng dẫn Triển khai & CI/CD trên VPS (systemd + Nginx)

Cấu hình mặc định được thiết kế theo mẫu CekaTech và tối ưu để **chạy chung VPS** (Ubuntu 24.04 LTS • 1 Core CPU • 1.9 GB RAM • 20 GB Disk) mà không xung đột cổng hay tài nguyên:
- **Cổng riêng không đụng CekaTech:** Web chạy `127.0.0.1:3001`, API chạy `127.0.0.1:8001` (có thể tùy chỉnh bằng GitHub Variables `VPS_WEB_PORT` và `VPS_API_PORT`).
- **Không build Next.js trên VPS:** Workflow `CD` build sẵn gói `output: "standalone"` trên GitHub Actions rồi gửi bản nén sang VPS → **0 MB tăng đột biến RAM khi deploy**, tự dọn `frontend/node_modules` tiết kiệm ~450 MB ổ cứng.
- **Giới hạn tài nguyên bằng `systemd` cgroups:**
  - `longson-api` (1 worker Uvicorn async): `MemoryHigh=140M`, `MemoryMax=190M`, `CPUQuota=45%`, `TasksMax=64`.
  - `longson-web` (`node server.js` standalone, `NODE_OPTIONS=--max-old-space-size=224`): `MemoryHigh=220M`, `MemoryMax=280M`, `CPUQuota=55%`, `TasksMax=64`.
- **Host Nginx phục vụ trực tiếp `/_next/static/`, `/images/` (WebP tối ưu sẵn, `unoptimized: true` → 0% CPU/RAM ảnh ở Node.js) & `/favicon.ico` từ ổ cứng** + nén `gzip` level 4 (kèm `text/x-component` cho Next.js RSC) + micro-cache tách zone riêng (`longson_cache:4m / 64m`, `limit_conn 30`).

---

## 1. Cấu trúc CI / CD tách biệt (GitHub Actions)
- **[.github/workflows/ci.yml](../.github/workflows/ci.yml)** (`name: CI`):
  - Chạy khi `push` hoặc `pull_request` vào nhánh `main`.
  - **Job 1 (`CI — Lint & Build`)**: `npm ci` → `tsc --noEmit` → `npm run lint` (tự động chạy nếu có cấu hình ESLint) → `npm run build` trong `frontend/` và kiểm tra `.next/standalone/server.js`.
  - **Job 2 (`CI — API Tests`)**: khởi chạy PostgreSQL 15 service, kiểm tra schema `database/init.sql` bằng `psycopg`, `compileall`, và chạy bộ kiểm thử API & bảo mật (`python backend/tests/test_api.py -v`).
- **[.github/workflows/cd.yml](../.github/workflows/cd.yml)** (`name: CD`):
  - Tự động kích hoạt (`workflow_run`) ngay khi workflow **CI** pass trên `push` nhánh `main`, hoặc bấm tay (`workflow_dispatch`).
  - Build Next.js standalone trên GitHub Runner → gửi gói nén `/tmp/longson-web-standalone.tar.gz` qua `scp` → SSH cập nhật mã nguồn, giải nén standalone, chạy [deploy/deploy.sh](../deploy/deploy.sh) với `SKIP_FRONTEND_BUILD=1 CLEAN_NODE_MODULES=1`, restart `longson-api` & `longson-web`, rồi healthcheck `127.0.0.1:8001/health` và `127.0.0.1:3001/`.

## 2. Thiết lập Secrets & Variables trên GitHub
Vào **Repository → Settings → Environments → `production`**:

| Loại | Tên | Giá trị |
|---|---|---|
| Secret | `VPS_HOST` | IP hoặc tên miền máy chủ VPS |
| Secret | `VPS_USER` | Tài khoản SSH (ví dụ `root` hoặc `ubuntu`) |
| Secret | `VPS_SSH_PRIVATE_KEY` | Private key SSH (OpenSSH) dùng để đăng nhập VPS |
| Secret (tùy chọn) | `VPS_PORT` | Cổng SSH (mặc định `22`) |
| Variable (tùy chọn) | `VPS_APP_DIR` | Đường dẫn mã nguồn trên VPS (mặc định `/var/www/longson.vn`) |
| Variable (tùy chọn) | `VPS_WEB_PORT` | Cổng nội bộ Next.js trên VPS (mặc định `3001`) |
| Variable (tùy chọn) | `VPS_API_PORT` | Cổng nội bộ FastAPI trên VPS (mặc định `8001`) |
| Variable (tùy chọn) | `NEXT_PUBLIC_SITE_URL` | Mặc định `https://longson.vn` |
| Variable (tùy chọn) | `NEXT_PUBLIC_API_URL` | Mặc định `https://longson.vn/api/v1` |

## 3. Cài đặt VPS lần đầu (`/var/www/longson.vn`)

### Bước 1: Clone mã nguồn & tạo file `.env`
```bash
sudo mkdir -p /var/www/longson.vn
sudo git clone https://github.com/XuanTrieu4013/webLongSon.git /var/www/longson.vn
cd /var/www/longson.vn
sudo cp .env.prod.example .env
sudo chmod 600 .env
# Mở .env để điền:
# - SECRET_KEY = ADMIN_JWT_SECRET (tạo bằng: openssl rand -hex 32)
# - DATABASE_URL (dùng driver postgresql+psycopg://)
# - CORS_ORIGINS và TRUSTED_HOSTS (giữ 127.0.0.1, localhost cho healthcheck)
```

### Bước 2: Khởi tạo PostgreSQL Database & Schema
```bash
sudo -u postgres psql -c "CREATE USER longson WITH PASSWORD 'MAT_KHAU_MANH';"
sudo -u postgres psql -c "CREATE DATABASE longson_db OWNER longson;"
sudo -u postgres psql -d longson_db -f /var/www/longson.vn/database/init.sql
sudo -u postgres psql -d longson_db -c "GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO longson; GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO longson;"
```

> Sau lần deploy đầu tiên (khi `backend/.venv` đã được tạo), tạo tài khoản admin đầu tiên:
> ```bash
> cd /var/www/longson.vn/backend
> set -a && source /var/www/longson.vn/.env && set +a
> .venv/bin/python - <<'PY'
> from app.core.database import SessionLocal
> from app.core.security import hash_password
> from app.models import User
>
> with SessionLocal() as db:
>     db.add(User(
>         email="admin@longson.vn",
>         full_name="LongSon Admin",
>         password_hash=hash_password("THAY_BANG_MAT_KHAU_MANH"),
>         role="admin",
>         is_active=True,
>     ))
>     db.commit()
> print("Admin user created")
> PY
> ```

### Bước 3: Cài đặt Nginx & HTTPS (TLS 1.3)
```bash
sudo mkdir -p /var/cache/nginx/longson
sudo cp /var/www/longson.vn/deploy/nginx-longson.conf /etc/nginx/sites-available/longson.vn
sudo ln -sf /etc/nginx/sites-available/longson.vn /etc/nginx/sites-enabled/longson.vn
sudo nginx -t && sudo systemctl reload nginx

# Cấp chứng chỉ SSL miễn phí với Certbot
sudo certbot --nginx -d longson.vn -d www.longson.vn
```

### Bước 4: Deploy lần đầu qua GitHub Actions (không build trên VPS)
Vào GitHub → tab **Actions** → chọn workflow **CD** → bấm **Run workflow** (hoặc `git push origin main`).
Sau khi hoàn tất, kiểm tra trạng thái và tài nguyên trên VPS:
```bash
systemctl status longson-api longson-web --no-pager
curl -sf http://127.0.0.1:8001/health && echo ""
curl -I http://127.0.0.1:3001/
systemd-cgtop -n 1 --depth=2
```
