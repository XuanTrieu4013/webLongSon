import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  maskEmail,
  sanitizeInput,
} from '@/lib/security';

export const runtime = 'edge';

const MAX_BODY_BYTES = 8192;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+\-\s().]{8,20}$/;

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  services?: string[];
  message?: string;
  website?: string;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: 'Yêu cầu bị từ chối do không hợp lệ.' },
      { status: 403 }
    );
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Nội dung gửi lên vượt quá dung lượng cho phép.' },
      { status: 413 }
    );
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(`contact:${clientIp}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Nội dung gửi lên vượt quá dung lượng cho phép.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText) as ContactPayload;

    const randomArr = new Uint32Array(1);
    crypto.getRandomValues(randomArr);
    const randomCode = 1000 + (randomArr[0] % 9000);
    const referenceId = `LS-${new Date().getFullYear()}-${randomCode}`;

    // Honeypot trap for automated spam bots
    if (sanitizeInput(body.website, 200)) {
      return NextResponse.json(
        {
          ok: true,
          referenceId,
          message: 'Yêu cầu tư vấn đã được tiếp nhận thành công.',
        },
        { status: 200 }
      );
    }

    const fullName = sanitizeInput(body.fullName, 120);
    const company = sanitizeInput(body.company, 160);
    const email = sanitizeInput(body.email, 254).toLowerCase();
    const phone = sanitizeInput(body.phone, 20);
    const message = sanitizeInput(body.message, 2000);
    const services = Array.isArray(body.services)
      ? body.services
          .map((item) => sanitizeInput(String(item), 80))
          .filter(Boolean)
          .slice(0, 10)
      : [];

    if (!fullName || !company || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ các trường bắt buộc.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Địa chỉ email chưa đúng định dạng.' },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        { error: 'Số điện thoại chưa hợp lệ.' },
        { status: 400 }
      );
    }

    // Log metadata only (PII masked)
    console.info('[Long Son Contact Inquiry]', {
      referenceId,
      email: maskEmail(email),
      serviceCount: services.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: 'Yêu cầu tư vấn đã được tiếp nhận thành công.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Dữ liệu gửi lên không hợp lệ.' },
      { status: 400 }
    );
  }
}
