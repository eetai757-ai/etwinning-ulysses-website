import { Layer } from './ParallaxStage'

/** A wooden horse on wheels, drawn with shaded wood planes so it reads as a solid object. Original artwork. */
export function TrojanHorse3D({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id="th-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a468" /><stop offset="1" stopColor="#a8703a" />
        </linearGradient>
        <linearGradient id="th-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d5a2b" /><stop offset="1" stopColor="#6b4424" />
        </linearGradient>
      </defs>
      <Layer dx={-3}>
        <ellipse cx="165" cy="224" rx="118" ry="11" fill="#000" opacity=".22" />
      </Layer>
      {/* far legs: darker, further away */}
      <Layer dx={-2} dy={-1}>
        <rect x="120" y="136" width="15" height="46" rx="4" fill="url(#th-dark)" />
        <rect x="190" y="136" width="15" height="46" rx="4" fill="url(#th-dark)" />
        <path d="M196 62l40-30 22 8-6 26z" fill="url(#th-dark)" opacity=".85" />
      </Layer>
      {/* platform and wheels */}
      <Layer dx={1}>
        <rect x="58" y="180" width="212" height="14" rx="3" fill="#b6773d" />
        <rect x="58" y="194" width="212" height="8" fill="#6b4424" />
        {[96, 164, 232].map((x) => (
          <g key={x}>
            <circle cx={x} cy="207" r="15" fill="#4a2f18" />
            <circle cx={x} cy="207" r="10" fill="#8d5a2b" />
            <path d={`M${x - 10} 207h20M${x} 197v20`} stroke="#4a2f18" strokeWidth="2" />
          </g>
        ))}
      </Layer>
      {/* body, neck and head */}
      <Layer dx={4} dy={1}>
        <rect x="76" y="88" width="160" height="60" rx="20" fill="url(#th-wood)" />
        <path d="M92 108h128M92 126h128" stroke="#8d5a2b" strokeWidth="1.6" opacity=".7" />
        <path d="M206 98 252 42l30 10 18 22-8 14-28-6-14 12 6 28-48-12z" fill="url(#th-wood)" />
        <path d="M262 58l24-18 4 24z" fill="#8d5a2b" />
        <path d="M252 42l-8 10 10 4M244 60l8 6 8-6M234 78l8 8 8-8" fill="none" stroke="#6b4424" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="284" cy="64" r="3.4" fill="#2a1a0c" />
        <path d="M300 74l8 4-6 6z" fill="#6b4424" />
        <path d="M78 98q-26 6-22 40 10-18 24-24z" fill="#6b4424" />
        <rect x="182" y="92" width="6" height="16" rx="2" fill="#6b4424" opacity=".55" />
      </Layer>
      {/* near legs */}
      <Layer dx={6} dy={2}>
        <rect x="96" y="136" width="17" height="48" rx="4" fill="url(#th-wood)" />
        <rect x="208" y="136" width="17" height="48" rx="4" fill="url(#th-wood)" />
      </Layer>
    </svg>
  )
}

/** A single-sail ancient ship on layered waves. Original artwork. */
export function Ship3D({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id="sh-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9805a" /><stop offset="1" stopColor="#a9573a" />
        </linearGradient>
      </defs>
      <Layer dx={-5}>
        <path d="M0 150q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v60H0z" fill="#48b8b0" opacity=".55" />
      </Layer>
      <Layer dx={2} dy={-1}>
        <rect x="158" y="26" width="5" height="108" rx="2" fill="#e9d5b3" />
        <path d="M163 32c44 10 68 40 70 82h-70z" fill="#faf8f2" />
        <path d="M163 62c28 6 46 22 52 40h-52z" fill="#e9d5b3" opacity=".7" />
        <path d="M157 38c-30 8-48 32-50 70h50z" fill="#e9d5b3" />
        <path d="M163 26l22 6-22 7z" fill="#c96f4a" />
      </Layer>
      <Layer dx={4} dy={1}>
        <path d="M60 128h200c-6 26-28 42-52 44H112c-24-2-46-18-52-44z" fill="url(#sh-hull)" />
        <path d="M66 138h188" stroke="#faf8f2" strokeWidth="3" opacity=".55" />
        <path d="M260 128q14-12 8-28-12 10-14 28z" fill="#a9573a" />
        {[96, 132, 168, 204].map((x) => (
          <circle key={x} cx={x} cy="150" r="5" fill="#8f432b" />
        ))}
      </Layer>
      <Layer dx={9} dy={2}>
        <path d="M0 176q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v34H0z" fill="#277da1" opacity=".85" />
        <path d="M0 192q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v18H0z" fill="#123b5d" opacity=".9" />
      </Layer>
    </svg>
  )
}

/** A small Greek temple front with shaded columns. Original artwork. */
export function Temple3D({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 180" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id="tp-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d8c39d" /><stop offset=".45" stopColor="#faf8f2" /><stop offset="1" stopColor="#cdb88f" />
        </linearGradient>
      </defs>
      <Layer dx={-2}>
        <ellipse cx="120" cy="170" rx="104" ry="8" fill="#000" opacity=".2" />
      </Layer>
      <Layer dx={1}>
        <path d="M24 64 120 14l96 50z" fill="#e9d5b3" />
        <path d="M44 62 120 24l76 38z" fill="#c96f4a" opacity=".5" />
        <rect x="22" y="64" width="196" height="12" fill="#faf8f2" />
        <rect x="22" y="76" width="196" height="5" fill="#cdb88f" />
      </Layer>
      <Layer dx={4} dy={1}>
        {[38, 76, 114, 152, 190].map((x) => (
          <g key={x}>
            <rect x={x} y="81" width="16" height="6" fill="#e9d5b3" />
            <rect x={x + 2} y="87" width="12" height="62" fill="url(#tp-col)" />
            <rect x={x} y="149" width="16" height="5" fill="#cdb88f" />
          </g>
        ))}
      </Layer>
      <Layer dx={7} dy={2}>
        <rect x="14" y="154" width="212" height="7" fill="#e9d5b3" />
        <rect x="8" y="161" width="224" height="8" fill="#cdb88f" />
      </Layer>
    </svg>
  )
}
