'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { sanitizeInternalAdminPath } from '@/lib/security';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeInternalAdminPath(searchParams.get('next'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Đăng nhập không thành công.');
        setSubmitting(false);
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError('Không thể kết nối tới hệ thống xác thực.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-pageBase flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-white border border-borderLine rounded-2xl p-7 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <BrandLogo />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-navy">
              Đăng nhập Quản trị viên
            </h1>
            <p className="text-xs text-inkMuted mt-1">
              Khu vực bảo mật · Yêu cầu xác thực phiên HttpOnly JWT
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-navy mb-1.5"
            >
              Email quản trị
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@longson.vn"
              className="w-full bg-pageBase border border-borderLine focus:border-tealBrand rounded-xl px-4 py-2.5 text-sm text-inkBody focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-navy mb-1.5"
            >
              Mật khẩu
            </label>
            <input
              id="admin-password"
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-pageBase border border-borderLine focus:border-tealBrand rounded-xl px-4 py-2.5 text-sm text-inkBody focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-navyBtn hover:bg-navy text-white text-sm font-semibold py-3 rounded-xl transition-colors disabled:opacity-60"
          >
            {submitting ? 'Đang xác thực...' : 'Đăng nhập'}
          </button>
        </form>

        <div className="pt-3 border-t border-iceHover text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
          >
            ← Quay lại website công khai
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-pageBase" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
