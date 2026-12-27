/**
 * Programmatic SVG illustration recreating the `bs1` Quiz & Leaderboard Banner Card scene:
 * - Bright blue Mediterranean sky with soft clouds and flying seagulls
 * - Sunlit island castle/fortress across the turquoise sea
 * - Coastal hills/tower on the far right
 * - Stone coastal terrace in the right foreground
 * - Two friendly stylized characters shaking hands beneath waving Turkish & Italian flags
 */
export function QuizBannerArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 560"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="bs1-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#025bc0" />
          <stop offset="48%" stopColor="#0e86e8" />
          <stop offset="100%" stopColor="#5cc3ff" />
        </linearGradient>
        <linearGradient id="bs1-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1ca8d8" />
          <stop offset="45%" stopColor="#0d79c4" />
          <stop offset="100%" stopColor="#054e9c" />
        </linearGradient>
        <linearGradient id="bs1-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e6d0" />
          <stop offset="100%" stopColor="#cbb18e" />
        </linearGradient>
        <linearGradient id="bs1-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6ba19d" />
          <stop offset="100%" stopColor="#35687a" />
        </linearGradient>
        <linearGradient id="bs1-pole" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b07d2f" />
          <stop offset="50%" stopColor="#f7d377" />
          <stop offset="100%" stopColor="#946522" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1200" height="560" fill="url(#bs1-sky)" />

      {/* Soft sunlit clouds */}
      <g fill="#ffffff" opacity="0.82">
        <ellipse cx="520" cy="300" rx="56" ry="20" />
        <ellipse cx="556" cy="292" rx="40" ry="24" />
        <ellipse cx="690" cy="260" rx="64" ry="22" />
        <ellipse cx="732" cy="248" rx="44" ry="24" />
        <ellipse cx="1090" cy="220" rx="76" ry="26" />
        <ellipse cx="1142" cy="206" rx="46" ry="26" />
      </g>

      {/* Seagulls */}
      <g fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M465 92 q18 -18 32 -2 q16 -18 36 -4" />
        <path d="M775 72 q12 -14 22 -2 q12 -14 26 -2" strokeWidth="3.5" />
        <path d="M1070 112 q15 -14 28 -2 q14 -14 30 -3" strokeWidth="3.5" />
      </g>

      {/* Far background coastal hills */}
      <path d="M350 400 Q460 325 570 365 Q680 315 800 360 Q930 310 1080 350 L1200 330 L1200 430 L350 430 Z" fill="url(#bs1-hill)" opacity="0.55" />

      {/* Right background castle/tower */}
      <g transform="translate(1070, 260)">
        <rect x="28" y="34" width="46" height="90" fill="#dfc398" />
        <rect x="22" y="24" width="58" height="12" fill="#c7a575" />
        <rect x="38" y="48" width="8" height="16" rx="4" fill="#6b4e35" />
        <rect x="56" y="48" width="8" height="16" rx="4" fill="#6b4e35" />
        <path d="M12 122 L28 122 L28 66 L12 66 Z" fill="#cfa97b" />
        <path d="M74 122 L98 122 L98 58 L74 58 Z" fill="#e6cfa9" />
      </g>

      {/* Island Castle/Fortress across the sea */}
      <g transform="translate(360, 285)">
        {/* Island base */}
        <path d="M-20 120 Q50 75 130 82 Q210 68 295 85 Q335 95 350 120 Z" fill="#3a7d5c" />
        <path d="M10 120 Q80 98 180 100 Q260 96 330 120 Z" fill="#2d6349" />
        {/* Fortress walls & towers */}
        <rect x="45" y="64" width="44" height="44" fill="#e8cfa8" />
        <polygon points="40,64 67,44 94,64" fill="#c96f4a" />
        <rect x="89" y="54" width="90" height="54" fill="#f1dcba" />
        <rect x="115" y="24" width="42" height="84" fill="#e2c598" />
        <rect x="110" y="18" width="52" height="8" fill="#c4a170" />
        <rect x="179" y="60" width="70" height="48" fill="#e8cfa8" />
        <polygon points="184,60 214,40 244,60" fill="#b85a3a" />
        <rect x="249" y="72" width="38" height="36" fill="#d9bb8d" />
        {/* Windows */}
        <g fill="#5b4632">
          <rect x="62" y="74" width="7" height="11" rx="3" />
          <rect x="128" y="38" width="6" height="10" rx="3" />
          <rect x="142" y="38" width="6" height="10" rx="3" />
          <rect x="130" y="62" width="12" height="16" rx="6" />
          <rect x="196" y="74" width="8" height="12" rx="4" />
          <rect x="218" y="74" width="8" height="12" rx="4" />
        </g>
        {/* Foliage tufts */}
        <g fill="#2e704c">
          <circle cx="32" cy="100" r="14" />
          <circle cx="96" cy="102" r="12" />
          <circle cx="174" cy="102" r="15" />
          <circle cx="292" cy="100" r="14" />
        </g>
      </g>

      {/* Turquoise Mediterranean Sea */}
      <rect x="0" y="400" width="1200" height="160" fill="url(#bs1-sea)" />
      {/* Sunlit water shimmer lines */}
      <g fill="none" stroke="#9be5ff" strokeLinecap="round" opacity="0.55">
        <path d="M40 426 h140" strokeWidth="3" />
        <path d="M260 442 h190" strokeWidth="3.5" />
        <path d="M490 420 h120" strokeWidth="2.5" />
        <path d="M120 478 h220" strokeWidth="4" />
        <path d="M420 492 h160" strokeWidth="3" />
        <path d="M220 526 h240" strokeWidth="4" />
        <path d="M560 512 h110" strokeWidth="3" />
      </g>

      {/* Right Stone Coastal Terrace */}
      <g>
        <path d="M640 500 L720 456 Q880 434 1080 454 L1200 472 L1200 560 L640 560 Z" fill="#8b7355" />
        <path d="M660 486 Q870 446 1130 470 L1185 486 Q960 528 690 508 Z" fill="url(#bs1-stone)" />
        {/* Stone block joints */}
        <path d="M740 486 L760 502 M830 476 L840 506 M930 472 L935 508 M1030 476 L1022 508 M710 518 L730 558 M820 516 L828 560 M940 520 L934 560 M1060 516 L1068 560" stroke="#7d6447" strokeWidth="2.5" opacity="0.5" />
        {/* Green bushes at terrace edge */}
        <g fill="#367a4e">
          <circle cx="678" cy="524" r="18" />
          <circle cx="704" cy="534" r="14" />
          <circle cx="1115" cy="512" r="22" />
          <circle cx="1148" cy="522" r="18" />
        </g>
        {/* Small coastal tree on right */}
        <rect x="1126" y="420" width="9" height="64" rx="4" fill="#6b442a" />
        <g fill="#2e7343">
          <circle cx="1130" cy="402" r="28" />
          <circle cx="1108" cy="414" r="20" />
          <circle cx="1152" cy="416" r="20" />
        </g>
      </g>

      {/* Flag Poles */}
      <g>
        {/* Turkish Flag Pole */}
        <rect x="752" y="138" width="10" height="330" rx="5" fill="url(#bs1-pole)" />
        <circle cx="757" cy="134" r="9" fill="#f7d377" stroke="#946522" strokeWidth="2" />
        <ellipse cx="757" cy="466" rx="22" ry="7" fill="#c99b44" />

        {/* Waving Turkish Flag */}
        <g transform="translate(760, 148)">
          <path d="M0 0 Q55 -16 112 4 T182 -6 L182 104 Q125 118 68 100 T0 112 Z" fill="#e30a17" />
          <path d="M0 0 Q55 -16 112 4 T182 -6 L182 14 Q125 24 68 14 T0 18 Z" fill="#ff3b47" opacity="0.28" />
          {/* Crescent & Star */}
          <circle cx="76" cy="56" r="27" fill="#ffffff" />
          <circle cx="83" cy="56" r="22" fill="#e30a17" />
          <polygon points="116,46 120,54 128,54 122,59 124,67 116,62 108,67 110,59 104,54 112,54" fill="#ffffff" />
        </g>

        {/* Italian Flag Pole */}
        <rect x="968" y="138" width="10" height="330" rx="5" fill="url(#bs1-pole)" />
        <circle cx="973" cy="134" r="9" fill="#f7d377" stroke="#946522" strokeWidth="2" />
        <ellipse cx="973" cy="466" rx="22" ry="7" fill="#c99b44" />

        {/* Waving Italian Flag */}
        <g transform="translate(976, 148)">
          <path d="M0 2 Q42 -12 58 -4 L58 108 Q30 112 0 110 Z" fill="#009246" />
          <path d="M58 -4 Q90 8 118 2 L118 112 Q88 114 58 108 Z" fill="#ffffff" />
          <path d="M118 2 Q148 -6 172 -10 L172 100 Q144 108 118 112 Z" fill="#ce2b37" />
          <path d="M0 2 Q50 -14 110 2 T172 -10 L172 8 Q110 18 50 4 T0 18 Z" fill="#000000" opacity="0.08" />
        </g>
      </g>

      {/* Two friendly stylized characters shaking hands */}
      <g>
        {/* Left Character (Turkish Explorer / Ambassador) */}
        <g transform="translate(760, 272)">
          {/* Shadow */}
          <ellipse cx="52" cy="196" rx="34" ry="8" fill="#5e4a34" opacity="0.35" />
          {/* Legs */}
          <rect x="30" y="142" width="18" height="44" rx="8" fill="#3a4f3f" />
          <rect x="54" y="142" width="18" height="44" rx="8" fill="#3a4f3f" />
          {/* Boots */}
          <ellipse cx="38" cy="188" rx="14" ry="9" fill="#2c241d" />
          <ellipse cx="64" cy="188" rx="14" ry="9" fill="#2c241d" />
          {/* Torso / Jacket */}
          <rect x="24" y="88" width="54" height="58" rx="18" fill="#4f6d4a" />
          <rect x="24" y="128" width="54" height="8" rx="3" fill="#3d2c1e" />
          <rect x="46" y="126" width="10" height="12" rx="2" fill="#d4a64e" />
          {/* Back Arm */}
          <rect x="12" y="96" width="16" height="40" rx="8" fill="#456140" />
          <circle cx="20" cy="138" r="8" fill="#f7c9a8" />
          {/* Extended Handshake Arm */}
          <path d="M72 104 L112 122" stroke="#4f6d4a" strokeWidth="16" strokeLinecap="round" />
          <circle cx="114" cy="123" r="9" fill="#f7c9a8" />
          {/* Head */}
          <circle cx="52" cy="52" r="36" fill="#fbd2b6" />
          {/* Hair / Beret */}
          <path d="M16 42 Q26 10 64 12 Q88 18 90 42 Q66 30 16 42 Z" fill="#2f3a34" />
          <circle cx="52" cy="24" r="9" fill="#e30a17" />
          <circle cx="53" cy="24" r="4.5" fill="#ffffff" />
          <circle cx="55" cy="24" r="3.5" fill="#e30a17" />
          {/* Friendly Face */}
          <circle cx="44" cy="54" r="4.5" fill="#2b211a" />
          <circle cx="64" cy="54" r="4.5" fill="#2b211a" />
          <circle cx="45.5" cy="52.5" r="1.5" fill="#ffffff" />
          <circle cx="65.5" cy="52.5" r="1.5" fill="#ffffff" />
          <ellipse cx="36" cy="64" rx="5.5" ry="3.2" fill="#f2998d" opacity="0.55" />
          <ellipse cx="72" cy="64" rx="5.5" ry="3.2" fill="#f2998d" opacity="0.55" />
          <path d="M46 66 Q54 74 63 66" fill="none" stroke="#8a4b38" strokeWidth="2.8" strokeLinecap="round" />
        </g>

        {/* Right Character (Italian Explorer / Ambassador) */}
        <g transform="translate(888, 272)">
          {/* Shadow */}
          <ellipse cx="52" cy="196" rx="34" ry="8" fill="#5e4a34" opacity="0.35" />
          {/* Legs */}
          <rect x="30" y="142" width="18" height="44" rx="8" fill="#9c7e4e" />
          <rect x="54" y="142" width="18" height="44" rx="8" fill="#9c7e4e" />
          {/* Boots */}
          <ellipse cx="38" cy="188" rx="14" ry="9" fill="#473322" />
          <ellipse cx="64" cy="188" rx="14" ry="9" fill="#473322" />
          {/* Torso / Jacket */}
          <rect x="24" y="88" width="54" height="58" rx="18" fill="#c9a568" />
          <rect x="24" y="128" width="54" height="8" rx="3" fill="#5c4228" />
          <rect x="46" y="126" width="10" height="12" rx="2" fill="#e5c171" />
          {/* Back Arm */}
          <rect x="74" y="96" width="16" height="40" rx="8" fill="#b89458" />
          <circle cx="82" cy="138" r="8" fill="#f7c9a8" />
          {/* Extended Handshake Arm */}
          <path d="M30 104 L-12 122" stroke="#c9a568" strokeWidth="16" strokeLinecap="round" />
          <circle cx="-12" cy="123" r="9" fill="#f7c9a8" />
          {/* Head */}
          <circle cx="52" cy="52" r="36" fill="#fbd2b6" />
          {/* Helmet / Hat with Italian colors */}
          <path d="M14 44 Q18 10 52 10 Q86 10 90 44 Z" fill="#b89254" />
          <rect x="12" y="38" width="80" height="9" rx="4.5" fill="#9c7940" />
          {/* Italian Flag badge */}
          <rect x="40" y="20" width="8" height="12" rx="1" fill="#009246" />
          <rect x="48" y="20" width="8" height="12" fill="#ffffff" />
          <rect x="56" y="20" width="8" height="12" rx="1" fill="#ce2b37" />
          {/* Friendly Face */}
          <circle cx="40" cy="54" r="4.5" fill="#2b211a" />
          <circle cx="60" cy="54" r="4.5" fill="#2b211a" />
          <circle cx="41.5" cy="52.5" r="1.5" fill="#ffffff" />
          <circle cx="61.5" cy="52.5" r="1.5" fill="#ffffff" />
          <ellipse cx="32" cy="64" rx="5.5" ry="3.2" fill="#f2998d" opacity="0.55" />
          <ellipse cx="68" cy="64" rx="5.5" ry="3.2" fill="#f2998d" opacity="0.55" />
          <path d="M42 66 Q50 74 59 66" fill="none" stroke="#8a4b38" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
