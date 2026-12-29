import { Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../hooks/useAuth'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Container } from '../ui/Section'

export function QuizBannerSection() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const startHref = user ? '/quiz' : '/admin/login?reason=quiz&next=/quiz'

  return (
    <section aria-labelledby="quiz-banner-title" className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border-2 border-[#3fa5ff]/45 bg-[#0369c9] shadow-[0_20px_50px_-14px_rgba(3,105,201,0.45)]">
            <div aria-hidden className="absolute inset-y-0 right-0 w-full sm:w-[62%]">
              <svg aria-hidden="true" viewBox="0 0 700 430" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
                <defs>
                  <linearGradient id="quiz-atlas-sky" x2="0" y2="1"><stop stopColor="#0b315e"/><stop offset=".58" stopColor="#087da5"/><stop offset="1" stopColor="#0b526f"/></linearGradient>
                  <linearGradient id="quiz-atlas-sea" x2="0" y2="1"><stop stopColor="#35b8c6" stopOpacity=".7"/><stop offset="1" stopColor="#073d68"/></linearGradient>
                  <linearGradient id="quiz-atlas-land" x2="0" y2="1"><stop stopColor="#f1d6a0"/><stop offset="1" stopColor="#b77b4e"/></linearGradient>
                  <radialGradient id="quiz-atlas-glow"><stop stopColor="#ffe9a8" stopOpacity=".9"/><stop offset="1" stopColor="#ffe9a8" stopOpacity="0"/></radialGradient>
                  <filter id="quiz-atlas-shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
                </defs>
                <rect width="700" height="430" fill="url(#quiz-atlas-sky)"/>
                <circle cx="520" cy="92" r="120" fill="url(#quiz-atlas-glow)"/>
                <path d="M0 260 Q105 220 205 255 T410 246 T700 230 V430 H0Z" fill="url(#quiz-atlas-sea)"/>
                <path d="M0 305 Q120 282 235 306 T470 300 T700 286" fill="none" stroke="#b7f3ef" strokeWidth="3" opacity=".48"/>
                <path d="M0 355 Q140 332 270 355 T520 350 T700 340" fill="none" stroke="#8ce2e2" strokeWidth="2" opacity=".35"/>
                <path d="M0 220 L68 176 126 190 180 145 245 188 300 225Z" fill="#245f5d"/>
                <path d="M0 240 L75 194 132 206 185 163 250 205 302 240Z" fill="url(#quiz-atlas-land)"/>
                <path d="M472 235 L520 180 562 193 603 150 650 174 700 142 V255Z" fill="#285e58"/>
                <path d="M470 238 L526 194 566 206 610 166 652 190 700 160 V260Z" fill="url(#quiz-atlas-land)"/>
                <g opacity=".85" stroke="#815a3e" strokeWidth="3" fill="#e6b879">
                  <path d="M78 190 V145 H112 V190 M73 145 L95 126 117 145"/>
                  <path d="M126 202 V165 H153 V202 M121 165 L139 148 158 165"/>
                  <path d="M604 186 V130 H636 V186 M599 130 L620 108 641 130"/>
                </g>
                <path d="M98 235 Q235 175 355 220 T610 208" fill="none" stroke="#ffd477" strokeWidth="3" strokeDasharray="7 10" strokeLinecap="round"/>
                <path d="M98 235 Q235 175 355 220 T610 208" fill="none" stroke="#ffd477" strokeWidth="12" opacity=".16" filter="url(#quiz-atlas-shadow)"/>
                <g transform="translate(320 105)">
                  <circle cx="0" cy="0" r="52" fill="#f8d99c" opacity=".13"/>
                  <path d="M-38 20 Q0 6 38 20 L28 31 H-28Z" fill="#633e2b" stroke="#f7e4bc" strokeWidth="3"/>
                  <path d="M0 -56 V18 M-24 -25 V14 M24 -18 V14" stroke="#f7e4bc" strokeWidth="4"/>
                  <path d="M-2 -48 Q-52 -36 -31 6 L-2 4Z" fill="#fff0d0" stroke="#c49a62" strokeWidth="2"/>
                  <path d="M3 -42 Q48 -34 28 6 L3 4Z" fill="#f4d49c" stroke="#c49a62" strokeWidth="2"/>
                  <path d="M0 -58 L0 -72" stroke="#f7e4bc" strokeWidth="3"/>
                </g>
                <g transform="translate(545 90)">
                  <path d="M0 120 L22 35 43 120Z" fill="#d9e7dc" stroke="#f7e4bc" strokeWidth="3"/>
                  <path d="M17 55 L22 35 27 55Z" fill="#f4b65d"/>
                  <path d="M9 78 H35 M5 96 H39" stroke="#a4c7c1" strokeWidth="4"/>
                  <path d="M17 33 V16 H27 V33" fill="#fff0d0"/>
                </g>
                <g transform="translate(425 290)">
                  <path d="M0 34 Q48 3 94 34 V102 Q47 75 0 102Z" fill="#f6e8c7" stroke="#cda66e" strokeWidth="4"/>
                  <path d="M94 34 Q140 3 188 34 V102 Q141 75 94 102Z" fill="#fff3d8" stroke="#cda66e" strokeWidth="4"/>
                  <path d="M94 34 V102 M16 52 Q45 40 76 56 M112 56 Q143 40 172 52" fill="none" stroke="#b98a55" strokeWidth="2"/>
                  <path d="M28 22 Q46 5 65 22 M122 22 Q140 5 159 22" fill="none" stroke="#f4c66f" strokeWidth="3"/>
                </g>
                <g fill="#fff2d1" opacity=".72">
                  <circle cx="86" cy="76" r="2.5"/><circle cx="152" cy="92" r="2"/><circle cx="230" cy="62" r="2.5"/>
                  <circle cx="665" cy="70" r="2"/><circle cx="620" cy="300" r="2.5"/><circle cx="260" cy="325" r="2"/>
                </g>
                <path d="M0 405 Q150 386 300 405 T600 400 T700 395" fill="none" stroke="#d2f6ed" strokeWidth="3" opacity=".45"/>
              </svg>
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0260bd] via-[#0674d6]/95 via-48% to-[#0674d6]/15" />
            <div className="relative z-10 max-w-xl px-7 py-10 sm:px-12 sm:py-14">
              <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-sm"><Trophy className="size-7" aria-hidden /></span>
              <h2 id="quiz-banner-title" className="mt-5 font-display text-3xl leading-tight font-semibold text-balance !text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)] sm:text-[2.45rem]">{t('quiz.bannerTitle')}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-base">{t('quiz.bannerDesc')}</p>
              <div className="mt-7 flex flex-wrap gap-3"><ButtonLink to={startHref} size="lg" className="bg-[#f3762a] text-white shadow-[0_10px_24px_-6px_rgba(243,118,42,0.6)] hover:bg-[#dc621a]">{t('quiz.startBtn')}</ButtonLink></div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
