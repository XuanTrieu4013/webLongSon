export const ADMIN_COOKIE_NAME = 'ls_admin_session';
const JWT_ISSUER = 'longson-invest-api';
const JWT_AUDIENCE = 'longson-invest-admin';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function constantTimeEqualString(a: string, b: string): boolean {
  return constantTimeEqualBytes(encoder.encode(a), encoder.encode(b));
}

function getJwtSecret(): string | null {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret || secret.length < 32) {
    return null;
  }
  return secret;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export interface AdminTokenClaims {
  sub: string;
  role: string;
  type: 'access';
  iss: string;
  aud: string;
  iat: number;
  nbf: number;
  exp: number;
}

export async function signAdminJwt(
  subject: string,
  role = 'admin',
  ttlSeconds = 3600
): Promise<string> {
  const secret = getJwtSecret();
  if (!secret) {
    throw new Error('ADMIN_JWT_SECRET is not configured (>= 32 chars required).');
  }
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(encoder.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const payload = toBase64Url(
    encoder.encode(
      JSON.stringify({
        sub: subject,
        role,
        type: 'access',
        iss: JWT_ISSUER,
        aud: JWT_AUDIENCE,
        iat: now,
        nbf: now,
        exp: now + ttlSeconds,
      } satisfies AdminTokenClaims)
    )
  );

  const signingInput = `${header}.${payload}`;
  const key = await importHmacKey(secret);
  const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(signingInput));
  const signature = toBase64Url(new Uint8Array(signatureBuffer));
  return `${signingInput}.${signature}`;
}

export async function verifyAdminJwt(token: string): Promise<AdminTokenClaims | null> {
  try {
    const secret = getJwtSecret();
    if (!secret) return null;

    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const [headerB64, payloadB64, sigB64] = parts;
    const header = JSON.parse(decoder.decode(fromBase64Url(headerB64))) as {
      alg?: string;
    };
    if (header.alg !== 'HS256') return null;

    const key = await importHmacKey(secret);
    const expectedSig = new Uint8Array(
      await crypto.subtle.sign('HMAC', key, encoder.encode(`${headerB64}.${payloadB64}`))
    );
    const providedSig = fromBase64Url(sigB64);
    if (!constantTimeEqualBytes(expectedSig, providedSig)) return null;

    const claims = JSON.parse(
      decoder.decode(fromBase64Url(payloadB64))
    ) as Partial<AdminTokenClaims>;

    const now = Math.floor(Date.now() / 1000);
    if (
      !claims.sub ||
      claims.type !== 'access' ||
      claims.role !== 'admin' ||
      claims.iss !== JWT_ISSUER ||
      claims.aud !== JWT_AUDIENCE ||
      typeof claims.exp !== 'number' ||
      claims.exp <= now ||
      (typeof claims.nbf === 'number' && claims.nbf > now + 5)
    ) {
      return null;
    }

    return claims as AdminTokenClaims;
  } catch {
    return null;
  }
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin) {
    // Allow non-browser same-origin requests without Origin header only if Sec-Fetch-Site is not cross-site
    const fetchSite = request.headers.get('sec-fetch-site');
    return !fetchSite || fetchSite === 'same-origin' || fetchSite === 'none';
  }
  if (!host) return false;
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export function sanitizeInternalAdminPath(path: string | null | undefined): string {
  if (!path) return '/admin';
  if (!path.startsWith('/admin') || path.startsWith('//') || path.includes('\\')) {
    return '/admin';
  }
  return path;
}

interface RateBucket {
  timestamps: number[];
  expiresAt: number;
}

const MAX_RATE_BUCKET_KEYS = 2000;
const rateBuckets = new Map<string, RateBucket>();

function pruneRateBuckets(now: number): void {
  rateBuckets.forEach((bucket, key) => {
    if (bucket.expiresAt <= now) {
      rateBuckets.delete(key);
    }
  });
  while (rateBuckets.size >= MAX_RATE_BUCKET_KEYS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey === undefined) break;
    rateBuckets.delete(oldestKey);
  }
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (rateBuckets.size >= 256 && !rateBuckets.has(key)) {
    pruneRateBuckets(now);
  }

  const existing = rateBuckets.get(key);
  const timestamps = (existing?.timestamps || []).filter((ts) => ts > cutoff);

  if (timestamps.length >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((timestamps[0] + windowMs - now) / 1000));
    rateBuckets.set(key, { timestamps, expiresAt: timestamps[timestamps.length - 1] + windowMs });
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  // Re-insert to keep Map ordered by recency for bounded LRU eviction
  rateBuckets.delete(key);
  rateBuckets.set(key, { timestamps, expiresAt: now + windowMs });
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export function sanitizeInput(value: string | undefined, maxLength: number): string {
  if (!value) return '';
  return value.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim().slice(0, maxLength);
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  const visible = local.length > 2 ? local.slice(0, 2) : local.slice(0, 1);
  return `${visible}***@${domain}`;
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
