import Image from 'next/image';

interface BrandIconProps {
  className?: string;
}

export function BrandIcon({ className = 'w-10 h-10' }: BrandIconProps) {
  return (
    <Image
      src="/images/logo/longson-logo.png"
      alt=""
      width={120}
      height={120}
      priority
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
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
  const iconClass = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textClass =
    size === 'sm'
      ? 'text-sm tracking-[0.03em]'
      : 'text-[15.5px] sm:text-[17px] tracking-[0.03em]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {isLight ? (
        <span className="inline-flex items-center justify-center rounded-lg bg-white/95 p-1 shadow-sm ring-1 ring-white/20 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
          <BrandIcon className={size === 'sm' ? 'w-7 h-7' : 'w-8 h-8'} />
        </span>
      ) : (
        <BrandIcon
          className={`${iconClass} shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`}
        />
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold uppercase ${textClass} ${
            isLight ? 'text-white' : 'text-navy'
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
