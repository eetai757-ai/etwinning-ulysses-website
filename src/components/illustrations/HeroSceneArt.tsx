/**
 * Programmatic SVG illustration recreating the `ÇBN` Main Hero scene:
 * - Deep-blue-to-bright-sky sunset glow between Türkiye & Italy
 * - Left coastal castle/fortress flying the Turkish flag
 * - Right sunlit Italian coastal town
 * - Sailing ship with a Turkish flag gliding across the reflecting sea
 * - Flying seagulls, rocky shore greenery along bottom-left, and jumping dolphin in lower-right foreground
 */
export function HeroSceneArt({ isDark = false, className }: { isDark?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 680"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="cbn-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isDark ? '#041226' : '#062b5c'} />
          <stop offset="48%" stopColor={isDark ? '#0a3363' : '#0f569c'} />
          <stop offset="100%" stopColor={isDark ? '#274d7a' : '#4fa3e3'} />
        </linearGradient>
        <radialGradient id="cbn-sun" cx="62%" cy="54%" r="36%">
          <stop offset="0%" stopColor="#fff7d1" stopOpacity="1" />
          <stop offset="28%" stopColor="#ffd27d" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#f59a56" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#f59a56" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cbn-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? '#0f3961' : '#1b6aa8'} />
          <stop offset="50%" stopColor={isDark ? '#092442' : '#0d477d'} />
          <stop offset="100%" stopColor={isDark ? '#041326' : '#062a52'} />
        </linearGradient>
        <linearGradient id="cbn-sun-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe599" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#f5aa56" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f5aa56" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1440" height="410" fill="url(#cbn-sky)" />
      {/* Sunset Glow */}
      <rect width="1440" height="440" fill="url(#cbn-sun)" />

      {/* Warm Sun Disc */}
      <circle cx="890" cy="376" r="56" fill="#fff5cc" opacity="0.95" />

      {/* Soft Horizon Clouds */}
      <g fill="#ffe8c2" opacity={isDark ? '0.28' : '0.52'}>
        <ellipse cx="670" cy="240" rx="90" ry="20" />
        <ellipse cx="725" cy="228" rx="56" ry="22" />
        <ellipse cx="1110" cy="220" rx="95" ry="22" />
        <ellipse cx="1290" cy="185" rx="76" ry="24" />
      </g>

      {/* Seagulls */}
      <g fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.92">
        <path d="M770 148 q18 -18 32 -2 q16 -18 36 -4" />
        <path d="M895 190 q14 -14 26 -2 q12 -14 28 -2" strokeWidth="3.2" />
        <path d="M1010 130 q11 -11 20 -2 q10 -11 22 -2" strokeWidth="2.8" />
      </g>

      {/* Left Coastal Castle / Fortress (Çanakkale) */}
      <g transform="translate(500, 185)">
        <path d="M-30 225 Q40 120 140 122 Q235 122 300 205 L345 225 Z" fill="#4f483d" />
        <path d="M-10 225 Q60 148 165 152 Q245 158 310 225 Z" fill="#3b5e3f" opacity="0.7" />
        {/* Fortress towers & battlements */}
        <rect x="65" y="92" width="118" height="72" fill="#d4b388" />
        <rect x="85" y="54" width="54" height="110" fill="#c7a070" />
        <rect x="80" y="48" width="64" height="10" fill="#a88255" />
        {/* Turret on right */}
        <rect x="200" y="102" width="38" height="84" fill="#bd9668" />
        <polygon points="196,102 219,76 242,102" fill="#9c593c" />
        {/* Turkish Flag */}
        <rect x="108" y="-12" width="5" height="62" fill="#4f4131" />
        <rect x="113" y="-10" width="46" height="28" fill="#e30a17" />
        <circle cx="129" cy="4" r="7.5" fill="#ffffff" />
        <circle cx="131" cy="4" r="6" fill="#e30a17" />
        <circle cx="140" cy="4" r="2.6" fill="#ffffff" />
      </g>

      {/* Right Sunlit Italian Coastal Town (Napoli) */}
      <g transform="translate(1150, 195)">
        <path d="M0 215 Q85 110 210 100 L310 92 L310 215 Z" fill="#4a6e59" />
        <rect x="36" y="110" width="52" height="86" fill="#f5e3c6" />
        <rect x="90" y="92" width="64" height="104" fill="#edd0a8" />
        <rect x="156" y="72" width="56" height="124" fill="#f0c896" />
        <path d="M164 72 Q184 36 204 72 Z" fill="#c45c3e" />
        <rect x="216" y="96" width="70" height="100" fill="#f5e5cb" />
        {/* Warm sunlit windows */}
        <g fill="#73563c">
          <rect x="52" y="128" width="8" height="14" />
          <rect x="108" y="112" width="8" height="14" />
          <rect x="128" y="112" width="8" height="14" />
          <rect x="174" y="96" width="9" height="15" />
          <rect x="236" y="116" width="9" height="15" />
          <rect x="256" y="116" width="9" height="15" />
        </g>
      </g>

      {/* Sea */}
      <rect x="0" y="388" width="1440" height="292" fill="url(#cbn-sea)" />
      {/* Sun reflection path on water */}
      <polygon points="840,390 940,390 1030,680 760,680" fill="url(#cbn-sun-reflect)" />
      {/* Shimmering ripples */}
      <g fill="none" stroke="#ffe599" strokeLinecap="round" opacity="0.55">
        <path d="M820 412 h140" strokeWidth="3" />
        <path d="M790 442 h190" strokeWidth="3.5" />
        <path d="M810 478 h150" strokeWidth="3" />
        <path d="M770 520 h210" strokeWidth="3.5" />
        <path d="M800 568 h160" strokeWidth="4" />
      </g>

      {/* Sailing Ship with Turkish Flag */}
      <g transform="translate(960, 224)">
        {/* Wake */}
        <path d="M-24 198 Q85 212 204 196 Q128 218 -14 210 Z" fill="#ffffff" opacity="0.48" />
        {/* Hull */}
        <path d="M22 162 L180 162 Q168 202 120 206 L58 206 Q28 198 22 162 Z" fill="#6b3e22" />
        <path d="M28 162 L174 162 L170 172 L32 172 Z" fill="#9c6239" />
        {/* Masts & Sails */}
        <rect x="96" y="4" width="6" height="162" fill="#4f2d18" />
        <path d="M102 22 Q166 72 170 152 L102 152 Z" fill="#fff6e6" />
        <path d="M96 36 Q38 82 32 150 L96 150 Z" fill="#f2e4cb" />
        <path d="M96 14 Q142 36 148 74 L96 74 Z" fill="#faf0dc" />
        {/* Turkish Flag */}
        <rect x="102" y="-12" width="38" height="24" rx="1" fill="#e30a17" />
        <circle cx="116" cy="0" r="6" fill="#ffffff" />
        <circle cx="117.5" cy="0" r="4.8" fill="#e30a17" />
        <circle cx="127" cy="0" r="2.2" fill="#ffffff" />
      </g>

      {/* Bottom-left Rocky Shore & Greenery */}
      <g transform="translate(490, 560)">
        <path d="M0 120 Q80 48 180 62 Q270 76 340 120 Z" fill="#6a6258" />
        <path d="M40 120 Q120 66 220 78 Q290 88 330 120 Z" fill="#82786a" />
        <g fill="#3a7d4c">
          <circle cx="96" cy="72" r="22" />
          <circle cx="126" cy="64" r="18" />
          <circle cx="154" cy="78" r="16" />
          <circle cx="250" cy="96" r="14" />
        </g>
      </g>

      {/* Jumping Dolphin in lower-right foreground */}
      <g transform="translate(1210, 445)">
        {/* Splash arcs */}
        <path d="M64 156 Q96 128 136 148 Q166 164 188 152" fill="none" stroke="#c8f0ff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M78 166 Q116 144 158 164" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        {/* Dolphin Body */}
        <path d="M22 86 Q64 26 126 52 Q160 68 172 114 Q142 96 108 92 Q68 88 22 86 Z" fill="#4f6d8a" />
        <path d="M36 86 Q72 64 126 76 Q146 82 158 102 Q132 90 100 88 Q68 86 36 86 Z" fill="#bfd7ea" />
        {/* Dorsal Fin */}
        <path d="M90 42 Q108 18 118 46 Z" fill="#3f5a73" />
        {/* Tail Fluke */}
        <path d="M166 108 L194 118 L178 132 Z" fill="#3f5a73" />
        {/* Eye */}
        <circle cx="46" cy="72" r="3" fill="#0c1c2c" />
      </g>
    </svg>
  )
}
