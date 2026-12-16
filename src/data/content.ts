export interface SolutionItem {
  id: string;
  index: string;
  code: string;
  title: string;
  summary: string;
  details: string;
  capabilities: string[];
  deliverables: string[];
  metricValue: string;
  metricLabel: string;
}

export interface EditorialPillar {
  id: string;
  counter: string;
  tag: string;
  title: string;
  description: string;
  accentBg: string;
  meta: string;
  artType: 'concentric' | 'strata' | 'compass' | 'lattice';
}

export interface IndustryCase {
  id: string;
  category: string;
  label: string;
  sectorCode: string;
  clientType: string;
  year: string;
  headline: string;
  challenge: string;
  architecture: string;
  metrics: {
    value: number;
    prefix?: string;
    suffix: string;
    label: string;
  }[];
  pipelineNodes: string[];
}

export interface RoadmapPhase {
  step: string;
  duration: string;
  title: string;
  description: string;
  deliverable: string;
}

export const NAV_LINKS = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Giải pháp', href: '/giai-phap' },
  { label: 'Dự án tiêu biểu', href: '/du-an' },
  { label: 'Về Long Sơn', href: '/ve-long-son' },
  { label: 'Liên hệ', href: '/lien-he' },
];

export const TRUST_STANDARDS = [
  'KIẾN TRÚC ON-PREMISE & PRIVATE CLOUD',
  'TIÊU CHUẨN BẢO MẬT ISO/IEC 27001',
  'ZERO DATA RETENTION',
  'TÍCH HỢP ERP · SAP · CORE SYSTEM',
  'MÔ HÌNH NGÔN NGỮ TIẾNG VIỆT CHUYÊN BIỆT',
  'TRUY VẾT DỮ LIỆU THỜI GIAN THỰC',
  'SLA VẬN HÀNH 99.95%',
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'ai-ung-dung',
    index: '/0.1',
    code: 'ENTERPRISE AI',
    title: 'Trí tuệ Nhân tạo Ứng dụng',
    summary:
      'AI Agent tự chủ, trợ lý tri thức nội bộ (RAG) và hệ thống nhận diện, trích xuất tài liệu OCR/IDP tiếng Việt.',
    details:
      'Long Sơn triển khai các mô hình AI gắn trực tiếp vào quy trình nghiệp vụ thực tế. Mọi suy luận đều có trích dẫn nguồn dữ liệu nội bộ, ngưỡng tin cậy rõ ràng và kiểm soát phân quyền nghiêm ngặt.',
    capabilities: [
      'Trợ lý tri thức doanh nghiệp (Enterprise RAG) tra cứu quy định, hợp đồng tức thời',
      'AI Agent tự động kiểm tra chéo chứng từ, đối soát công nợ & lập báo cáo',
      'Nhận diện & bóc tách tài liệu tiếng Việt đa định dạng (IDP/OCR) chính xác cao',
    ],
    deliverables: [
      'Mô hình LLM / OCR tinh chỉnh riêng',
      'Cổng quản trị phân quyền & kiểm toán AI',
      'API tích hợp vào hệ thống nội bộ',
    ],
    metricValue: '99.4%',
    metricLabel: 'Độ chính xác trích xuất chứng từ tiếng Việt',
  },
  {
    id: 'so-hoa',
    index: '/0.2',
    code: 'DIGITAL CORE',
    title: 'Số hóa Quy trình & Phần mềm Quản trị',
    summary:
      'Thiết kế và phát triển hệ thống ERP, CRM, cổng điều hành nội bộ và tự động hóa quy trình phê duyệt.',
    details:
      'Chuyển hóa hoàn toàn hồ sơ giấy tờ và các tác vụ rời rạc thành một nền tảng vận hành đồng nhất (Single Source of Truth), giúp ban lãnh đạo theo dõi tiến độ và hiệu suất theo thời gian thực.',
    capabilities: [
      'Số hóa quy trình phê duyệt, mua sắm, kho vận & quản trị hợp đồng (BPM)',
      'Phát triển hệ thống ERP / CRM / HRM may đo theo đặc thù doanh nghiệp Việt',
      'Cổng điều hành tập trung cho lãnh đạo với dữ liệu đồng bộ đa chi nhánh',
    ],
    deliverables: [
      'Bản đồ tái cấu trúc quy trình số',
      'Hệ thống phần mềm Web/Mobile hoàn chỉnh',
      'Đào tạo & chuyển giao vận hành nội bộ',
    ],
    metricValue: '-64%',
    metricLabel: 'Thời gian luân chuyển & phê duyệt hồ sơ',
  },
  {
    id: 'du-lieu',
    index: '/0.3',
    code: 'DATA PLATFORM',
    title: 'Nền tảng Dữ liệu & Phân tích Dự báo',
    summary:
      'Kiến trúc Data Platform/Lakehouse, BI Dashboard điều hành và mô hình Machine Learning dự báo vận hành.',
    details:
      'Hợp nhất dữ liệu từ nhiều phần mềm cũ và mới vào một đường ống dữ liệu chuẩn hóa, giúp doanh nghiệp không chỉ nhìn lại quá khứ mà còn dự báo chính xác nhu cầu, dòng tiền và rủi ro.',
    capabilities: [
      'Thiết kế kho dữ liệu tập trung (Data Warehouse / Lakehouse) mở rộng linh hoạt',
      'Hệ thống BI Dashboard thời gian thực cho CEO, CFO và khối vận hành',
      'Mô hình dự báo tồn kho, sản lượng, doanh thu và cảnh báo bất thường sớm',
    ],
    deliverables: [
      'Kiến trúc Data Pipeline tự động hóa',
      'Bộ báo cáo điều hành & chỉ số KPI lõi',
      'Mô hình dự báo kiểm chứng trên dữ liệu thật',
    ],
    metricValue: '3.2x',
    metricLabel: 'Tốc độ tổng hợp báo cáo điều hành đa chi nhánh',
  },
  {
    id: 'ha-tang',
    index: '/0.4',
    code: 'SOVEREIGN INFRA',
    title: 'Tư vấn Chuyển đổi số & Hạ tầng Bảo mật',
    summary:
      'Lộ trình chuyển đổi số tổng thể, triển khai On-Premise / Private Cloud và tích hợp hệ thống sẵn có.',
    details:
      'Đảm bảo doanh nghiệp làm chủ hoàn toàn dữ liệu nhạy cảm. Long Sơn xây dựng hạ tầng bảo mật nhiều lớp, tích hợp liền mạch với SAP, Oracle, MISA và các phần mềm hiện hữu mà không gây gián đoạn.',
    capabilities: [
      'Đánh giá mức độ trưởng thành số & xây dựng lộ trình đầu tư theo giai đoạn',
      'Triển khai hạ tầng AI/Data độc lập trên On-Premise hoặc Private Cloud',
      'Tích hợp API hai chiều, mã hóa AES-256 và nhật ký kiểm toán toàn phần',
    ],
    deliverables: [
      'Báo cáo chẩn đoán & Lộ trình DX 12–24 tháng',
      'Hạ tầng Private Cloud / On-Premise chuẩn ISO',
      'Cam kết SLA 99.95% & đội ngũ hỗ trợ kỹ thuật',
    ],
    metricValue: '100%',
    metricLabel: 'Chủ quyền dữ liệu thuộc về doanh nghiệp',
  },
];

export const EDITORIAL_PILLARS: EditorialPillar[] = [
  {
    id: 'sovereignty',
    counter: '01 / 04',
    tag: 'NGUYÊN TẮC CỐT LÕI',
    title: 'AI phải kiểm chứng được, không phải hộp đen.',
    description:
      'Mọi câu trả lời, đề xuất hay thao tác tự động từ hệ thống Long Sơn đều gắn kèm nguồn gốc dữ liệu, lý do suy luận và ngưỡng tin cậy rõ ràng để con người luôn nắm quyền kiểm soát cuối cùng.',
    accentBg: 'bg-terracotta',
    meta: 'DETERMINISTIC GOVERNANCE · AUDITABLE AI',
    artType: 'concentric',
  },
  {
    id: 'foundation',
    counter: '02 / 04',
    tag: 'KIẾN TRÚC SỐ HÓA',
    title: 'Dữ liệu sạch trước khi nói đến trí tuệ nhân tạo.',
    description:
      'Một mô hình AI mạnh đến đâu cũng thất bại trên nền dữ liệu rời rạc. Chúng tôi luôn bắt đầu từ chuẩn hóa cấu trúc dữ liệu, số hóa chứng từ và làm sạch luồng thông tin ngay tại nguồn phát sinh.',
    accentBg: 'bg-slateBlock',
    meta: 'DATA READINESS · STRUCTURED PIPELINES',
    artType: 'strata',
  },
  {
    id: 'integration',
    counter: '03 / 04',
    tag: 'TÍCH HỢP THỰC CHIẾN',
    title: 'Hòa vào hệ thống hiện hữu, không đập bỏ làm lại.',
    description:
      'Doanh nghiệp không thể dừng vận hành để chờ chuyển đổi số. Kiến trúc mô-đun của Long Sơn kết nối từng phần vào ERP, kế toán và kho vận đang chạy, tạo ra hiệu quả đo đếm được ngay từ quý đầu.',
    accentBg: 'bg-sageBlock',
    meta: 'MODULAR DEPLOYMENT · ZERO DOWNTIME',
    artType: 'compass',
  },
  {
    id: 'velocity',
    counter: '04 / 04',
    tag: 'ĐỒNG HÀNH DÀI HẠN',
    title: 'Chuyển giao tri thức để đội ngũ của bạn làm chủ.',
    description:
      'Thành công của một dự án công nghệ không nằm ở ngày nghiệm thu, mà ở việc đội ngũ nội bộ tự tin vận hành và mở rộng. Long Sơn đào tạo, bàn giao kiến trúc và đồng hành tối ưu lâu dài.',
    accentBg: 'bg-obsidianSoft',
    meta: 'KNOWLEDGE TRANSFER · LONG-TERM SCALE',
    artType: 'lattice',
  },
];

export const INDUSTRY_CASES: IndustryCase[] = [
  {
    id: 'manufacturing',
    category: 'Sản xuất',
    label: 'Sản xuất & Nhà máy',
    sectorCode: 'CASE · 01',
    clientType: 'Tập đoàn Sản xuất Công nghiệp · 4 Nhà máy',
    year: '2026',
    headline: 'Tự động hóa kiểm tra chất lượng và điều độ sản xuất theo thời gian thực.',
    challenge:
      'Dữ liệu dây chuyền, bảo trì thiết bị và nhật ký kiểm định nằm rải rác trên bảng tính giấy khiến việc phát hiện lỗi sản phẩm và lập kế hoạch nguyên vật liệu luôn bị trễ nhịp.',
    architecture:
      'Kết nối cảm biến IoT & camera dây chuyền vào lõi Computer Vision của Long Sơn, đồng bộ trực tiếp lệnh sản xuất và cảnh báo bảo trì dự đoán về trung tâm điều hành.',
    metrics: [
      { value: 42, prefix: '-', suffix: '%', label: 'Thời gian dừng máy ngoài kế hoạch' },
      { value: 99, suffix: '.4%', label: 'Độ chính xác phát hiện lỗi ngoại quan' },
      { value: 18, prefix: '+', suffix: '%', label: 'Hiệu suất sử dụng thiết bị (OEE)' },
    ],
    pipelineNodes: ['Cảm biến & Camera', 'Lõi Vision AI', 'Dự báo bảo trì', 'Hệ thống MES/ERP'],
  },
  {
    id: 'finance',
    category: 'Tài chính',
    label: 'Tài chính & Doanh nghiệp',
    sectorCode: 'CASE · 02',
    clientType: 'Khối Tài chính & Kế toán Tập đoàn',
    year: '2026',
    headline: 'Số hóa chứng từ, đối soát hợp đồng và trợ lý phân tích rủi ro tức thời.',
    challenge:
      'Hàng nghìn hóa đơn, hợp đồng và hồ sơ thẩm định mỗi tháng tiêu tốn hàng trăm giờ kiểm tra thủ công, tiềm ẩn sai sót và kéo dài chu kỳ phê duyệt.',
    architecture:
      'Triển khai hệ thống IDP nhận diện tiếng Việt chuyên sâu kết hợp Enterprise RAG nội bộ trên Private Cloud, tự động bóc tách điều khoản bất thường và đối chiếu dữ liệu kế toán.',
    metrics: [
      { value: 76, prefix: '-', suffix: '%', label: 'Thời gian thẩm định & nhập liệu hồ sơ' },
      { value: 12, suffix: ' giây', label: 'Thời gian rà soát hợp đồng 50 trang' },
      { value: 100, suffix: '%', label: 'Dữ liệu xử lý khép kín nội bộ' },
    ],
    pipelineNodes: ['Hồ sơ & Chứng từ', 'OCR Tiếng Việt', 'Đối soát AI', 'Phê duyệt & Lưu trữ'],
  },
  {
    id: 'logistics',
    category: 'Logistics',
    label: 'Logistics & Chuỗi cung ứng',
    sectorCode: 'CASE · 03',
    clientType: 'Doanh nghiệp Kho vận & Phân phối Toàn quốc',
    year: '2025',
    headline: 'Tối ưu tuyến vận chuyển, dự báo tồn kho và số hóa toàn bộ vận đơn.',
    challenge:
      'Biến động nhu cầu theo mùa vụ và chứng từ giao nhận đa định dạng làm tăng chi phí vận tải rỗng và gây lệch tồn kho giữa 18 kho vùng.',
    architecture:
      'Xây dựng nền tảng dữ liệu chuỗi cung ứng tập trung kết hợp mô hình dự báo nhu cầu và thuật toán tối ưu điều phối đội xe theo thời gian thực.',
    metrics: [
      { value: 24, prefix: '-', suffix: '%', label: 'Chi phí vận chuyển trên mỗi đơn hàng' },
      { value: 3, suffix: '.5x', label: 'Tốc độ đối soát vận đơn đa chi nhánh' },
      { value: 31, prefix: '-', suffix: '%', label: 'Tỷ lệ hàng tồn kho quá hạn' },
    ],
    pipelineNodes: ['Vận đơn & GPS', 'Chuẩn hóa dữ liệu', 'Tối ưu điều phối', 'Bảng điều khiển kho'],
  },
  {
    id: 'public',
    category: 'Hành chính & Y tế',
    label: 'Hành chính & Y tế',
    sectorCode: 'CASE · 04',
    clientType: 'Hệ thống Bệnh viện & Khối Hành chính Công',
    year: '2025',
    headline: 'Số hóa kho lưu trữ, tra cứu văn bản thông minh và hỗ trợ điều hành.',
    challenge:
      'Khối lượng văn bản, hồ sơ lịch sử đồ sộ lưu trữ ở nhiều định dạng cũ gây khó khăn khi tra cứu, tổng hợp báo cáo và phục vụ người dân, bệnh nhân.',
    architecture:
      'Số hóa hàng loạt tài liệu cũ bằng mô hình nhận diện chữ viết chính xác cao, xây dựng công cụ tra cứu ngữ nghĩa bảo mật cao theo phân cấp thẩm quyền.',
    metrics: [
      { value: 85, prefix: '-', suffix: '%', label: 'Thời gian tìm kiếm & trích xuất hồ sơ' },
      { value: 24, suffix: '/7', label: 'Trợ lý giải đáp thủ tục chuẩn hóa' },
      { value: 0, suffix: ' rò rỉ', label: 'Tuân thủ tuyệt đối phân quyền mật' },
    ],
    pipelineNodes: ['Kho lưu trữ giấy', 'Số hóa & Phân loại', 'Tra cứu ngữ nghĩa', 'Cổng dịch vụ số'],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    step: '01',
    duration: 'Tuần 1 – 2',
    title: 'Khảo sát & Đánh giá Mức độ Sẵn sàng',
    description:
      'Đánh giá hiện trạng dữ liệu, quy trình vận hành và các điểm nghẽn chi phí lớn nhất để xác định bài toán mang lại hiệu quả nhanh và rõ ràng nhất.',
    deliverable: 'Báo cáo chẩn đoán & Lộ trình ưu tiên',
  },
  {
    step: '02',
    duration: 'Tuần 3 – 5',
    title: 'Thiết kế Kiến trúc & Nguyên mẫu (PoC)',
    description:
      'Xây dựng kiến trúc dữ liệu, chuẩn bảo mật và phiên bản chạy thử nghiệm trực tiếp trên tập dữ liệu thực tế của doanh nghiệp để kiểm chứng độ chính xác.',
    deliverable: 'Kiến trúc kỹ thuật & Bản PoC đo đếm được',
  },
  {
    step: '03',
    duration: 'Tuần 6 – 12',
    title: 'Phát triển, Huấn luyện & Tích hợp',
    description:
      'Triển khai hệ thống lõi, tinh chỉnh mô hình AI theo ngôn ngữ nghiệp vụ riêng và tích hợp hai chiều với phần mềm ERP/CRM hiện có.',
    deliverable: 'Hệ thống vận hành chính thức (Production)',
  },
  {
    step: '04',
    duration: 'Liên tục',
    title: 'Vận hành, Đào tạo & Mở rộng Quy mô',
    description:
      'Đào tạo đội ngũ vận hành nội bộ, thiết lập giám sát hiệu năng tự động và tiếp tục mở rộng các mô-đun số hóa sang toàn bộ tổ chức.',
    deliverable: 'Chuyển giao làm chủ & SLA đồng hành',
  },
];

export const INFRA_SPECS = [
  {
    code: 'SPEC · 01',
    label: 'Chủ quyền dữ liệu',
    value: '100% On-Premise / Private Cloud',
    note: 'Dữ liệu doanh nghiệp không bao giờ được dùng để huấn luyện mô hình công cộng.',
  },
  {
    code: 'SPEC · 02',
    label: 'Hiệu năng & Độ sẵn sàng',
    value: '99.95% Uptime · < 350ms',
    note: 'Kiến trúc dự phòng đa nút, giám sát độ trễ và cảnh báo sự cố theo thời gian thực.',
  },
  {
    code: 'SPEC · 03',
    label: 'Khả năng kết nối',
    value: 'REST · GraphQL · Webhook · ERP',
    note: 'Tương thích chuẩn mở với SAP, Oracle, Microsoft 365, Base, MISA và hệ thống nội bộ.',
  },
  {
    code: 'SPEC · 04',
    label: 'Kiểm soát & Tuân thủ',
    value: 'RBAC · Mã hóa AES-256 · Audit Log',
    note: 'Phân quyền chi tiết tới từng nhóm tài liệu, lưu vết đầy đủ mọi truy vấn và phê duyệt.',
  },
];

export const ABOUT_VALUES = [
  {
    index: '/0.1',
    title: 'Kỹ thuật chính xác trước khẩu hiệu',
    description:
      'Chúng tôi đo giá trị của công nghệ bằng thời gian tiết kiệm được, tỷ lệ sai sót giảm xuống và sự ổn định của hệ thống sau 12 tháng vận hành.',
  },
  {
    index: '/0.2',
    title: 'Hiểu sâu nghiệp vụ doanh nghiệp Việt',
    description:
      'Từ đặc thù hóa đơn chứng từ, quy trình kế toán – phê duyệt nhiều tầng cho tới tiếng Việt chuyên ngành, mọi giải pháp đều được thiết kế sát thực tế bản địa.',
  },
  {
    index: '/0.3',
    title: 'Minh bạch và kiểm soát tuyệt đối',
    description:
      'Không giấu thuật toán sau lời hứa mơ hồ. Khách hàng nắm rõ kiến trúc dữ liệu, chi phí hạ tầng và toàn quyền sở hữu dữ liệu của mình.',
  },
  {
    index: '/0.4',
    title: 'Đồng hành tới khi đội ngũ làm chủ',
    description:
      'Long Sơn không bàn giao một hệ thống đóng kín rồi rời đi. Chúng tôi đào tạo đội ngũ công nghệ nội bộ để doanh nghiệp chủ động phát triển dài hạn.',
  },
];
