'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { EDITORIAL_EASE } from '@/lib/motion';

const SERVICE_OPTIONS = [
  'Trí tuệ Nhân tạo (AI Agent / RAG / OCR)',
  'Số hóa quy trình & ERP / CRM',
  'Nền tảng Dữ liệu & Dự báo',
  'Tư vấn Chuyển đổi số & Hạ tầng On-Premise',
];

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([SERVICE_OPTIONS[0]]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          company,
          email,
          phone,
          services: selectedServices,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(data.error || 'Không thể gửi yêu cầu. Vui lòng thử lại.');
        return;
      }

      setReferenceId(data.referenceId);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Lỗi kết nối tới máy chủ. Vui lòng thử lại sau ít phút.');
    }
  };

  return (
    <PageTransition>
      <section className="pt-36 pb-24 editorial-grid-bg">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Left Column: Direct Coordinates */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-5">
                LIÊN HỆ & ĐẶT LỊCH TƯ VẤN
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] tracking-[-0.025em] text-ink">
                Bắt đầu từ một buổi{' '}
                <span className="italic text-inkMuted">khảo sát kỹ thuật thực chất.</span>
              </h1>
              <p className="mt-6 text-[15.5px] leading-[1.75] text-inkMuted font-light">
                Đội ngũ kiến trúc sư giải pháp của Long Sơn sẽ phản hồi trong vòng 24 giờ
                làm việc để trao đổi trực tiếp về bài toán dữ liệu, quy trình số hóa và khả
                năng ứng dụng AI tại doanh nghiệp bạn.
              </p>

              <div className="mt-12 pt-8 border-t border-hairline space-y-6 text-sm">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-1">
                    EMAIL DOANH NGHIỆP
                  </p>
                  <p className="text-ink font-medium">contact@longson.vn</p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-1">
                    ĐƯỜNG DÂY NÓNG TƯ VẤN
                  </p>
                  <p className="text-ink font-medium">024 3999 8868 · 028 3888 6699</p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-1">
                    VĂN PHÒNG TRIỂN KHAI
                  </p>
                  <p className="text-inkMuted leading-relaxed">
                    Hà Nội: Khu vực Cầu Giấy, TP. Hà Nội
                    <br />
                    TP. Hồ Chí Minh: Quận 1, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Consultation Form */}
            <div className="lg:col-span-7">
              <div className="bg-paper border border-ink p-8 sm:p-12">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                      className="py-10"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
                        ĐÃ TIẾP NHẬN YÊU CẦU · {referenceId}
                      </span>
                      <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-ink">
                        Cảm ơn {fullName}.
                      </h2>
                      <p className="mt-4 text-[15px] leading-[1.75] text-inkMuted max-w-[500px]">
                        Thông tin dự án của <strong className="text-ink">{company}</strong> đã
                        được ghi nhận với mã tham chiếu{' '}
                        <span className="font-mono text-ink">{referenceId}</span>. Chuyên gia
                        kiến trúc của Long Sơn sẽ liên hệ lại qua email{' '}
                        <span className="text-ink">{email}</span> trong vòng 24 giờ làm việc.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle');
                          setFullName('');
                          setCompany('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink border-b border-ink pb-1 hover:text-terracotta hover:border-terracotta transition-colors"
                      >
                        <span>Gửi yêu cầu khác</span>
                        <span>→</span>
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-6"
                    >
                      <div className="pb-4 border-b border-hairline flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-inkMuted">
                          BIỂU MẪU ĐẶT LỊCH KHẢO SÁT
                        </span>
                        <span className="font-mono text-[11px] text-inkSubtle">
                          POST /api/contact
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-2"
                          >
                            Họ và tên *
                          </label>
                          <input
                            id="fullName"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Nguyễn Minh Quân"
                            className="w-full bg-paperAlt/60 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-inkSubtle focus:outline-none focus:border-ink transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="company"
                            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-2"
                          >
                            Doanh nghiệp / Tổ chức *
                          </label>
                          <input
                            id="company"
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Công ty Cổ phần..."
                            className="w-full bg-paperAlt/60 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-inkSubtle focus:outline-none focus:border-ink transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="email"
                            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-2"
                          >
                            Email công việc *
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="quan.nguyen@doanhnghiep.vn"
                            className="w-full bg-paperAlt/60 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-inkSubtle focus:outline-none focus:border-ink transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-2"
                          >
                            Số điện thoại *
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0912 345 678"
                            className="w-full bg-paperAlt/60 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-inkSubtle focus:outline-none focus:border-ink transition-colors"
                          />
                        </div>
                      </div>

                      {/* Multi-select Service Chips */}
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-3">
                          Lĩnh vực quan tâm
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {SERVICE_OPTIONS.map((service) => {
                            const active = selectedServices.includes(service);
                            return (
                              <button
                                key={service}
                                type="button"
                                onClick={() => toggleService(service)}
                                className={`px-3.5 py-2 text-xs border transition-colors ${
                                  active
                                    ? 'bg-ink text-paper border-ink'
                                    : 'bg-paperAlt/50 text-inkMuted border-hairline hover:border-ink'
                                }`}
                              >
                                {service}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-inkMuted mb-2"
                        >
                          Mô tả ngắn bài toán hoặc mục tiêu *
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Ví dụ: Chúng tôi muốn số hóa quy trình duyệt hợp đồng và xây dựng trợ lý AI tra cứu tài liệu nội bộ cho 300 nhân sự..."
                          className="w-full bg-paperAlt/60 border border-hairline px-4 py-3 text-sm text-ink placeholder:text-inkSubtle focus:outline-none focus:border-ink transition-colors resize-y"
                        />
                      </div>

                      {status === 'error' && (
                        <p className="text-xs font-mono text-terracotta bg-terracotta/10 border border-terracotta/30 px-4 py-3">
                          {errorMsg}
                        </p>
                      )}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs text-inkSubtle">
                          Thông tin của bạn được bảo mật tuyệt đối theo NDA tiêu chuẩn.
                        </p>
                        <button
                          type="submit"
                          disabled={status === 'submitting'}
                          className="inline-flex items-center justify-center gap-3 bg-ink text-paper px-8 py-4 text-sm font-medium hover:bg-obsidianSoft disabled:opacity-60 transition-colors shrink-0"
                        >
                          <span>
                            {status === 'submitting' ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tư vấn'}
                          </span>
                          <span>→</span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
