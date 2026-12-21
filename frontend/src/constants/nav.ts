import type { HeroSlide } from '@/types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'phan-mem-ai',
    counter: '01 / 06',
    tag: 'PHẦN MỀM & TRÍ TUỆ NHÂN TẠO',
    title: 'Giải pháp Phần mềm & Ứng dụng AI',
    description:
      'Phát triển phần mềm chuyên dụng, trợ lý tri thức nội bộ (RAG) và tự động hóa xử lý tài liệu bằng AI.',
    image: '/images/services/01-ai-software.webp',
  },
  {
    id: 'may-chu-mang',
    counter: '02 / 06',
    tag: 'MÁY CHỦ & HẠ TẦNG MẠNG',
    title: 'Máy tính, Máy chủ & Mạng tổng thể',
    description:
      'Cung cấp phần cứng chính hãng, thiết kế trung tâm dữ liệu nội bộ và hệ thống mạng LAN/WAN ổn định cao.',
    image: '/images/services/02-server-network.webp',
  },
  {
    id: 'chuyen-doi-so',
    counter: '03 / 06',
    tag: 'CHUYỂN ĐỔI SỐ',
    title: 'Chuyển đổi số Doanh nghiệp & Tổ chức',
    description:
      'Chuẩn hóa dữ liệu lõi, số hóa quy trình phê duyệt và xây dựng hệ thống báo cáo điều hành tập trung.',
    image: '/images/services/03-digital-transformation.webp',
  },
  {
    id: 'ai-camera',
    counter: '04 / 06',
    tag: 'CAMERA IP & AI CAMERA',
    title: 'Hệ thống Giám sát Thông minh 24/7',
    description:
      'Triển khai camera IP/AI độ phân giải cao, nhận diện khuôn mặt, biển số (ANPR) và cảnh báo an ninh tức thời.',
    image: '/images/services/04-ai-camera.webp',
  },
  {
    id: 'giao-thong-its',
    counter: '05 / 06',
    tag: 'GIAO THÔNG THÔNG MINH (ITS)',
    title: 'Giải pháp Giao thông Thông minh ITS',
    description:
      'Giám sát lưu lượng, phân loại phương tiện, phát hiện vi phạm và hỗ trợ trung tâm điều hành giao thông đô thị.',
    image: '/images/services/05-smart-traffic-its.webp',
  },
  {
    id: 'an-toan-bao-mat',
    counter: '06 / 06',
    tag: 'AN TOÀN BẢO MẬT HỆ THỐNG',
    title: 'Bảo mật Đa lớp & An ninh Hệ thống',
    description:
      'Tường lửa thế hệ mới (NGFW), kiến trúc Zero-Trust và sao lưu phục hồi dữ liệu chống tấn công mạng.',
    image: '/images/services/06-cybersecurity.webp',
  },
];

export const SERVICE_NAV_ITEMS = [
  {
    id: 'phan-mem-ai',
    num: '01',
    shortLabel: 'Phần mềm & AI',
    summary: 'Phát triển phần mềm chuyên dụng, trợ lý tri thức nội bộ và ứng dụng AI.',
  },
  {
    id: 'may-chu-mang',
    num: '02',
    shortLabel: 'Máy chủ & Mạng',
    summary: 'Cung cấp thiết bị phần cứng chính hãng và hạ tầng mạng doanh nghiệp ổn định cao.',
  },
  {
    id: 'chuyen-doi-so',
    num: '03',
    shortLabel: 'Chuyển đổi số',
    summary: 'Chuẩn hóa dữ liệu lõi, số hóa quy trình phê duyệt và báo cáo điều hành tập trung.',
  },
  {
    id: 'ai-camera',
    num: '04',
    shortLabel: 'Camera IP & AI',
    summary: 'Hệ thống giám sát độ phân giải cao tích hợp phân tích hình ảnh AI 24/7.',
  },
  {
    id: 'giao-thong-its',
    num: '05',
    shortLabel: 'Giao thông ITS',
    summary: 'Giám sát lưu lượng, phát hiện vi phạm và hỗ trợ điều hành giao thông thông minh.',
  },
  {
    id: 'an-toan-bao-mat',
    num: '06',
    shortLabel: 'An toàn Bảo mật',
    summary: 'Bảo vệ hạ tầng CNTT, mạng nội bộ và dữ liệu nhạy cảm đa lớp.',
  },
] as const;

export interface SearchIndexItem {
  group: 'Dịch vụ' | 'Dự án' | 'Tin tức';
  title: string;
  href: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchIndexItem[] = [
  ...SERVICE_NAV_ITEMS.map((s) => ({
    group: 'Dịch vụ' as const,
    title: `${s.num} · ${s.shortLabel}`,
    href: `/dich-vu/${s.id}`,
    keywords: `${s.shortLabel} ${s.summary}`.toLowerCase(),
  })),
  {
    group: 'Dự án',
    title: 'Hệ thống Số hóa Chứng từ & Trợ lý AI Tri thức Nội bộ',
    href: '/du-an/ai-ocr-rag',
    keywords: 'ai phần mềm ocr rag on-premise chứng từ trợ lý',
  },
  {
    group: 'Dự án',
    title: 'Hạ tầng Máy chủ & Mạng Tổng thể Doanh nghiệp Đa chi nhánh',
    href: '/du-an/ha-tang-mang-da-chi-nhanh',
    keywords: 'máy chủ mạng rack server core switch ha',
  },
  {
    group: 'Dự án',
    title: 'Hệ thống AI Camera Nhận diện Biển số & Kiểm soát An ninh',
    href: '/du-an/ai-camera-kcn',
    keywords: 'ai camera anpr biển số vms khu công nghiệp',
  },
  {
    group: 'Dự án',
    title: 'Giải pháp Giám sát Lưu lượng & Giao thông Thông minh (ITS)',
    href: '/du-an/giao-thong-its',
    keywords: 'giao thông its computer vision lưu lượng',
  },
  {
    group: 'Dự án',
    title: 'Nền tảng Chuyển đổi số Quy trình Vận hành & Phê duyệt',
    href: '/du-an/chuyen-doi-so-quy-trinh',
    keywords: 'chuyển đổi số bpm bi dashboard erp',
  },
  {
    group: 'Dự án',
    title: 'Kiến trúc Tường lửa Đa lớp & Sao lưu Chống Ransomware',
    href: '/du-an/bao-mat-zero-trust',
    keywords: 'bảo mật ngfw firewall zero-trust ransomware backup',
  },
  {
    group: 'Tin tức',
    title: 'Ứng dụng Enterprise RAG On-Premise: Khai thác tri thức nội bộ an toàn',
    href: '/tin-tuc/ung-dung-enterprise-rag-on-premise-cho-doanh-nghiep',
    keywords: 'trí tuệ nhân tạo enterprise rag on-premise bảo mật dữ liệu',
  },
  {
    group: 'Tin tức',
    title: 'AI Edge trên Camera IP và vai trò trong hệ thống Giao thông Thông minh (ITS)',
    href: '/tin-tuc/xu-huong-ai-camera-va-giao-thong-thong-minh-its',
    keywords: 'ai camera edge anpr giao thông its',
  },
  {
    group: 'Tin tức',
    title: 'Phòng thủ Ransomware hiệu quả với Zero-Trust và Sao lưu bất biến',
    href: '/tin-tuc/kien-truc-zero-trust-va-sao-luu-bat-bien-chong-ransomware',
    keywords: 'an toàn bảo mật zero-trust ngfw ransomware backup',
  },
];
