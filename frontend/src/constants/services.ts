import type { CoreService, ProcessStep } from '@/types';

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'phan-mem-ai',
    num: '01',
    code: 'SOFTWARE & AI',
    shortLabel: 'Phần mềm & AI',
    title: 'Cung cấp giải pháp Phần mềm & Trí tuệ nhân tạo (AI)',
    summary:
      'Phát triển phần mềm chuyên dụng, trợ lý tri thức nội bộ và ứng dụng AI tự động hóa quy trình nghiệp vụ.',
    overview:
      'Long Sơn xây dựng các hệ thống phần mềm may đo và ứng dụng Trí tuệ Nhân tạo gắn trực tiếp vào quy trình làm việc hàng ngày của doanh nghiệp — giúp tự động hóa nhập liệu, tra cứu tri thức nội bộ chính xác và hỗ trợ ra quyết định nhanh.',
    image: '/images/services/01-ai-software.webp',
    bullets: [
      'Phần mềm quản trị may đo theo đặc thù vận hành doanh nghiệp',
      'Trích xuất & số hóa tài liệu tiếng Việt tự động (OCR / IDP)',
      'Trợ lý AI nội bộ (Enterprise RAG) hỗ trợ tra cứu văn bản, hợp đồng',
      'Tích hợp API kết nối mượt với phần mềm kế toán, ERP hiện có',
    ],
    benefits: [
      {
        title: 'Giảm 60%+ thời gian xử lý thủ công',
        detail:
          'Tự động bóc tách chứng từ, hợp đồng và tổng hợp báo cáo thay cho thao tác nhập liệu lặp lại.',
      },
      {
        title: 'Trích dẫn nguồn minh bạch',
        detail:
          'Mọi câu trả lời của trợ lý AI nội bộ đều gắn kèm tài liệu gốc để kiểm chứng rõ ràng.',
      },
      {
        title: 'Triển khai an toàn nội bộ',
        detail:
          'Hỗ trợ vận hành hoàn toàn trên máy chủ doanh nghiệp, không đẩy dữ liệu nhạy cảm ra bên ngoài.',
      },
    ],
    tags: ['Python', 'LLM / RAG', 'OCR Tiếng Việt', 'Next.js'],
  },
  {
    id: 'may-chu-mang',
    num: '02',
    code: 'IT INFRASTRUCTURE',
    shortLabel: 'Máy chủ & Mạng',
    title: 'Máy tính, Máy chủ, Thiết bị mạng & Mạng tổng thể',
    summary:
      'Cung cấp thiết bị phần cứng chính hãng và thiết kế, triển khai hạ tầng mạng doanh nghiệp ổn định cao.',
    overview:
      'Chúng tôi tư vấn cấu hình, cung cấp thiết bị phần cứng chính hãng và thi công hạ tầng mạng LAN/WAN đồng bộ — đảm bảo băng thông cao, dự phòng sự cố chủ động và sẵn sàng mở rộng cho doanh nghiệp đa chi nhánh.',
    image: '/images/services/02-server-network.webp',
    bullets: [
      'Cung cấp máy tính, máy trạm, máy chủ Rack/Tower và thiết bị lưu trữ',
      'Thiết kế hệ thống mạng LAN/WAN, Core Switch và Wi-Fi chuyên dụng',
      'Kiến trúc dự phòng nóng (HA) đảm bảo kết nối liên tục đa chi nhánh',
      'Chuẩn hóa tủ rack, sơ đồ đấu nối và hệ thống giám sát mạng 24/7',
    ],
    benefits: [
      {
        title: 'Độ sẵn sàng cao 99.95%',
        detail:
          'Thiết kế dự phòng đa lớp giảm thiểu tối đa thời gian gián đoạn hệ thống vận hành.',
      },
      {
        title: 'Thiết bị chính hãng đồng bộ',
        detail:
          'Tư vấn đúng cấu hình theo tải thực tế, tránh đầu tư dư thừa và đảm bảo bảo hành chính hãng.',
      },
      {
        title: 'Dễ dàng mở rộng quy mô',
        detail:
          'Sẵn sàng nâng cấp băng thông, bổ sung chi nhánh hoặc kết nối phòng máy chủ mới.',
      },
    ],
    tags: ['Rack Server', 'Core Switch', 'LAN / WAN', 'Wi-Fi Enterprise'],
  },
  {
    id: 'chuyen-doi-so',
    num: '03',
    code: 'DIGITAL TRANSFORMATION',
    shortLabel: 'Chuyển đổi số',
    title: 'Chuyển đổi số Doanh nghiệp và Tổ chức',
    summary:
      'Chuẩn hóa nền tảng dữ liệu lõi, số hóa quy trình phê duyệt và xây dựng hệ thống báo cáo điều hành tập trung.',
    overview:
      'Long Sơn đồng hành cùng Ban Lãnh đạo tái cấu trúc quy trình vận hành theo hướng tinh gọn — hợp nhất dữ liệu rời rạc từ nhiều phòng ban thành một nguồn dữ liệu duy nhất phục vụ điều hành thời gian thực.',
    image: '/images/services/03-digital-transformation.webp',
    bullets: [
      'Khảo sát hiện trạng và xây dựng lộ trình chuyển đổi số thực chiến',
      'Số hóa quy trình hành chính, phê duyệt, kho vận và quản trị dự án',
      'Tích hợp dữ liệu đa nguồn lên bảng điều khiển (BI Dashboard) thời gian thực',
      'Đào tạo đội ngũ nội bộ làm chủ vận hành sau chuyển giao',
    ],
    benefits: [
      {
        title: 'Triển khai theo từng giai đoạn',
        detail:
          'Không gây xáo trộn hoạt động hiện tại, ưu tiên hạng mục mang lại hiệu quả nhanh trước.',
      },
      {
        title: 'Minh bạch số liệu điều hành',
        detail:
          'Lãnh đạo theo dõi tiến độ công việc, chi phí và KPI trực quan thay vì chờ tổng hợp thủ công.',
      },
      {
        title: 'Tối ưu chi phí vận hành',
        detail:
          'Cắt giảm giấy tờ, rút ngắn chu kỳ phê duyệt và giảm sai sót giữa các bộ phận.',
      },
    ],
    tags: ['ERP / BPM', 'Data Platform', 'BI Dashboard', 'API Integration'],
  },
  {
    id: 'ai-camera',
    num: '04',
    code: 'IP & AI CAMERA',
    shortLabel: 'Camera IP & AI',
    title: 'Hệ thống Camera IP & AI Camera',
    summary:
      'Triển khai hệ thống giám sát độ phân giải cao tích hợp phân tích hình ảnh AI và cảnh báo an ninh tức thời.',
    overview:
      'Giải pháp Camera IP và AI Camera của Long Sơn nâng cấp giám sát thụ động thành hệ thống an ninh chủ động — tự động nhận diện đối tượng, biển số xe và gửi cảnh báo tức thời tới trung tâm điều hành.',
    image: '/images/services/04-ai-camera.webp',
    bullets: [
      'Nhận diện khuôn mặt, nhận diện biển số (ANPR) và kiểm soát ra vào',
      'Phát hiện xâm nhập vùng cấm, cảnh báo bất thường theo thời gian thực',
      'Quản lý tập trung đa điểm cho tòa nhà, nhà máy và khu công nghiệp',
      'Lưu trữ thông minh, truy xuất nhanh sự kiện theo thời gian và đối tượng',
    ],
    benefits: [
      {
        title: 'Cảnh báo chủ động 24/7',
        detail:
          'Phát hiện sự cố ngay khi phát sinh thay vì chỉ xem lại hình ảnh sau khi đã xảy ra.',
      },
      {
        title: 'Độ chính xác nhận diện cao',
        detail:
          'Xử lý AI trực tiếp tại biên (Edge NPU) hoặc máy chủ trung tâm, hoạt động ổn định cả ban đêm.',
      },
      {
        title: 'Quản trị tập trung dễ dùng',
        detail:
          'Theo dõi hàng trăm điểm camera trên một giao diện duy nhất với phân quyền người xem rõ ràng.',
      },
    ],
    tags: ['IP Camera', 'AI Edge', 'ANPR', 'VMS 24/7'],
  },
  {
    id: 'giao-thong-its',
    num: '05',
    code: 'SMART TRAFFIC (ITS)',
    shortLabel: 'Giao thông ITS',
    title: 'Giải pháp Giao thông Thông minh (ITS)',
    summary:
      'Ứng dụng AI thị giác và cảm biến vào giám sát lưu lượng, phát hiện vi phạm và hỗ trợ điều hành giao thông.',
    overview:
      'Long Sơn thiết kế và tích hợp hệ thống Giao thông Thông minh (ITS) kết hợp camera chuyên dụng, cảm biến tuyến đường và phần mềm phân tích AI — giúp cơ quan quản lý nắm bắt tình trạng giao thông theo thời gian thực.',
    image: '/images/services/05-smart-traffic-its.webp',
    bullets: [
      'Đo đếm mật độ, phân loại phương tiện và giám sát lưu lượng theo tuyến',
      'Hệ thống camera phát hiện vi phạm, cảnh báo ùn tắc và sự cố giao thông',
      'Trung tâm điều hành ITS tích hợp bản đồ số và báo cáo thống kê tự động',
      'Thi công đồng bộ hạ tầng truyền dẫn quang, nguồn và tủ thiết bị hiện trường',
    ],
    benefits: [
      {
        title: 'Giám sát tuyến đường thời gian thực',
        detail:
          'Cập nhật liên tục lưu lượng và tốc độ di chuyển để điều tiết kịp thời tại các nút giao trọng điểm.',
      },
      {
        title: 'Dữ liệu chuẩn xác phục vụ điều hành',
        detail:
          'Tự động tổng hợp biểu đồ lưu lượng theo khung giờ, ngày lễ và phân loại phương tiện.',
      },
      {
        title: 'Thiết bị bền bỉ ngoài trời',
        detail:
          'Đáp ứng tiêu chuẩn chống bụi nước công nghiệp, vận hành ổn định trong điều kiện thời tiết khắc nghiệt.',
      },
    ],
    tags: ['ITS Center', 'Traffic AI', 'IoT Sensor', 'Map Telemetry'],
  },
  {
    id: 'an-toan-bao-mat',
    num: '06',
    code: 'CYBERSECURITY',
    shortLabel: 'An toàn Bảo mật',
    title: 'An toàn Bảo mật Hệ thống',
    summary:
      'Bảo vệ hạ tầng CNTT, mạng nội bộ và dữ liệu nhạy cảm trước tấn công mạng và nguy cơ gián đoạn.',
    overview:
      'Chúng tôi xây dựng kiến trúc phòng thủ đa lớp từ thiết bị đầu cuối, tường lửa mạng đến kho lưu trữ dự phòng — giúp doanh nghiệp chủ động ngăn chặn tấn công mã độc và duy trì tính liên tục của dữ liệu.',
    image: '/images/services/06-cybersecurity.webp',
    bullets: [
      'Triển khai tường lửa đa lớp (NGFW), phân đoạn mạng và mô hình Zero-Trust',
      'Giải pháp phòng chống mã độc Ransomware và sao lưu phục hồi dữ liệu (DR)',
      'Đánh giá lỗ hổng bảo mật, phân quyền truy cập và kiểm toán định kỳ',
      'Giám sát lưu lượng bất thường và ứng phó nhanh sự cố an ninh mạng',
    ],
    benefits: [
      {
        title: 'Phòng thủ đa lớp chủ động',
        detail:
          'Cô lập sớm nguy cơ xâm nhập, không để lây lan sang máy chủ lõi và dữ liệu kinh doanh.',
      },
      {
        title: 'Phục hồi nhanh khi có sự cố',
        detail:
          'Cơ chế sao lưu bất biến (Immutable Backup) giúp khôi phục hệ thống nhanh chóng trước Ransomware.',
      },
      {
        title: 'Tuân thủ chuẩn an toàn thông tin',
        detail:
          'Đầy đủ nhật ký kiểm toán (Audit Log) và phân quyền chi tiết đáp ứng yêu cầu quản trị doanh nghiệp.',
      },
    ],
    tags: ['NGFW Firewall', 'Zero-Trust', 'Backup & DR', 'Audit Log'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Khảo sát hiện trạng',
    description: 'Đánh giá hạ tầng CNTT, dữ liệu hiện có và mục tiêu đầu tư thực tế.',
  },
  {
    num: '02',
    title: 'Thiết kế giải pháp',
    description: 'Xây dựng kiến trúc hệ thống, cấu hình thiết bị và lộ trình triển khai.',
  },
  {
    num: '03',
    title: 'Cung cấp & Thi công',
    description:
      'Cung cấp thiết bị chính hãng, lắp đặt máy chủ, mạng và camera chuẩn kỹ thuật.',
  },
  {
    num: '04',
    title: 'Tích hợp Phần mềm & AI',
    description: 'Kết nối đồng bộ phần mềm, hiệu chỉnh mô hình AI và kiểm thử bảo mật.',
  },
  {
    num: '05',
    title: 'Bàn giao & Bảo trì 24/7',
    description: 'Đào tạo nhân sự vận hành và đồng hành hỗ trợ kỹ thuật dài hạn.',
    isFinal: true,
  },
];

export const AI_CAPABILITIES = [
  {
    code: '01 · ENTERPRISE RAG & CHATBOT',
    title: 'Trợ lý Tri thức & Chatbot Doanh nghiệp',
    description:
      'Tra cứu văn bản, quy định, hợp đồng nội bộ bằng tiếng Việt tự nhiên với trích dẫn nguồn minh bạch và phân quyền chặt chẽ.',
    tags: ['LLM', 'Vector DB', 'RAG', 'On-Premise'],
  },
  {
    code: '02 · OCR & IDP TIẾNG VIỆT',
    title: 'Số hóa & Bóc tách Tài liệu Tự động',
    description:
      'Nhận diện chữ in, bảng biểu, hóa đơn, hồ sơ pháp lý tiếng Việt với độ chính xác cao và đẩy thẳng dữ liệu vào ERP/CRM.',
    tags: ['OCR', 'Document AI', 'ERP API'],
  },
  {
    code: '03 · COMPUTER VISION & ANPR',
    title: 'Thị giác Máy tính cho An ninh & Nhà máy',
    description:
      'Nhận diện khuôn mặt, biển số xe, phát hiện xâm nhập vùng cấm và giám sát tuân thủ an toàn lao động theo thời gian thực.',
    tags: ['AI Camera', 'Edge NPU', 'ANPR'],
  },
  {
    code: '04 · SMART TRAFFIC (ITS)',
    title: 'Phân tích Giao thông Thông minh',
    description:
      'Đo đếm lưu lượng, phân loại phương tiện, phát hiện vi phạm và cảnh báo ùn tắc kết nối trực tiếp về trung tâm điều hành.',
    tags: ['Traffic AI', 'IoT Sensor', 'Telemetry'],
  },
];

export const TECH_STACK_PILLS = [
  'AI / Computer Vision',
  'Camera IP & ANPR',
  'Giao thông ITS',
  'Server & Network',
  'Cloud / On-Premise',
  'An toàn Bảo mật',
  'Chuyển đổi số',
  'Python / FastAPI / Next.js',
];

export const DEPLOYMENT_MODELS = [
  {
    code: '01 · ON-PREMISE',
    title: 'Triển khai nội bộ (On-Premise)',
    description:
      'Cài đặt hoàn toàn tại phòng máy chủ của doanh nghiệp hoặc cơ quan, đảm bảo kiểm soát vật lý và chủ quyền dữ liệu tuyệt đối.',
  },
  {
    code: '02 · PRIVATE CLOUD',
    title: 'Đám mây riêng biệt (Private Cloud)',
    description:
      'Hạ tầng đám mây biệt lập, mở rộng tài nguyên nhanh chóng và thuận tiện cho doanh nghiệp có nhiều chi nhánh, nhà máy.',
  },
  {
    code: '03 · HYBRID',
    title: 'Kiến trúc kết hợp (Hybrid)',
    description:
      'Giữ dữ liệu nhạy cảm và hệ thống lõi tại chỗ, đồng thời kết nối linh hoạt lớp giám sát từ xa và phân tích AI theo nhu cầu.',
  },
];
