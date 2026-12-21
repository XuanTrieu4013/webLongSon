import { NextResponse, type NextRequest } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  isSameOriginRequest,
  verifyAdminJwt,
} from '@/lib/security';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();

  // 1. CSRF same-origin protection for mutating API routes
  if (pathname.startsWith('/api/') && MUTATING_METHODS.has(request.method)) {
    if (!isSameOriginRequest(request)) {
      return NextResponse.json(
        { error: 'Yêu cầu bị từ chối do không khớp nguồn gốc (CSRF protection).' },
        { status: 403, headers: { 'X-Request-ID': requestId } }
      );
    }
  }

  // 2. Cryptographic JWT authentication guard for /admin/*
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const claims = token ? await verifyAdminJwt(token) : null;

    if (!claims) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', `${pathname}${search}`);
      const redirectRes = NextResponse.redirect(loginUrl);
      redirectRes.headers.set('Cache-Control', 'no-store');
      redirectRes.headers.set('X-Request-ID', requestId);
      if (token) {
        redirectRes.cookies.delete(ADMIN_COOKIE_NAME);
      }
      return redirectRes;
    }
  }

  const response = NextResponse.next();
  response.headers.set('X-Request-ID', requestId);
  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*'],
};
