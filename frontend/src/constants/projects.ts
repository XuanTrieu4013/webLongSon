import type { FeaturedProject } from '@/types';

export const PROJECT_CATEGORIES = [
  'Tất cả',
  'AI & Phần mềm',
  'Máy chủ & Mạng',
  'AI Camera & ITS',
  'Bảo mật',
] as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'ai-ocr-rag',
    category: 'AI & Phần mềm',
    title: 'Hệ thống Số hóa Chứng từ & Trợ lý AI Tri thức Nội bộ',
    summary:
      'Tự động bóc tách hợp đồng, hóa đơn tiếng Việt và xây dựng trợ lý tra cứu quy định nội bộ triển khai khép kín On-Premise.',
    outcome: 'Giảm 65% thời gian xử lý hồ sơ · 100% dữ liệu lưu trữ nội bộ',
    tags: ['OCR Tiếng Việt', 'Enterprise RAG', 'On-Premise'],
    clientSector: 'Doanh nghiệp Tài chính – Thương mại',
    scope: [
      'Xây dựng pipeline OCR trích xuất trường dữ liệu hóa đơn, hợp đồng tiếng Việt.',
      'Triển khai kho vector nội bộ và mô hình RAG trích dẫn trực tiếp điều khoản văn bản.',
      'Tích hợp phân quyền truy cập theo phòng ban và nhật ký kiểm toán.',
    ],
  },
  {
    id: 'ha-tang-mang-da-chi-nhanh',
    category: 'Máy chủ & Mạng',
    title: 'Hạ tầng Máy chủ & Mạng Tổng thể Doanh nghiệp Đa chi nhánh',
    summary:
      'Cung cấp cụm máy chủ dự phòng nóng HA và thiết kế mạng trục 10Gbps kết nối ổn định 4 văn phòng và nhà máy sản xuất.',
    outcome: 'Độ sẵn sàng 99.95% · Kết nối thông suốt đa điểm',
    tags: ['Rack Server', 'Core Switch', 'HA Redundancy'],
    clientSector: 'Tập đoàn Sản xuất & Phân phối',
    scope: [
      'Cung cấp cụm máy chủ Rack dự phòng nóng kèm hệ thống lưu trữ SAN.',
      'Thiết kế mạng trục 10Gbps, SD-WAN liên chi nhánh và Wi-Fi doanh nghiệp.',
      'Triển khai hệ thống giám sát tài nguyên, cảnh báo sự cố tập trung 24/7.',
    ],
  },
  {
    id: 'ai-camera-kcn',
    category: 'AI Camera & ITS',
    title: 'Hệ thống AI Camera Nhận diện Biển số & Kiểm soát An ninh',
    summary:
      'Triển khai hơn 120 camera IP/AI tại khu công nghiệp, tự động nhận diện biển số (ANPR), kiểm soát ra vào và cảnh báo xâm nhập.',
    outcome: 'Độ chính xác nhận diện 97.5% · Giám sát tập trung 24/7',
    tags: ['AI Camera', 'ANPR', 'VMS Tập trung'],
    clientSector: 'Ban Quản lý Khu công nghiệp',
    scope: [
      'Lắp đặt hơn 120 camera IP/AI độ phân giải cao dọc cổng và hàng rào an ninh.',
      'Tích hợp phân tích ANPR tự động mở barrier cho xe đăng ký trước.',
      'Xây dựng trung tâm VMS tập trung với cảnh báo xâm nhập tức thời.',
    ],
  },
  {
    id: 'giao-thong-its',
    category: 'AI Camera & ITS',
    title: 'Giải pháp Giám sát Lưu lượng & Giao thông Thông minh (ITS)',
    summary:
      'Phân tích mật độ phương tiện theo thời gian thực tại các nút giao trọng điểm, hỗ trợ phát hiện vi phạm và điều tiết giao thông.',
    outcome: 'Theo dõi 24/7 theo thời gian thực · Tự động tổng hợp báo cáo',
    tags: ['ITS Center', 'Computer Vision', 'Traffic Analytics'],
    clientSector: 'Hạ tầng Giao thông Đô thị',
    scope: [
      'Triển khai camera chuyên dụng và bộ xử lý AI phân loại phương tiện tại biên.',
      'Đồng bộ dữ liệu lưu lượng lên bản đồ số theo thời gian thực.',
      'Tự động xuất báo cáo lưu lượng theo khung giờ và cảnh báo ùn tắc.',
    ],
  },
  {
    id: 'chuyen-doi-so-quy-trinh',
    category: 'AI & Phần mềm',
    title: 'Nền tảng Chuyển đổi số Quy trình Vận hành & Phê duyệt',
    summary:
      'Số hóa toàn bộ quy trình đề xuất, mua sắm, kho vận và tích hợp bảng điều khiển KPI trực quan cho Ban Lãnh đạo.',
    outcome: 'Rút ngắn 60% chu kỳ phê duyệt · Minh bạch tiến độ',
    tags: ['BPM Workflow', 'BI Dashboard', 'ERP API'],
    clientSector: 'Doanh nghiệp Xây dựng & Hạ tầng',
    scope: [
      'Khảo sát và tái cấu trúc quy trình đề xuất, mua sắm, tạm ứng và nghiệm thu.',
      'Tích hợp API đồng bộ số liệu hai chiều với phần mềm kế toán hiện có.',
      'Thiết kế bảng điều khiển KPI thời gian thực trên máy tính và di động.',
    ],
  },
  {
    id: 'bao-mat-zero-trust',
    category: 'Bảo mật',
    title: 'Kiến trúc Tường lửa Đa lớp & Sao lưu Chống Ransomware',
    summary:
      'Xây dựng hệ thống tường lửa thế hệ mới (NGFW), phân đoạn mạng nội bộ theo chuẩn Zero-Trust kết hợp sao lưu bất biến.',
    outcome: '0 sự cố gián đoạn · Phục hồi dữ liệu nhanh chóng',
    tags: ['NGFW Firewall', 'Zero-Trust', 'Immutable Backup'],
    clientSector: 'Khối Cơ quan & Doanh nghiệp Dữ liệu lớn',
    scope: [
      'Triển khai cặp tường lửa NGFW cấu hình dự phòng Active-Passive.',
      'Phân đoạn VLAN, áp dụng xác thực đa yếu tố và kiểm soát truy cập Zero-Trust.',
      'Thiết lập cơ chế sao lưu bất biến (3-2-1-1-0) và diễn tập khôi phục định kỳ.',
    ],
  },
];
