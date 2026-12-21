import { NEWS_ARTICLES } from '@/constants/news';
import { formatDateVi } from '@/utils/cn';

export default function AdminNewsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-navy">Quản lý Tin tức</h1>
        <p className="text-sm text-inkMuted mt-1">
          Danh sách bài viết kỹ thuật và tin tức đã xuất bản.
        </p>
      </div>
      <div className="bg-white border border-borderLine rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-ice text-navy text-xs uppercase font-mono">
            <tr>
              <th className="px-5 py-3">Chuyên mục</th>
              <th className="px-5 py-3">Tiêu đề</th>
              <th className="px-5 py-3">Ngày đăng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iceHover">
            {NEWS_ARTICLES.map((article) => (
              <tr key={article.slug}>
                <td className="px-5 py-3.5 text-xs font-semibold text-tealBrand">
                  {article.category}
                </td>
                <td className="px-5 py-3.5 font-medium text-navy">{article.title}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-inkMuted">
                  {formatDateVi(article.date)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
