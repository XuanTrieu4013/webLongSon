import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  constantTimeEqualString,
  getClientIp,
  isSameOriginRequest,
  sanitizeInput,
  signAdminJwt,
} from '@/lib/security';

export const runtime = 'edge';

const IS_PROD = process.env.NODE_ENV === 'production';
const MAX_BODY_BYTES = 2048;
const BACKEND_TIMEOUT_MS = 5000;

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(`admin-login:${clientIp}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Thử đăng nhập quá nhiều lần. Vui lòng thử lại sau ít phút.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Dữ liệu đăng nhập vượt quá dung lượng cho phép.' },
      { status: 413 }
    );
  }

  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Dữ liệu đăng nhập vượt quá dung lượng cho phép.' },
        { status: 413 }
      );
    }
    const body = JSON.parse(rawText) as { email?: string; password?: string };
    const email = sanitizeInput(body.email, 254).toLowerCase();
    const password = sanitizeInput(body.password, 128);

    if (!email || password.length < 8) {
      return NextResponse.json(
        { error: 'Email hoặc mật khẩu không hợp lệ.' },
        { status: 400 }
      );
    }

    // 1. Try FastAPI backend authentication first if available (prefer loopback internal URL on VPS)
    const apiBase = (
      process.env.BACKEND_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL
    )?.replace(/\/+$/, '');
    if (apiBase) {
      try {
        const backendRes = await fetch(`${apiBase}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
          signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
        });

        if (backendRes.ok) {
          const data = await backendRes.json();
          const setCookie = backendRes.headers.get('set-cookie');
          const res = NextResponse.json({ ok: true, user: data.user }, { status: 200 });
          if (setCookie) {
            res.headers.set('set-cookie', setCookie);
          }
          return res;
        }
        if (backendRes.status === 401 || backendRes.status === 429) {
          const errData = await backendRes.json().catch(() => ({}));
          return NextResponse.json(
            { error: errData.detail || 'Email hoặc mật khẩu không chính xác.' },
            { status: backendRes.status }
          );
        }
      } catch {
        // Backend offline — fall through to env-configured admin credentials if set
      }
    }

    // 2. Local env-based admin credentials (must be explicitly configured; never hardcoded)
    const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const configuredPassword = process.env.ADMIN_PASSWORD;

    if (!configuredEmail || !configuredPassword) {
      return NextResponse.json(
        { error: 'Dịch vụ xác thực quản trị chưa được cấu hình.' },
        { status: 503 }
      );
    }

    const emailOk = constantTimeEqualString(email, configuredEmail);
    const passwordOk = constantTimeEqualString(password, configuredPassword);
    if (!emailOk || !passwordOk) {
      return NextResponse.json(
        { error: 'Email hoặc mật khẩu không chính xác.' },
        { status: 401 }
      );
    }

    const token = await signAdminJwt(configuredEmail, 'admin', 3600);
    const response = NextResponse.json(
      { ok: true, user: { email: configuredEmail, role: 'admin' } },
      { status: 200 }
    );
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: IS_PROD,
      sameSite: 'lax',
      path: '/',
      maxAge: 3600,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Dữ liệu đăng nhập không hợp lệ.' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 403 });
  }

  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
