/**
 * Programmatic SVG illustration recreating the `grs9` Interactive Journey Map scene (Çanakkale → Napoli):
 * - Left coast: Çanakkale Martyrs' Memorial with Turkish flag and rocky green shoreline
 * - Right coast: Napoli seaside town/castle with Italian flag
 * - Center sea: Wooden sailboat flying a Turkish flag
 * - Bottom underwater seabed strip with small fish, shrimp, coral, rocks, and sunken anchor
 */
export function JourneyMapArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 750"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="grs9-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f76c7" />
          <stop offset="55%" stopColor="#69b8eb" />
          <stop offset="100%" stopColor="#b9e3fa" />
        </linearGradient>
        <linearGradient id="grs9-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1778c2" />
          <stop offset="48%" stopColor="#0e5a9e" />
          <stop offset="100%" stopColor="#08325f" />
        </linearGradient>
        <linearGradient id="grs9-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b467d" />
          <stop offset="100%" stopColor="#041f3e" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1200" height="310" fill="url(#grs9-sky)" />
      {/* Soft clouds */}
      <g fill="#ffffff" opacity="0.65">
        <ellipse cx="240" cy="110" rx="75" ry="22" />
        <ellipse cx="285" cy="96" rx="48" ry="22" />
        <ellipse cx="640" cy="145" rx="88" ry="24" />
        <ellipse cx="950" cy="108" rx="82" ry="22" />
      </g>

      {/* Sea */}
      <rect x="0" y="290" width="1200" height="320" fill="url(#grs9-sea)" />
      <g fill="none" stroke="#85d7ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.32">
        <path d="M290 328 h120" />
        <path d="M510 350 h160" />
        <path d="M760 335 h110" />
        <path d="M360 400 h180" />
        <path d="M680 420 h140" />
        <path d="M180 460 h220" />
        <path d="M840 480 h200" />
      </g>

      {/* Left Coast: Çanakkale Martyrs' Memorial */}
      <g>
        <path d="M0 245 Q130 220 265 295 Q320 330 350 385 L0 385 Z" fill="#3c7a4d" />
        <path d="M0 295 Q110 278 210 322 Q270 350 335 385 L0 385 Z" fill="#70624d" />
        {/* Memorial pillars */}
        <g transform="translate(110, 140)">
          <rect x="0" y="138" width="108" height="16" rx="3" fill="#cfc1ab" />
          <rect x="14" y="34" width="22" height="106" fill="#e5d7c1" />
          <rect x="72" y="34" width="22" height="106" fill="#e5d7c1" />
          <rect x="10" y="20" width="88" height="22" rx="2" fill="#f0e4d0" />
          {/* Turkish flag on memorial */}
          <rect x="52" y="-34" width="4" height="56" fill="#4f463a" />
          <rect x="56" y="-32" width="42" height="26" fill="#e30a17" />
          <circle cx="71" cy="-19" r="7" fill="#ffffff" />
          <circle cx="73" cy="-19" r="5.5" fill="#e30a17" />
          <polygon points="82,-22 83.5,-19 86.5,-19 84,-17 85,-14 82,-16 79,-14 80,-17 77.5,-19 80.5,-19" fill="#ffffff" />
        </g>
        {/* Shoreline greenery */}
        <g fill="#2e6b3f">
          <circle cx="48" cy="306" r="22" />
          <circle cx="240" cy="330" r="18" />
          <circle cx="268" cy="350" r="15" />
        </g>
      </g>

      {/* Right Coast: Naples (Napoli) Seaside Town & Castle */}
      <g>
        <path d="M840 330 Q940 250 1070 245 L1200 220 L1200 385 L800 385 Z" fill="#598261" />
        <path d="M860 328 Q980 280 1200 290 L1200 385 L805 385 Z" fill="#876d53" />
        {/* Town buildings */}
        <g transform="translate(880, 175)">
          <rect x="20" y="62" width="42" height="72" fill="#f4e6ce" />
          <polygon points="16,62 41,42 66,62" fill="#c96f4a" />
          <rect x="64" y="48" width="54" height="86" fill="#edd5b0" />
          <rect x="120" y="58" width="48" height="76" fill="#e5b887" />
          <rect x="170" y="34" width="60" height="100" fill="#f2dfc0" />
          <path d="M180 34 Q200 4 220 34 Z" fill="#b85a3a" />
          <rect x="234" y="52" width="62" height="82" fill="#d9be95" />
          {/* Castle tower with Italian flag */}
          <rect x="252" y="-12" width="4" height="66" fill="#4f463a" />
          <rect x="256" y="-10" width="14" height="24" fill="#009246" />
          <rect x="270" y="-10" width="14" height="24" fill="#ffffff" />
          <rect x="284" y="-10" width="14" height="24" fill="#ce2b37" />
          {/* Warm windows */}
          <g fill="#6b5038">
            <rect x="34" y="80" width="7" height="12" />
            <rect x="80" y="66" width="7" height="12" />
            <rect x="98" y="66" width="7" height="12" />
            <rect x="136" y="76" width="7" height="12" />
            <rect x="190" y="58" width="9" height="14" />
            <rect x="206" y="58" width="9" height="14" />
          </g>
        </g>
      </g>

      {/* Center Wooden Sailboat with Turkish Flag */}
      <g transform="translate(500, 178)">
        {/* Wake */}
        <path d="M-20 146 Q50 156 168 144 Q112 162 -10 156 Z" fill="#ffffff" opacity="0.55" />
        {/* Hull */}
        <path d="M12 120 L146 120 Q138 150 96 154 L46 154 Q18 148 12 120 Z" fill="#8b4f26" />
        <path d="M16 120 L142 120 L138 128 L20 128 Z" fill="#b8733d" />
        {/* Mast & Sails */}
        <rect x="74" y="2" width="6" height="120" fill="#5e361a" />
        <path d="M80 12 Q132 52 136 112 L80 112 Z" fill="#faf5eb" />
        <path d="M74 22 Q24 62 22 110 L74 110 Z" fill="#efe6d4" />
        {/* Turkish Flag at Masthead */}
        <rect x="80" y="-12" width="32" height="20" rx="1" fill="#e30a17" />
        <circle cx="92" cy="-2" r="5" fill="#ffffff" />
        <circle cx="93.5" cy="-2" r="4" fill="#e30a17" />
        <circle cx="101" cy="-2" r="2" fill="#ffffff" />
      </g>

      {/* Underwater Seabed Strip */}
      <g transform="translate(0, 610)">
        <rect width="1200" height="140" fill="url(#grs9-deep)" />
        {/* Light rays underwater */}
        <polygon points="220,0 320,0 240,140 160,140" fill="#5fc8ff" opacity="0.08" />
        <polygon points="620,0 740,0 680,140 540,140" fill="#5fc8ff" opacity="0.08" />
        <polygon points="940,0 1040,0 990,140 880,140" fill="#5fc8ff" opacity="0.07" />

        {/* Seabed sand contour */}
        <path d="M0 105 Q220 82 480 108 T960 96 Q1100 88 1200 104 L1200 140 L0 140 Z" fill="#06294f" />

        {/* Rocks & Coral */}
        <g>
          <path d="M35 120 Q55 56 80 120 Z" fill="#2c7f7c" />
          <path d="M62 122 Q86 44 108 122 Z" fill="#42a596" />
          <ellipse cx="145" cy="126" rx="44" ry="18" fill="#18476e" />
          <path d="M840 125 Q865 62 885 125 Z" fill="#d96b75" />
          <path d="M870 125 Q895 72 918 125 Z" fill="#e88d7c" />
          <path d="M930 125 Q952 82 970 125 Z" fill="#48b8b0" />
        </g>

        {/* Small Striped Fish */}
        <g transform="translate(185, 62)">
          <ellipse cx="26" cy="18" rx="22" ry="14" fill="#f7cf4d" />
          <path d="M46 18 L62 6 L62 30 Z" fill="#4698e0" />
          <rect x="20" y="5" width="7" height="26" rx="3" fill="#2c6eb3" opacity="0.7" />
          <rect x="33" y="6" width="6" height="24" rx="3" fill="#2c6eb3" opacity="0.7" />
          <circle cx="14" cy="15" r="3" fill="#0c2a44" />
        </g>

        {/* Tiny Blue Fish */}
        <g transform="translate(360, 82)">
          <ellipse cx="16" cy="10" rx="14" ry="8" fill="#f29b4b" />
          <path d="M28 10 L38 3 L38 17 Z" fill="#f29b4b" />
          <circle cx="9" cy="8" r="2" fill="#0c2a44" />
        </g>

        {/* Shrimp */}
        <g transform="translate(560, 74)">
          <path d="M0 24 Q24 2 62 12 Q82 18 92 30" fill="none" stroke="#ff825c" strokeWidth="14" strokeLinecap="round" />
          <path d="M88 30 L108 24 M88 32 L106 38" stroke="#ff9d7a" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="6" cy="20" r="2.8" fill="#0c2a44" />
          <path d="M24 20 l-4 14 M40 20 l-2 15 M56 22 l2 14" stroke="#ff9d7a" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Sunken Anchor */}
        <g transform="translate(1030, 18)" fill="none" stroke="#6f8091" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="44" cy="16" r="10" />
          <path d="M44 26 L44 96" />
          <path d="M22 44 L66 44" />
          <path d="M12 72 Q22 104 44 102 Q66 104 76 72" />
          <path d="M8 78 L14 66 L22 76" fill="#6f8091" stroke="none" />
          <path d="M80 78 L74 66 L66 76" fill="#6f8091" stroke="none" />
        </g>
      </g>
    </svg>
  )
}
