import { useTranslation } from 'react-i18next'

/** Decorative SVG: Troy and the Dardanelles (left), a Ulysses-style ship, the Gulf of Naples with Vesuvius (right). Not a real map. */
export function HeroIllustration() {
  const { t } = useTranslation()
  return (
    <svg viewBox="0 0 600 460" role="img" aria-label={t('hero.art')} className="h-auto w-full">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#277DA1" /><stop offset="1" stopColor="#0d2c47" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9D5B3" stopOpacity=".95" /><stop offset="1" stopColor="#FAF8F2" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <rect width="600" height="460" rx="36" fill="url(#sea)" />
      <rect width="600" height="250" rx="36" fill="url(#sky)" opacity=".28" />
      <circle cx="330" cy="92" r="34" fill="#E9D5B3" opacity=".9" />

      {/* Troy and the Dardanelles shore */}
      <path d="M0 190h70q30 10 45 50t20 80l-10 60q-30 20-125 10z" fill="#E9D5B3" />
      <g fill="#C96F4A">
        <rect x="24" y="130" width="22" height="64" /><rect x="62" y="146" width="22" height="48" />
        <path d="M22 130h26v-8h-6v4h-4v-4h-6v4h-4v-4h-6zM60 146h26v-8h-6v4h-4v-4h-6v4h-4v-4h-6z" />
      </g>
      <text x="22" y="292" fontSize="17" fontWeight="700" fill="#123B5D" fontFamily="Fraunces, serif">Troy</text>
      <text x="22" y="314" fontSize="12" fill="#123B5D" fontFamily="Source Sans 3, sans-serif">Dardanelles</text>

      {/* Gulf of Naples with Vesuvius */}
      <path d="M600 170L575 160 548 110 520 156 478 232q-18 40-6 74l-10 70q60 20 138 10z" fill="#E9D5B3" />
      <path d="M548 110l-14 22q14 8 28 0z" fill="#C96F4A" />
      <text x="486" y="352" fontSize="17" fontWeight="700" fill="#123B5D" fontFamily="Fraunces, serif">Naples</text>

      {/* Maritime route */}
      <path d="M128 300C190 400 300 130 470 300" fill="none" stroke="#E9D5B3" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
      <circle cx="128" cy="300" r="7" fill="#C96F4A" stroke="#FAF8F2" strokeWidth="3" />
      <circle cx="470" cy="300" r="7" fill="#C96F4A" stroke="#FAF8F2" strokeWidth="3" />

      {/* Ship */}
      <g className="animate-bob" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path d="M232 248h116l-18 26h-80z" fill="#C96F4A" />
        <rect x="288" y="172" width="4" height="76" fill="#FAF8F2" />
        <path d="M292 176l46 56h-46z" fill="#FAF8F2" /><path d="M286 184l-36 48h36z" fill="#E9D5B3" />
        <path d="M292 172l16 5-16 5z" fill="#48B8B0" />
      </g>

      {/* Waves + Siren tail rising near Naples */}
      <g fill="none" stroke="#48B8B0" strokeLinecap="round" strokeWidth="3" opacity=".8">
        <path d="M150 380q15-12 30 0t30 0 30 0 30 0" /><path d="M250 410q15-12 30 0t30 0 30 0" /><path d="M60 420q15-12 30 0t30 0" />
      </g>
      <g className="animate-drift">
        <path d="M392 388q-8-34 6-52 6 22 22 28 12-10 14-26 8 30-14 54z" fill="#48B8B0" />
        <path d="M392 388q14-8 28-4t26-12v14q-26 12-54 2z" fill="#277DA1" opacity=".5" />
      </g>
    </svg>
  )
}
