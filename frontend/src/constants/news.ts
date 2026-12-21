import type { NewsArticle } from '@/types';

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'ung-dung-enterprise-rag-on-premise-cho-doanh-nghiep',
    category: 'Trí tuệ Nhân tạo',
    date: '2026-11-15',
    title: 'Ứng dụng Enterprise RAG On-Premise: Khai thác tri thức nội bộ an toàn',
    summary:
      'Cách doanh nghiệp triển khai trợ lý AI tra cứu hợp đồng, quy trình và văn bản pháp chế ngay trên hạ tầng máy chủ nội bộ mà không rò rỉ dữ liệu.',
    content: [
      'Nhiều doanh nghiệp sở hữu hàng chục nghìn trang quy trình, hợp đồng và hồ sơ kỹ thuật nhưng nhân sự vẫn mất nhiều giờ tìm kiếm thủ công mỗi tuần.',
      'Kiến trúc Enterprise RAG (Retrieval-Augmented Generation) kết hợp mô hình ngôn ngữ triển khai On-Premise giúp tra cứu tức thời theo ngữ nghĩa và luôn đính kèm trích dẫn tài liệu gốc.',
      'LONGSON INVEST đồng bộ từ phần cứng máy chủ GPU, phân quyền tài liệu theo phòng ban đến giao diện hỏi đáp thân thiện cho đội ngũ vận hành.',
    ],
    tags: ['Enterprise RAG', 'On-Premise AI', 'Bảo mật dữ liệu'],
  },
  {
    slug: 'xu-huong-ai-camera-va-giao-thong-thong-minh-its',
    category: 'AI Camera & ITS',
    date: '2026-10-28',
    title: 'AI Edge trên Camera IP và vai trò trong hệ thống Giao thông Thông minh (ITS)',
    summary:
      'Xử lý thị giác máy tính trực tiếp tại biên giúp giảm tải băng thông truyền dẫn, tăng tốc độ nhận diện biển số (ANPR) và cảnh báo sự cố theo thời gian thực.',
    content: [
      'Thay vì truyền toàn bộ luồng video thô về trung tâm xử lý, các hệ thống AI Camera thế hệ mới tích hợp NPU biên cho phép phát hiện đối tượng và biển số ngay tại hiện trường.',
      'Trong bài toán Giao thông Thông minh (ITS), kiến trúc xử lý biên kết hợp trung tâm điều hành giúp đo đếm lưu lượng chính xác, phát hiện dừng đỗ sai quy định và cảnh báo ùn tắc sớm.',
      'Đội ngũ kỹ sư Long Sơn thiết kế trọn gói từ tủ thiết bị hiện trường, truyền dẫn quang đến phần mềm phân tích và bản đồ giám sát.',
    ],
    tags: ['AI Edge', 'ANPR', 'Giao thông ITS'],
  },
  {
    slug: 'kien-truc-zero-trust-va-sao-luu-bat-bien-chong-ransomware',
    category: 'An toàn Bảo mật',
    date: '2026-10-10',
    title: 'Phòng thủ Ransomware hiệu quả với Zero-Trust và Sao lưu bất biến',
    summary:
      'Kết hợp tường lửa đa lớp NGFW, phân đoạn mạng nội bộ và bản sao lưu không thể chỉnh sửa giúp doanh nghiệp duy trì hoạt động liên tục trước mã độc tống tiền.',
    content: [
      'Các cuộc tấn công Ransomware hiện đại thường xâm nhập qua thiết bị đầu cuối rồi di chuyển ngang trong mạng nội bộ nhằm mã hóa cả máy chủ dữ liệu lẫn bản backup thông thường.',
      'Mô hình Zero-Trust giới hạn phạm vi truy cập tối thiểu giữa các phân vùng mạng, trong khi Immutable Backup đảm bảo luôn có bản dữ liệu sạch để khôi phục nhanh chóng.',
      'LONGSON INVEST cung cấp dịch vụ đánh giá lỗ hổng, tái cấu trúc tường lửa và thiết kế kế hoạch khôi phục sau thảm họa (DR) phù hợp quy mô từng doanh nghiệp.',
    ],
    tags: ['Zero-Trust', 'NGFW', 'Immutable Backup'],
  },
];
