interface BrandIconProps {
  className?: string;
}

export function BrandIcon({ className = 'w-9 h-9' }: BrandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#0F3D2E" />
      <polygon points="33,15 36.2,18.2 33,21.4 29.8,18.2" fill="#D4844A" />
      <polygon
        points="25,24 13.5,46 20,46 25,36.2 27.3,39.2 33,39.2"
        fill="#FFFFFF"
      />
      <polygon
        points="39.5,27.5 28.5,46 35,46 39.5,38 44,46 50.5,46"
        fill="#7CC4AE"
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'default' | 'light';
  subtitle?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({
  variant = 'default',
  subtitle,
  size = 'md',
}: BrandLogoProps) {
  const isLight = variant === 'light';
  const iconClass = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textClass =
    size === 'sm'
      ? 'text-sm tracking-[0.03em]'
      : 'text-[15.5px] sm:text-[17px] tracking-[0.03em]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandIcon
        className={`${iconClass} shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
          isLight ? 'ring-1 ring-white/15 rounded-[22%]' : ''
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold uppercase ${textClass} ${
            isLight ? 'text-white' : 'text-[#0F3D2E]'
          }`}
        >
          LONGSON INVEST
        </span>
        {subtitle && (
          <span
            className={`mt-1 text-[10.5px] font-medium leading-none ${
              isLight ? 'font-mono text-white/70 tracking-wider' : 'text-inkMuted'
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
