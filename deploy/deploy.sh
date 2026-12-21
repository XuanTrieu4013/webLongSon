#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/longson.vn}"
WEB_PORT="${WEB_PORT:-3001}"
API_PORT="${API_PORT:-8001}"
RUN_USER="${RUN_USER:-www-data}"
SKIP_FRONTEND_BUILD="${SKIP_FRONTEND_BUILD:-0}"
CLEAN_NODE_MODULES="${CLEAN_NODE_MODULES:-0}"

cd "${APP_DIR}"

echo "=== [LongSon] Starting low-footprint systemd deploy in ${APP_DIR} (Web :${WEB_PORT}, API :${API_PORT}) ==="

# Load production environment variables
if [ -f "${APP_DIR}/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "${APP_DIR}/.env"
  set +a
else
  echo "WARNING: ${APP_DIR}/.env not found. Make sure environment files are configured."
fi

echo "[1/4] Updating Backend virtualenv (cached by requirements hash, --no-cache-dir)..."
cd "${APP_DIR}/backend"
if [ ! -d ".venv" ]; then
  python3 -m venv .venv
fi

REQ_HASH_FILE=".venv/.requirements.sha256"
CURRENT_REQ_HASH="$(sha256sum requirements.txt | awk '{print $1}')"
OLD_REQ_HASH="$(cat "${REQ_HASH_FILE}" 2>/dev/null || true)"

if [ "${CURRENT_REQ_HASH}" != "${OLD_REQ_HASH}" ]; then
  nice -n 10 .venv/bin/pip install --no-cache-dir -r requirements.txt
  printf '%s' "${CURRENT_REQ_HASH}" > "${REQ_HASH_FILE}"
else
  echo "Backend requirements unchanged — skipping pip install."
fi
mkdir -p "${APP_DIR}/backend/uploads"

echo "[2/4] Preparing Frontend (Next.js standalone)..."
cd "${APP_DIR}/frontend"
if [ "${SKIP_FRONTEND_BUILD}" = "1" ] && [ -f "${APP_DIR}/frontend/.next/standalone/server.js" ]; then
  echo "Using pre-built Next.js standalone artifact from GitHub Actions (0 MB VPS build RAM)."
  if [ "${CLEAN_NODE_MODULES}" = "1" ] && [ -d "${APP_DIR}/frontend/node_modules" ]; then
    echo "Removing full frontend/node_modules to save ~450MB VPS disk space..."
    rm -rf "${APP_DIR}/frontend/node_modules"
  fi
else
  echo "Building Next.js locally with low CPU/RAM priority (nice + 640MB heap cap)..."
  NODE_OPTIONS="--max-old-space-size=640" NEXT_TELEMETRY_DISABLED=1 nice -n 19 ionice -c 3 npm ci --no-audit --no-fund
  NODE_OPTIONS="--max-old-space-size=640" NEXT_TELEMETRY_DISABLED=1 nice -n 19 ionice -c 3 npm run build
  rm -rf "${APP_DIR}/frontend/.next/standalone/.next/static" "${APP_DIR}/frontend/.next/standalone/public"
  mkdir -p "${APP_DIR}/frontend/.next/standalone/.next"
  cp -r "${APP_DIR}/frontend/.next/static" "${APP_DIR}/frontend/.next/standalone/.next/static"
  cp -r "${APP_DIR}/frontend/public" "${APP_DIR}/frontend/.next/standalone/public"
fi

if [ ! -f "${APP_DIR}/frontend/.next/standalone/server.js" ]; then
  echo "ERROR: ${APP_DIR}/frontend/.next/standalone/server.js not found!" >&2
  exit 1
fi

mkdir -p "${APP_DIR}/frontend/.next/standalone/.next/cache/images"
# Prune Next.js cached images older than 14 days and enforce 50MB hard disk cap on 20GB VPS
find "${APP_DIR}/frontend/.next/standalone/.next/cache/images" -type f -mtime +14 -delete 2>/dev/null || true
CACHE_KB="$(du -sk "${APP_DIR}/frontend/.next/standalone/.next/cache/images" 2>/dev/null | awk '{print $1}' || echo 0)"
if [ "${CACHE_KB:-0}" -gt 51200 ]; then
  echo "Pruning oversized Next.js image cache (${CACHE_KB} KB > 51200 KB)..."
  rm -rf "${APP_DIR}/frontend/.next/standalone/.next/cache/images"/*
fi
rm -f /tmp/longson-web-standalone.tar.gz 2>/dev/null || true

echo "[3/4] Syncing permissions & systemd service units..."
chmod 755 "${APP_DIR}" "${APP_DIR}/frontend" "${APP_DIR}/frontend/.next" 2>/dev/null || true
chown -R "${RUN_USER}:${RUN_USER}" "${APP_DIR}/backend/uploads" "${APP_DIR}/frontend/.next/standalone" 2>/dev/null || true

if [ -d "/etc/systemd/system" ]; then
  sed \
    -e "s|/var/www/longson.vn|${APP_DIR}|g" \
    -e "s|--port 8001|--port ${API_PORT}|g" \
    "${APP_DIR}/deploy/longson-api.service" > /etc/systemd/system/longson-api.service

  sed \
    -e "s|/var/www/longson.vn|${APP_DIR}|g" \
    -e "s|PORT=3001|PORT=${WEB_PORT}|g" \
    -e "s|127.0.0.1:8001|127.0.0.1:${API_PORT}|g" \
    "${APP_DIR}/deploy/longson-web.service" > /etc/systemd/system/longson-web.service

  systemctl daemon-reload
  systemctl enable longson-api longson-web >/dev/null 2>&1 || true
fi

echo "[4/4] Restarting LongSon services..."
systemctl restart longson-api
systemctl restart longson-web

if command -v nginx >/dev/null 2>&1 && [ -e "/etc/nginx/sites-enabled/longson.vn" ]; then
  nginx -t && systemctl reload nginx
fi

echo "=== [LongSon] Deploy completed successfully ==="
