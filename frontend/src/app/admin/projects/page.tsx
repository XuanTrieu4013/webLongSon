import { FEATURED_PROJECTS } from '@/constants/projects';

export default function AdminProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-navy">Quản lý Dự án</h1>
        <p className="text-sm text-inkMuted mt-1">
          Các dự án tiêu biểu đang hiển thị và lọc theo nhóm giải pháp.
        </p>
      </div>
      <div className="bg-white border border-borderLine rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-ice text-navy text-xs uppercase font-mono">
            <tr>
              <th className="px-5 py-3">Nhóm</th>
              <th className="px-5 py-3">Tên dự án</th>
              <th className="px-5 py-3">Kết quả</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iceHover">
            {FEATURED_PROJECTS.map((proj) => (
              <tr key={proj.id}>
                <td className="px-5 py-3.5 text-xs font-semibold text-tealBrand">
                  {proj.category}
                </td>
                <td className="px-5 py-3.5 font-medium text-navy">{proj.title}</td>
                <td className="px-5 py-3.5 text-xs text-inkMuted">{proj.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
