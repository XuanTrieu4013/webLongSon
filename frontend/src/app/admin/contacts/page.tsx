export default function AdminContactsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-navy">
          Quản lý Yêu cầu Liên hệ
        </h1>
        <p className="text-sm text-inkMuted mt-1">
          Kết nối tới endpoint bảo mật{' '}
          <code className="font-mono text-xs bg-ice px-1.5 py-0.5 rounded">
            GET /api/v1/admin/contacts
          </code>{' '}
          (yêu cầu JWT Admin hợp lệ) để tra cứu và cập nhật trạng thái xử lý yêu cầu tư vấn.
        </p>
      </div>

      <div className="bg-white border border-borderLine rounded-2xl p-8 text-center space-y-2">
        <p className="font-display font-semibold text-navy">
          Sẵn sàng đồng bộ dữ liệu từ PostgreSQL
        </p>
        <p className="text-xs text-inkMuted max-w-md mx-auto">
          Khi FastAPI Backend và PostgreSQL hoạt động, danh sách yêu cầu tư vấn gửi từ form
          liên hệ sẽ được hiển thị và phân trang tự động tại đây.
        </p>
      </div>
    </div>
  );
}
