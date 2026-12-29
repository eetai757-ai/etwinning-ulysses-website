import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

/**
 * Strictly decorative Christmas frame inspired by the Dark & Light Christmas reference.
 * - Evergreen garland with warm-white & champagne-gold string lights along the top edge
 * - Red bow accent, hanging red/gold ornaments, and delicate snowflakes on outer corners
 * - Snow-dusted evergreen branches & small gift boxes in bottom corners
 * - Always `pointer-events-none` so it NEVER blocks navigation, buttons, or content.
 * - Carefully scaled down on mobile with zero horizontal overflow or layout shift.
 */
export function ChristmasFrame() {
  const { isDark } = useTheme()

  const bulbGlow = isDark
    ? 'drop-shadow-[0_0_6px_rgba(255,214,120,0.95)]'
    : 'drop-shadow-[0_0_4px_rgba(255,190,80,0.7)]'

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
    >
      {/* Top Evergreen Garland & Warm String Lights */}
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="xMidYMin slice"
        className="absolute top-0 left-0 h-11 w-full sm:h-14 lg:h-[4.25rem]"
      >
        <defs>
          <linearGradient id="cf-pine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#0e3325' : '#18523a'} />
            <stop offset="100%" stopColor={isDark ? '#1a523b' : '#267554'} />
          </linearGradient>
          <linearGradient id="cf-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff0be" />
            <stop offset="50%" stopColor="#d4a64e" />
            <stop offset="100%" stopColor="#9c7228" />
          </linearGradient>
          <radialGradient id="cf-orn-red" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ff7b89" />
            <stop offset="45%" stopColor="#c42238" />
            <stop offset="100%" stopColor="#6e0e1b" />
          </radialGradient>
          <radialGradient id="cf-orn-gold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff5cc" />
            <stop offset="55%" stopColor="#d4a64e" />
            <stop offset="100%" stopColor="#855e1c" />
          </radialGradient>
        </defs>

        {/* Left draped garland swags */}
        <path
          d="M-20 0 Q120 34 260 6 Q380 30 520 4 Q640 24 720 4 L720 0 L-20 0 Z"
          fill="url(#cf-pine)"
        />
        {/* Right draped garland swags */}
        <path
          d="M720 4 Q820 24 920 4 Q1060 30 1180 6 Q1320 34 1460 0 L1460 0 L720 0 Z"
          fill="url(#cf-pine)"
        />

        <g stroke={isDark ? '#2f7a58' : '#3d946c'} strokeWidth="1.4" strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 48 }, (_, i) => <path key={i} d={`M${i * 30 + 8} 2 l-7 ${8 + (i % 3) * 3} m7 -${8 + (i % 3) * 3} l9 ${7 + (i % 2) * 3}`} />)}
        </g>

        {/* Subtle snow dusting along top edge */}
        <path
          d="M0 3 Q80 12 160 5 T320 6 T480 4 T640 5 T800 4 T960 6 T1120 5 T1280 7 T1440 3"
          fill="none"
          stroke={isDark ? 'rgba(235,244,255,0.45)' : 'rgba(255,255,255,0.85)'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* String light wire */}
        <path
          d="M0 8 Q120 36 260 12 Q380 32 520 10 Q640 26 720 10 Q820 26 920 10 Q1060 32 1180 12 Q1320 36 1440 8"
          fill="none"
          stroke={isDark ? 'rgba(240,201,117,0.45)' : 'rgba(130,96,42,0.35)'}
          strokeWidth="1.2"
        />

        {/* Warm-white & amber fairy light bulbs */}
        <g className={bulbGlow}>
          {[65, 130, 195, 290, 355, 420, 485, 585, 650, 790, 855, 955, 1020, 1085, 1150, 1245, 1310, 1375].map((x, i) => {
            const y = i % 3 === 0 ? 18 : i % 3 === 1 ? 26 : 16
            return (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={i % 2 === 0 ? 3.8 : 3}
                fill={i % 2 === 0 ? '#ffe59c' : '#fff7dc'}
                className="animate-twinkle"
                style={{ animationDelay: `${(i % 5) * 0.4}s` }}
              />
            )
          })}
        </g>

        {/* Center Red Ribbon Bow */}
        <g transform="translate(720, 10)">
          <path d="M0 0 C-18 -12 -32 4 -14 14 C-6 18 0 8 0 0 Z" fill="#b42336" />
          <path d="M0 0 C18 -12 32 4 14 14 C6 18 0 8 0 0 Z" fill="#b42336" />
          <path d="M-4 6 L-12 26 L-5 21 L0 26 L0 6 Z" fill="#94192a" />
          <path d="M4 6 L12 26 L5 21 L0 26 L0 6 Z" fill="#94192a" />
          <circle cx="0" cy="4" r="5" fill="#d9384a" />
        </g>

        {/* Hanging Corner Ornaments (Left) */}
        <g>
          <line x1="48" y1="14" x2="48" y2="42" stroke="url(#cf-gold)" strokeWidth="1.2" />
          <rect x="44" y="40" width="8" height="4" rx="1" fill="#d4a64e" />
          <circle cx="48" cy="54" r="11" fill="url(#cf-orn-red)" />
          <line x1="92" y1="18" x2="92" y2="36" stroke="url(#cf-gold)" strokeWidth="1.2" />
          <circle cx="92" cy="44" r="7.5" fill="url(#cf-orn-gold)" />
        </g>

        {/* Hanging Corner Ornaments (Right) */}
        <g>
          <line x1="1392" y1="14" x2="1392" y2="42" stroke="url(#cf-gold)" strokeWidth="1.2" />
          <rect x="1388" y="40" width="8" height="4" rx="1" fill="#d4a64e" />
          <circle cx="1392" cy="54" r="11" fill="url(#cf-orn-red)" />
          <line x1="1348" y1="18" x2="1348" y2="36" stroke="url(#cf-gold)" strokeWidth="1.2" />
          <circle cx="1348" cy="44" r="7.5" fill="url(#cf-orn-gold)" />
        </g>
      </svg>

      {/* Bottom-Left Snow-Dusted Pine Branch & Small Decorative Gift */}
      <svg
        viewBox="0 0 180 120"
        className={cn(
          'absolute bottom-0 left-0 h-16 w-24 opacity-90 sm:h-24 sm:w-36 lg:h-28 lg:w-44',
          isDark ? 'brightness-90' : 'brightness-100',
        )}
      >
        {/* Evergreen bough */}
        <path d="M-8 120 Q28 70 112 96 Q70 114 -8 120 Z" fill={isDark ? '#144230' : '#1f6145'} />
        <path d="M-8 120 Q18 38 66 78 Q38 102 -8 120 Z" fill={isDark ? '#1b543e' : '#2a7857'} />
        {/* Snow highlights */}
        <path d="M6 70 Q28 52 54 72" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Gift box */}
        <g transform="translate(18, 72)">
          <rect x="0" y="10" width="44" height="36" rx="4" fill="#b42336" />
          <rect x="-2" y="6" width="48" height="10" rx="2" fill="#cc2c41" />
          <rect x="18" y="6" width="8" height="40" fill="#f0c975" />
          <path d="M22 6 C14 -6 4 2 18 8 C20 6 22 6 22 6 Z" fill="#f0c975" />
          <path d="M22 6 C30 -6 40 2 26 8 C24 6 22 6 22 6 Z" fill="#f0c975" />
        </g>
        {/* Small gold gift */}
        <g transform="translate(56, 90)">
          <rect x="0" y="4" width="28" height="24" rx="3" fill="#d4a64e" />
          <rect x="11" y="4" width="6" height="24" fill="#b42336" />
        </g>
      </svg>

      {/* Bottom-Right Snow-Dusted Pine Branch & Small Decorative Gift */}
      <svg
        viewBox="0 0 180 120"
        className={cn(
          'absolute right-0 bottom-0 h-16 w-24 opacity-90 sm:h-24 sm:w-36 lg:h-28 lg:w-44',
          isDark ? 'brightness-90' : 'brightness-100',
        )}
      >
        <g transform="translate(180,0) scale(-1,1)">
          <path d="M-8 120 Q28 70 112 96 Q70 114 -8 120 Z" fill={isDark ? '#144230' : '#1f6145'} />
          <path d="M-8 120 Q18 38 66 78 Q38 102 -8 120 Z" fill={isDark ? '#1b543e' : '#2a7857'} />
          <path d="M6 70 Q28 52 54 72" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="3.5" strokeLinecap="round" />
          <g transform="translate(18, 72)">
            <rect x="0" y="10" width="44" height="36" rx="4" fill="#1e5b43" />
            <rect x="-2" y="6" width="48" height="10" rx="2" fill="#277355" />
            <rect x="18" y="6" width="8" height="40" fill="#f0c975" />
            <path d="M22 6 C14 -6 4 2 18 8 C20 6 22 6 22 6 Z" fill="#f0c975" />
            <path d="M22 6 C30 -6 40 2 26 8 C24 6 22 6 22 6 Z" fill="#f0c975" />
          </g>
          <g transform="translate(56, 90)">
            <rect x="0" y="4" width="28" height="24" rx="3" fill="#b42336" />
            <rect x="11" y="4" width="6" height="24" fill="#f0c975" />
          </g>
        </g>
      </svg>
    </div>
  )
}
