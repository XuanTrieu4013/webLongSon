import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pageBase px-5">
      <div className="max-w-md w-full bg-white border border-borderLine rounded-2xl p-8 text-center space-y-4">
        <span className="inline-block font-mono text-xs font-bold bg-ice text-tealBrand px-3 py-1 rounded-full">
          404 · KHÔNG TÌM THẤY TRANG
        </span>
        <h1 className="font-display font-bold text-2xl text-navy">
          Đường dẫn không tồn tại
        </h1>
        <p className="text-sm text-inkMuted leading-relaxed">
          Trang bạn đang tìm kiếm có thể đã được di chuyển hoặc thay đổi đường dẫn.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
