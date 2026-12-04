import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export interface BrandLogoProps {
  variant?: 'default' | 'light';
  size?: 'sm' | 'md' | 'lg';
  layout?: 'horizontal' | 'stacked';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'default',
  size = 'md',
  layout = 'horizontal',
  showTagline = false,
  className,
}: BrandLogoProps) {
  if (layout === 'stacked') {
    const width = size === 'lg' ? 190 : size === 'sm' ? 128 : 156;
    const height = Math.round((width * 361) / 488);

    return (
      <div
        className={cn(
          'inline-flex items-center justify-center',
          variant === 'light' &&
            'rounded-2xl bg-white/95 px-5 py-3.5 shadow-lg shadow-black/15',
          className
        )}
      >
        <Image
          src="/images/people-pilot-logo.png"
          alt="People Pilot — Hire, Build, Grow"
          width={width}
          height={height}
          priority
          className="h-auto w-auto object-contain"
        />
      </div>
    );
  }

  const markSize = size === 'lg' ? 46 : size === 'sm' ? 32 : 38;
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'flex shrink-0 items-center justify-center',
          variant === 'light' && 'rounded-full bg-white/95 p-1 shadow-xs'
        )}
      >
        <Image
          src="/images/people-pilot-mark.png"
          alt="People Pilot logo"
          width={markSize}
          height={markSize}
          priority
          className="object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className={cn('font-bold tracking-tight', textSize)}>
          <span
            className={variant === 'light' ? 'text-white' : 'text-[#0A2259]'}
          >
            People
          </span>{' '}
          <span
            className={
              variant === 'light' ? 'text-sky-300' : 'text-[#0095EB]'
            }
          >
            Pilot
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
              variant === 'light' ? 'text-sky-200' : 'text-[#0A2259]/70'
            )}
          >
            Hire &bull; Build &bull; Grow
          </span>
        )}
      </div>
    </div>
  );
}
