'use client';

import { cn } from '@/lib/utils';

type LogoVariant = 'stacked' | 'horizontal' | 'monogram';
type LogoColor = 'white' | 'black' | 'white-gold' | 'black-gold';

interface LogoProps {
  variant?: LogoVariant;
  color?: LogoColor;
  className?: string;
  onClick?: () => void;
}

export default function Logo({
  variant = 'stacked',
  color = 'white',
  className,
  onClick,
}: LogoProps) {
  const solidColor =
    color === 'black' || color === 'black-gold' ? '#080808' : '#FFFFFF';
  const racksColor =
    color === 'white-gold' || color === 'black-gold' ? '#C6A15B' : solidColor;

  if (variant === 'monogram') {
    return (
      <div
        className={cn('relative flex items-center justify-center', className)}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <text
            x="8"
            y="32"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="700"
            fontSize="28"
            letterSpacing="-1"
            fill={solidColor}
          >
            S
          </text>
          <text
            x="24"
            y="38"
            fontFamily="'Allura', cursive"
            fontSize="30"
            fill={racksColor}
          >
            R
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div
        className={cn(
          'flex items-baseline gap-2 select-none',
          onClick && 'cursor-pointer',
          className
        )}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
      >
      <span
        className="font-bold tracking-tighter leading-none"
        style={{
          color: solidColor,
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '1.6rem',
          letterSpacing: '-0.02em',
        }}
      >
        SOLID
      </span>
      <span
        className="leading-none"
        style={{
          color: racksColor,
          fontFamily: "'Allura', cursive",
          fontSize: '1.8rem',
          transform: 'translateY(-1px)',
          display: 'inline-block',
        }}
      >
        Racks
      </span>
      </div>
    );
  }

  // Stacked variant (default primary logo)
  return (
    <div
      className={cn(
        'relative flex flex-col items-center leading-none select-none',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      <span
        className="font-bold tracking-tighter leading-none"
        style={{
          color: solidColor,
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 'clamp(3rem, 8vw, 5.5rem)',
          letterSpacing: '-0.03em',
          lineHeight: 0.85,
        }}
      >
        SOLID
      </span>
      <span
        className="leading-none self-end"
        style={{
          color: racksColor,
          fontFamily: "'Allura', cursive",
          fontSize: 'clamp(2rem, 5.5vw, 3.75rem)',
          marginTop: '-0.15em',
          paddingRight: '0.1em',
        }}
      >
        Racks
      </span>
    </div>
  );
}
