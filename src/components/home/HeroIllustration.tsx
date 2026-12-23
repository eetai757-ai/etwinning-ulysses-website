import { useTranslation } from 'react-i18next'

/**
 * Decorative introduction to the journey (not a map): Naples and Vesuvius in the west,
 * Troy and the Dardanelles in the east, joined by Ulysses' route across the sea.
 */
export function HeroIllustration() {
  const { t } = useTranslation()
  return (
    <svg viewBox="0 0 800 560" role="img" aria-labelledby="hero-art-title" className="h-auto w-full">
      <title id="hero-art-title">{t('hero.illustrationAlt')}</title>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EBD7" />
          <stop offset="1" stopColor="#FAF8F2" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#277DA1" />
          <stop offset="1" stopColor="#123B5D" />
        </linearGradient>
        <linearGradient id="sail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FAF8F2" />
          <stop offset="1" stopColor="#E9D5B3" />
        </linearGradient>
        <clipPath id="frame">
          <rect width="800" height="560" rx="36" />
        </clipPath>
      </defs>

      <g clipPath="url(#frame)">
        <rect width="800" height="560" fill="url(#sky)" />

        {/* Sun and faint compass rose */}
        <circle cx="400" cy="150" r="64" fill="#E9D5B3" opacity="0.7" />
        <circle cx="400" cy="150" r="96" fill="none" stroke="#C96F4A" strokeOpacity="0.18" strokeDasharray="3 6" />
        <g transform="translate(400 150)" fill="#C96F4A" opacity="0.22">
          <path d="M0-120 6-10 0 0-6-10z" />
          <path d="M0 120 6 10 0 0-6 10z" />
          <path d="M-120 0-10 6 0 0-10-6z" />
          <path d="M120 0 10 6 0 0 10-6z" />
        </g>

        {/* Birds */}
        <g fill="none" stroke="#123B5D" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" className="animate-drift">
          <path d="M300 92q7-7 14 0q7-7 14 0" />
          <path d="M340 70q5-5 10 0q5-5 10 0" />
          <path d="M520 110q6-6 12 0q6-6 12 0" />
        </g>

        {/* WEST — Naples: Vesuvius and the city on the shore */}
        <path d="M-10 320 L70 250 Q95 228 118 246 L140 232 Q160 220 178 240 L262 320 Z" fill="#277DA1" opacity="0.35" />
        <path d="M-10 330 L60 275 Q92 248 120 270 L150 258 Q168 250 186 266 L250 330 Z" fill="#123B5D" opacity="0.85" />
        <path d="M118 246c-2-12 6-20 2-32M126 244c4-10-2-18 4-28" stroke="#123B5D" strokeOpacity="0.25" strokeWidth="3" fill="none" strokeLinecap="round" />
        <g fill="#FAF8F2" stroke="#123B5D" strokeWidth="1.5">
          <rect x="20" y="300" width="18" height="24" />
          <rect x="40" y="292" width="22" height="32" />
          <rect x="64" y="304" width="16" height="20" />
          <rect x="150" y="300" width="20" height="24" />
          <rect x="172" y="294" width="16" height="30" />
          <path d="M86 324v-26a14 14 0 0 1 28 0v26z" />
        </g>
        <g fill="#C96F4A">
          <rect x="44" y="300" width="5" height="6" />
          <rect x="53" y="300" width="5" height="6" />
          <rect x="176" y="302" width="5" height="6" />
        </g>

        {/* EAST — Troy: hill with walls, towers and the wooden horse */}
        <path d="M530 330 Q600 238 700 246 Q780 252 820 300 L820 330 Z" fill="#E9D5B3" />
        <path d="M560 330 Q620 270 700 272 Q770 276 820 316 L820 330 Z" fill="#C96F4A" opacity="0.35" />
        <g fill="#FAF8F2" stroke="#123B5D" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M610 286v-30h8v-6h8v6h8v-6h8v6h8v30z" />
          <path d="M650 286v-22h60v22z" />
          <path d="M650 264v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h4" fill="none" />
          <path d="M710 286v-42h8v-6h8v6h8v-6h8v42z" />
          <path d="M672 286v-12a8 8 0 0 1 16 0v12z" fill="#123B5D" />
        </g>
        {/* Trojan horse */}
        <g transform="translate(752 266)" fill="#C96F4A" stroke="#123B5D" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M0 0h26l4-14 8-4 2 6-4 4-2 8v14H0z" />
          <path d="M2 14v10M10 14v10M18 14v10M24 14v10" stroke="#123B5D" />
          <path d="M-6 26h40" stroke="#123B5D" strokeLinecap="round" />
          <circle cx="0" cy="28" r="2.5" fill="#123B5D" />
          <circle cx="28" cy="28" r="2.5" fill="#123B5D" />
        </g>

        {/* Sea */}
        <path d="M0 318 Q100 306 200 318 T400 318 T600 318 T800 318 V560 H0Z" fill="url(#sea)" />
        <g fill="none" stroke="#48B8B0" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round">
          <path d="M40 370q15-8 30 0t30 0" />
          <path d="M600 380q15-8 30 0t30 0" />
          <path d="M180 470q15-8 30 0t30 0" />
          <path d="M520 500q15-8 30 0t30 0" />
          <path d="M680 450q15-8 30 0" />
        </g>
        <g fill="none" stroke="#FAF8F2" strokeOpacity="0.18" strokeWidth="1.5">
          <path d="M0 410 Q100 398 200 410 T400 410 T600 410 T800 410" />
          <path d="M0 500 Q100 488 200 500 T400 500 T600 500 T800 500" />
        </g>

        {/* Ulysses' route: Troy → Naples */}
        <path
          d="M690 352 C600 470 470 360 400 420 S220 470 120 356"
          fill="none"
          stroke="#E9D5B3"
          strokeWidth="3"
          strokeDasharray="2 10"
          strokeLinecap="round"
          className="animate-dash"
        />
        <circle cx="690" cy="352" r="7" fill="#C96F4A" stroke="#FAF8F2" strokeWidth="3" />
        <circle cx="120" cy="356" r="7" fill="#48B8B0" stroke="#FAF8F2" strokeWidth="3" />

        {/* Partenope: a seashell on a rock near the gulf, with a siren's tail in the water */}
        <path d="M188 392q22-18 46-2l-4 14h-40z" fill="#0C2A44" />
        <g transform="translate(206 380)">
          <path d="M0 10 L-11-6 Q0-14 11-6Z" fill="#FAF8F2" stroke="#C96F4A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M0 10V-10M0 10-6-8M0 10 6-8" stroke="#C96F4A" strokeWidth="1" />
        </g>
        <path d="M248 404c8-14 22-14 26-4-8-2-14 2-16 10" fill="#48B8B0" opacity="0.9" />
        <path d="M274 400l10-8-2 12z" fill="#48B8B0" opacity="0.9" />

        {/* Ulysses' ship */}
        <g transform="translate(400 380)">
          <g className="animate-bob">
            <path d="M0-78v70" stroke="#123B5D" strokeWidth="3" strokeLinecap="round" />
            <path d="M3-74c26 12 40 34 42 62H3z" fill="url(#sail)" stroke="#123B5D" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M-3-66c-18 12-28 30-30 54h30z" fill="#FAF8F2" stroke="#123B5D" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M8-46h28" stroke="#C96F4A" strokeWidth="3" />
            <path d="M0-82l12 4-12 4z" fill="#C96F4A" />
            <path d="M-52-6h104c-4 10-16 22-34 22h-40c-16 0-26-10-30-22z" fill="#C96F4A" stroke="#123B5D" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-52-6c-8 0-12-8-10-14M52-6c8-2 12-10 10-16" stroke="#123B5D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <g fill="#FAF8F2" stroke="#123B5D" strokeWidth="1.2">
              <circle cx="-30" cy="2" r="4" />
              <circle cx="-14" cy="3" r="4" />
              <circle cx="2" cy="3" r="4" />
              <circle cx="18" cy="2" r="4" />
            </g>
            <path d="M-20 10l-10 14M-4 12l-8 14M12 12l-6 14" stroke="#123B5D" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <path d="M-70 26q18-8 36 0t36 0 36 0 34 0" fill="none" stroke="#FAF8F2" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Place labels */}
        <g fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="13" letterSpacing="2">
          <g transform="translate(60 528)">
            <rect x="-14" y="-18" width="200" height="28" rx="14" fill="#FAF8F2" opacity="0.92" />
            <text fill="#123B5D">{t('hero.naples').toUpperCase()}</text>
          </g>
          <g transform="translate(560 528)">
            <rect x="-14" y="-18" width="210" height="28" rx="14" fill="#FAF8F2" opacity="0.92" />
            <text fill="#123B5D">{t('hero.troy').toUpperCase()}</text>
          </g>
          <text x="400" y="472" textAnchor="middle" fill="#FAF8F2" opacity="0.7" fontSize="12" letterSpacing="5" fontStyle="italic" fontFamily="Fraunces, serif" fontWeight="500">
            {t('hero.sea')}
          </text>
        </g>
      </g>
    </svg>
  )
}
