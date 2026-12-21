'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[LONGSON UI Error]', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-pageBase px-5">
      <div className="max-w-md w-full bg-white border border-borderLine rounded-2xl p-8 text-center space-y-4">
        <span className="inline-block font-mono text-xs font-bold bg-red-50 text-red-700 px-3 py-1 rounded-full">
          ĐÃ XẢY RA LỖI
        </span>
        <h1 className="font-display font-bold text-2xl text-navy">
          Không thể tải nội dung trang
        </h1>
        <p className="text-sm text-inkMuted leading-relaxed">
          Hệ thống gặp sự cố tạm thời. Vui lòng thử tải lại hoặc quay về trang chủ.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            Thử lại
          </button>
          <Link
            href="/"
            className="bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            Trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
