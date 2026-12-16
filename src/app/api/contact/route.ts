import { NextResponse } from 'next/server';

export const runtime = 'edge';

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  services?: string[];
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = body.fullName?.trim();
    const company = body.company?.trim();
    const email = body.email?.trim();
    const phone = body.phone?.trim();
    const message = body.message?.trim();
    const services = Array.isArray(body.services) ? body.services : [];

    if (!fullName || !company || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ các trường bắt buộc.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Địa chỉ email chưa đúng định dạng.' },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `LS-${new Date().getFullYear()}-${randomCode}`;

    // Ready to integrate with Resend, SMTP, or internal CRM webhook
    console.info('[Long Son Contact Inquiry]', {
      referenceId,
      fullName,
      company,
      email,
      phone,
      services,
      message,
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
