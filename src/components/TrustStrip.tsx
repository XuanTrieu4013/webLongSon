import { TRUST_STANDARDS } from '@/data/content';

export function TrustStrip() {
  const items = [...TRUST_STANDARDS, ...TRUST_STANDARDS];

  return (
    <div className="border-y border-hairline bg-paperAlt/60 py-4 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-12">
        {items.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-12 shrink-0">
            <span className="font-mono text-[11px] tracking-[0.16em] text-inkMuted uppercase">
              {label}
            </span>
            <span className="text-hairline font-mono text-xs">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
