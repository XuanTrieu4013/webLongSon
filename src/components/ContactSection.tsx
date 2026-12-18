'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, CORE_SERVICES } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';
import { ChevronRightIcon } from './NavIcons';

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    CORE_SERVICES[0].shortLabel,
  ]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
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
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7 bg-ice border border-iceBorder rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                  className="py-8 space-y-4"
                >
                  <span className="inline-block font-mono text-xs font-semibold bg-white border border-iceBorder text-tealBrand px-3 py-1 rounded-full">
                    ĐÃ TIẾP NHẬN · {referenceId}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-navy">
                    Cảm ơn {fullName} đã liên hệ!
                  </h3>
                  <p className="text-sm sm:text-base text-inkMuted leading-relaxed max-w-lg">
                    Yêu cầu tư vấn của <strong className="text-navy">{company}</strong> đã được
                    ghi nhận với mã tham chiếu{' '}
                    <span className="font-mono font-semibold text-navy">{referenceId}</span>.
                    Đội ngũ kỹ sư Long Sơn sẽ phản hồi qua{' '}
                    <span className="font-semibold text-navy">{email}</span> trong 24 giờ làm
                    việc.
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
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-tealBrand hover:text-navy pt-2"
                  >
                    <span>Gửi thêm yêu cầu khác</span>
                    <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                      GỬI YÊU CẦU TƯ VẤN
                    </p>
                    <h3 className="font-display font-bold text-2xl text-navy mt-1">
                      Trao đổi bài toán hạ tầng &amp; công nghệ cùng Long Sơn
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ls-fullName"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Họ và tên *
                      </label>
                      <input
                        id="ls-fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nguyễn Văn A"
                        className="w-full bg-white border border-borderLine rounded-xl px-4 py-2.5 text-sm text-inkBody placeholder:text-inkMuted/60 focus:outline-none focus:border-tealBrand transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ls-company"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Đơn vị / Doanh nghiệp *
                      </label>
                      <input
                        id="ls-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Công ty / Tổ chức..."
                        className="w-full bg-white border border-borderLine rounded-xl px-4 py-2.5 text-sm text-inkBody placeholder:text-inkMuted/60 focus:outline-none focus:border-tealBrand transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ls-phone"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Số điện thoại *
                      </label>
                      <input
                        id="ls-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0966 27 68 68"
                        className="w-full bg-white border border-borderLine rounded-xl px-4 py-2.5 text-sm text-inkBody placeholder:text-inkMuted/60 focus:outline-none focus:border-tealBrand transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ls-email"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Email công việc *
                      </label>
                      <input
                        id="ls-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ten@doanhnghiep.vn"
                        className="w-full bg-white border border-borderLine rounded-xl px-4 py-2.5 text-sm text-inkBody placeholder:text-inkMuted/60 focus:outline-none focus:border-tealBrand transition-colors"
                      />
                    </div>
                  </div>

                  {/* 6 Core Service Multi-Select */}
                  <div>
                    <p className="text-xs font-semibold text-navy mb-2">
                      Lĩnh vực quan tâm
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CORE_SERVICES.map((svc) => {
                        const active = selectedServices.includes(svc.shortLabel);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.shortLabel)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              active
                                ? 'bg-navyBtn text-white border-navyBtn'
                                : 'bg-white text-inkMuted border-borderLine hover:border-tealBrand'
                            }`}
                          >
                            {svc.num} · {svc.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ls-message"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Nội dung cần tư vấn *
                    </label>
                    <textarea
                      id="ls-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mô tả ngắn nhu cầu hạ tầng mạng, máy chủ, AI Camera, giao thông thông minh ITS hoặc phần mềm..."
                      className="w-full bg-white border border-borderLine rounded-xl px-4 py-3 text-sm text-inkBody placeholder:text-inkMuted/60 focus:outline-none focus:border-tealBrand transition-colors resize-y"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-4 py-2.5 rounded-xl">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-inkMuted">
                      Cam kết bảo mật thông tin trao đổi của khách hàng.
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center justify-center gap-1.5 bg-amberAccent hover:bg-amberHover text-navy font-bold text-sm px-6 py-3 rounded-xl transition-all active:scale-[0.97] disabled:opacity-60 shrink-0"
                    >
                      <span>
                        {status === 'submitting' ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
                      </span>
                      <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Official Contact Info Card */}
          <div className="lg:col-span-5 bg-ice border border-iceBorder rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                THÔNG TIN LIÊN HỆ
              </p>
              <h3 className="font-display font-bold text-xl text-navy mt-1">
                {COMPANY_INFO.shortName}
              </h3>
              <p className="text-xs font-semibold text-inkBody mt-1.5 leading-snug">
                {COMPANY_INFO.fullNameVi}
              </p>
            </div>

            <div className="space-y-4 text-sm border-t border-iceBorder pt-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-tealBrand mb-1">
                  Trụ sở chính
                </p>
                <p className="text-inkBody leading-relaxed">{COMPANY_INFO.address}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-tealBrand mb-1">
                  Điện thoại / Hotline
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono font-semibold text-navy hover:text-tealBrand transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-tealBrand mb-1">
                  Email liên hệ
                </p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-mono font-semibold text-navy hover:text-tealBrand transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-tealBrand mb-1">
                  Giờ làm việc
                </p>
                <p className="text-inkMuted text-xs">{COMPANY_INFO.workingHours}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-iceBorder">
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-center bg-navyBtn hover:bg-navy text-white text-xs font-semibold py-3 rounded-xl transition-colors"
              >
                Gọi nhanh
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="text-center bg-white hover:bg-pageBase text-tealBrand border border-tealBrand text-xs font-semibold py-3 rounded-xl transition-colors"
              >
                Gửi Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
