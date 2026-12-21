import { CORE_SERVICES } from '@/constants/services';

export default function AdminServicesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-navy">Quản lý Dịch vụ</h1>
        <p className="text-sm text-inkMuted mt-1">
          Danh sách 6 dịch vụ cốt lõi đang hiển thị công khai trên website.
        </p>
      </div>
      <div className="bg-white border border-borderLine rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-ice text-navy text-xs uppercase font-mono">
            <tr>
              <th className="px-5 py-3">Mã</th>
              <th className="px-5 py-3">Tên dịch vụ</th>
              <th className="px-5 py-3">Slug</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iceHover">
            {CORE_SERVICES.map((svc) => (
              <tr key={svc.id}>
                <td className="px-5 py-3.5 font-mono text-xs text-tealBrand font-semibold">
                  {svc.num} · {svc.code}
                </td>
                <td className="px-5 py-3.5 font-medium text-navy">{svc.title}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-inkMuted">/dich-vu/{svc.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
