import { CORE_SERVICES } from '@/constants/services';
import { FEATURED_PROJECTS } from '@/constants/projects';
import { NEWS_ARTICLES } from '@/constants/news';

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Dịch vụ cốt lõi', value: CORE_SERVICES.length, note: 'Đang hiển thị' },
    { label: 'Dự án tiêu biểu', value: FEATURED_PROJECTS.length, note: '4 danh mục' },
    { label: 'Bài viết tin tức', value: NEWS_ARTICLES.length, note: 'Đã xuất bản' },
    { label: 'API Backend', value: 'FastAPI', note: '/api/v1' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-navy">
          Tổng quan hệ thống
        </h1>
        <p className="text-sm text-inkMuted mt-1">
          Kết nối trực tiếp với FastAPI Backend tại{' '}
          <code className="font-mono text-xs bg-ice px-1.5 py-0.5 rounded">
            NEXT_PUBLIC_API_URL
          </code>{' '}
          để quản trị nội dung, yêu cầu tư vấn và cấu hình AI.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="bg-white border border-borderLine rounded-2xl p-5 space-y-1.5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-tealBrand">
              {item.label}
            </p>
            <p className="font-display font-bold text-2xl text-navy">{item.value}</p>
            <p className="font-mono text-xs text-inkMuted">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
