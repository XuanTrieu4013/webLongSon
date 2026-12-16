'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { EDITORIAL_EASE } from '@/lib/motion';

interface Scenario {
  id: string;
  tab: string;
  code: string;
  latency: string;
  accuracy: string;
  inputLabel: string;
  samplePrompt: string;
  nodes: [string, string, string];
  steps: { tag: string; text: string }[];
  resultSummary: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'ocr',
    tab: '01 · Số hóa chứng từ',
    code: 'IDP / OCR ENGINE',
    latency: '142 ms',
    accuracy: '99.4%',
    inputLabel: 'TÀI LIỆU ĐẦU VÀO',
    samplePrompt: 'Hợp đồng cung ứng vật tư #HD-2026-841.pdf (42 trang, có dấu đỏ & chữ ký tay)',
    nodes: ['Hồ sơ PDF/Scan', 'OCR Tiếng Việt', 'Đồng bộ ERP'],
    steps: [
      { tag: 'INGEST', text: 'Tiếp nhận 42 trang tài liệu · Chuẩn hóa độ nghiêng & làm nét' },
      { tag: 'EXTRACT', text: 'Bóc tách 18 trường pháp lý, đơn giá, tiến độ thanh toán (99.6%)' },
      { tag: 'VERIFY', text: 'Đối chiếu mã số thuế & hạn mức ngân sách · 0 sai lệch' },
      { tag: 'SYNC', text: 'Đẩy dữ liệu có cấu trúc vào SAP/MISA · Sẵn sàng phê duyệt' },
    ],
    resultSummary: 'Giảm thời gian xử lý từ 45 phút xuống 1.4 giây · Lưu vết kiểm toán đầy đủ.',
  },
  {
    id: 'rag',
    tab: '02 · Trợ lý AI nội bộ',
    code: 'ENTERPRISE RAG',
    latency: '268 ms',
    accuracy: '99.1%',
    inputLabel: 'TRUY VẤN NGHIỆP VỤ',
    samplePrompt: '“Tổng hợp điều khoản phạt chậm tiến độ trong các hợp đồng nhà thầu Quý III?”',
    nodes: ['Câu hỏi nội bộ', 'Truy xuất RAG', 'Trích dẫn gốc'],
    steps: [
      { tag: 'AUTH', text: 'Xác thực phân quyền RBAC · Chỉ truy cập kho hồ sơ khối Dự án' },
      { tag: 'SEARCH', text: 'Quét ngữ nghĩa 1.240 văn bản · Chọn 6 điều khoản liên quan nhất' },
      { tag: 'REASON', text: 'Tổng hợp mức phạt (0.05%/ngày, trần 8%) & ngoại lệ bất khả kháng' },
      { tag: 'CITE', text: 'Xuất bảng so sánh kèm đường dẫn trực tiếp tới trang gốc từng hợp đồng' },
    ],
    resultSummary: 'Không suy diễn ngoài tài liệu · 100% câu trả lời có dẫn chiếu nguồn.',
  },
  {
    id: 'forecast',
    tab: '03 · Dự báo vận hành',
    code: 'PREDICTIVE ML',
    latency: '96 ms',
    accuracy: '96.8%',
    inputLabel: 'LUỒNG DỮ LIỆU THỜI GIAN THỰC',
    samplePrompt: '14.200 bản ghi tồn kho, đơn hàng & lịch bảo trì từ 4 nhà máy trong 24 giờ qua',
    nodes: ['Dữ liệu đa nguồn', 'Mô hình Dự báo', 'Cảnh báo sớm'],
    steps: [
      { tag: 'STREAM', text: 'Thu thập & làm sạch dữ liệu tồn kho, sản lượng theo từng ca máy' },
      { tag: 'MODEL', text: 'Chạy chuỗi thời gian dự báo nhu cầu nguyên liệu 30 ngày tới' },
      { tag: 'ALERT', text: 'Phát hiện nguy cơ thiếu hụt vật tư mã #VL-09 sau 11 ngày tại Kho Bắc' },
      { tag: 'ACTION', text: 'Tự động tạo đề xuất điều chuyển nội bộ & gửi ban điều độ' },
    ],
    resultSummary: 'Chủ động phòng ngừa đứt gãy sản xuất · Tối ưu 24% chi phí tồn kho.',
  },
];

export function HeroInteractive() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax depth transforms on scroll
  const leftY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number>(4);
  const [isSimulating, setIsSimulating] = useState(false);

  const current = SCENARIOS[activeIdx];

  const runSimulation = (idx: number) => {
    setActiveIdx(idx);
    setVisibleSteps(0);
    setIsSimulating(true);
  };

  useEffect(() => {
    if (!isSimulating) return;
    if (visibleSteps >= current.steps.length) {
      setIsSimulating(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisibleSteps((prev) => prev + 1);
    }, 380);
    return () => clearTimeout(timer);
  }, [isSimulating, visibleSteps, current.steps.length]);

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 editorial-grid-bg overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-7 mb-10 border-b border-hairline"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-inkMuted">
              LONG SƠN · CÔNG NGHỆ, TRÍ TUỆ NHÂN TẠO & SỐ HÓA
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-inkSubtle uppercase">
            HÀ NỘI · TP. HỒ CHÍ MINH — ENTERPRISE ARCHITECTURE
          </span>
        </motion.div>

        {/* Main 12-Col Parallax Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Two-Tone Editorial Headline */}
          <motion.div style={{ y: leftY }} className="lg:col-span-6 xl:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-serif font-normal text-[2.7rem] sm:text-[3.6rem] xl:text-[4.25rem] leading-[1.06] tracking-[-0.025em] text-ink"
            >
              Kiến trúc trí tuệ nhân tạo và số hóa{' '}
              <span className="italic text-inkMuted">
                cho doanh nghiệp vận hành chính xác.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-7 text-base sm:text-[17px] leading-[1.75] text-inkMuted max-w-[540px] font-light"
            >
              Long Sơn chuẩn hóa nền tảng dữ liệu lõi, xây dựng phần mềm quản trị và
              triển khai các mô hình AI chuyên biệt — minh bạch, kiểm chứng được và nằm
              trọn trong chủ quyền hạ tầng của tổ chức.
            </motion.p>

            {/* Rectangular Architectural CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/lien-he"
                className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 text-sm font-medium tracking-wide hover:bg-obsidianSoft transition-colors duration-300 group"
              >
                <span>Khởi tạo lộ trình số hóa</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/giai-phap"
                className="inline-flex items-center gap-3 bg-transparent text-ink border border-ink/25 hover:border-ink px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-300"
              >
                <span>Khám phá giải pháp</span>
                <span className="font-mono text-xs text-inkSubtle">/0.1–0.4</span>
              </Link>
            </motion.div>

            {/* Pure Typography Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-14 pt-8 border-t border-hairline grid grid-cols-3 gap-6 max-w-[540px]"
            >
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-ink">100%</p>
                <p className="mt-1 text-xs text-inkMuted leading-snug">
                  Chủ quyền dữ liệu nội bộ
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-ink">&lt; 12 tuần</p>
                <p className="mt-1 text-xs text-inkMuted leading-snug">
                  Từ khảo sát tới vận hành thật
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-ink">99.95%</p>
                <p className="mt-1 text-xs text-inkMuted leading-snug">
                  Độ ổn định hạ tầng SLA
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Interactive AI & Digitization Simulator (Zero Generic Icons) */}
          <motion.div
            style={{ y: rightY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="bg-paper border border-hairline p-5 sm:p-7 shadow-[0_28px_70px_-32px_rgba(20,20,19,0.14)]">
              {/* Top Spec Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-medium">
                    MÔ PHỎNG HỆ THỐNG LONG SƠN
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 bg-paperAlt border border-hairline text-inkMuted">
                    {current.code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => runSimulation(activeIdx)}
                  className="font-mono text-[11px] uppercase tracking-wider text-terracotta hover:text-ink transition-colors"
                >
                  {isSimulating ? 'ĐANG CHẠY...' : 'CHẠY LẠI ↻'}
                </button>
              </div>

              {/* Scenario Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1 mt-4 p-1 bg-paperAlt border border-hairline">
                {SCENARIOS.map((sc, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => runSimulation(idx)}
                      className={`relative py-2.5 px-2 text-[11px] font-mono transition-colors duration-300 text-center ${
                        isActive ? 'text-paper' : 'text-inkMuted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroSimTab"
                          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 bg-ink"
                        />
                      )}
                      <span className="relative z-10">{sc.tab.split(' · ')[1]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Input Sample Preview */}
              <div className="mt-4 px-4 py-3 bg-paperAlt/60 border border-hairline">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-inkSubtle mb-1">
                  {current.inputLabel}
                </span>
                <p className="text-[13px] text-ink leading-snug">{current.samplePrompt}</p>
              </div>

              {/* Animated Architectural Pipeline SVG */}
              <div className="mt-4 py-5 px-3 bg-paperAlt/35 border border-hairline relative overflow-hidden">
                <svg
                  viewBox="0 0 460 124"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Sơ đồ luồng xử lý dữ liệu và trí tuệ nhân tạo Long Sơn"
                >
                  <line x1="0" y1="62" x2="460" y2="62" stroke="#E2DFD5" strokeWidth="1" strokeDasharray="3 4" />
                  <line x1="153" y1="8" x2="153" y2="116" stroke="#E2DFD5" strokeWidth="1" />
                  <line x1="307" y1="8" x2="307" y2="116" stroke="#E2DFD5" strokeWidth="1" />

                  <path d="M 88 62 L 182 62" stroke="#141413" strokeOpacity="0.24" strokeWidth="1" fill="none" />
                  <path d="M 278 62 L 372 62" stroke="#141413" strokeOpacity="0.24" strokeWidth="1" fill="none" />

                  {/* Animated Signal Pulses */}
                  <motion.circle
                    r="3.2"
                    fill="#C86D4D"
                    cy="62"
                    animate={{ cx: [90, 180], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="3.2"
                    fill="#141413"
                    cy="62"
                    animate={{ cx: [280, 370], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.9, delay: 0.85, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Rotating Core Ring */}
                  <motion.circle
                    cx="230"
                    cy="62"
                    r="42"
                    stroke="#141413"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    fill="none"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '230px 62px' }}
                  />
                  <circle cx="230" cy="62" r="30" fill="#FAF9F5" stroke="#141413" strokeWidth="1" />
                  <text x="230" y="59" textAnchor="middle" className="fill-ink font-mono text-[8.5px] tracking-widest">
                    LONG SƠN
                  </text>
                  <text x="230" y="71" textAnchor="middle" className="fill-terracotta font-mono text-[8.5px]">
                    {current.accuracy}
                  </text>

                  {/* Input Node */}
                  <rect x="16" y="42" width="72" height="40" fill="#FAF9F5" stroke="#141413" strokeOpacity="0.35" strokeWidth="1" />
                  <text x="52" y="60" textAnchor="middle" className="fill-ink font-mono text-[8px]">
                    INPUT
                  </text>
                  <text x="52" y="71" textAnchor="middle" className="fill-inkSubtle font-mono text-[7.5px]">
                    RAW DATA
                  </text>

                  {/* Output Node */}
                  <rect x="372" y="42" width="72" height="40" fill="#141413" stroke="#141413" strokeWidth="1" />
                  <text x="408" y="60" textAnchor="middle" className="fill-paper font-mono text-[8px]">
                    OUTPUT
                  </text>
                  <text x="408" y="71" textAnchor="middle" className="fill-paper/70 font-mono text-[7.5px]">
                    {current.latency}
                  </text>
                </svg>

                <div className="mt-2 grid grid-cols-3 text-center gap-2">
                  {current.nodes.map((node, i) => (
                    <span key={node} className="font-mono text-[10.5px] text-inkMuted">
                      {`0${i + 1} · ${node}`}
                    </span>
                  ))}
                </div>
              </div>

              {/* Streaming Telemetry Output Console */}
              <div className="mt-4 bg-obsidian text-paper p-4 font-mono text-[11px] leading-relaxed min-h-[168px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-paper/45 text-[10px] mb-3 pb-2 border-b border-hairlineDark">
                    <span>LUỒNG XỬ LÝ THỜI GIAN THỰC</span>
                    <span>LATENCY: {current.latency}</span>
                  </div>
                  <div className="space-y-2">
                    <AnimatePresence initial={false}>
                      {current.steps.slice(0, visibleSteps).map((step) => (
                        <motion.div
                          key={`${current.id}-${step.tag}`}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-terracotta shrink-0 w-[56px]">
                            [{step.tag}]
                          </span>
                          <span className="text-paper/85 font-sans text-[12px] leading-snug">
                            {step.text}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {visibleSteps >= current.steps.length && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="mt-3 pt-2.5 border-t border-hairlineDark text-[11px] text-paper/65 font-sans"
                  >
                    → {current.resultSummary}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
