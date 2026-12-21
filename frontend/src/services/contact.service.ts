import type { ContactPayload, ContactResponse } from '@/types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

const API_TIMEOUT_MS = 8000;

export async function submitContactInquiry(
  payload: ContactPayload
): Promise<ContactResponse> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), API_TIMEOUT_MS);
    let res: Response;
    try {
      res = await fetch(`${API_BASE_URL}/contacts`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } finally {
      window.clearTimeout(timer);
    }
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      return data as ContactResponse;
    }
    if (res.status === 400 || res.status === 422 || res.status === 429) {
      throw new Error(data.detail || data.error || 'Dữ liệu chưa hợp lệ.');
    }
  } catch (err) {
    if (
      err instanceof Error &&
      err.name !== 'AbortError' &&
      !err.message.toLowerCase().includes('fetch')
    ) {
      throw err;
    }
  }

  // Fallback to local Next.js Edge API Route when FastAPI backend is offline
  const res = await fetch('/api/contact', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Không thể gửi yêu cầu. Vui lòng thử lại.');
  }
  return data as ContactResponse;
}
