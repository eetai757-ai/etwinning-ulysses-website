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
                <defs><linearGradient id="friendSky" x2="0" y2="1"><stop stopColor="#1595ec"/><stop offset="1" stopColor="#73d5f4"/></linearGradient></defs>
                <rect width="700" height="430" fill="url(#friendSky)"/>
                <path d="M0 280 Q120 250 250 280 T500 275 T700 265 V430 H0Z" fill="#0876bd"/>
                <path d="M0 320 Q130 300 270 320 T550 315 T700 320" fill="none" stroke="#a6e9ff" strokeWidth="5" opacity=".7"/>
                <path d="M0 250 L65 215 130 225 190 190 260 250Z M470 250 L530 195 590 210 650 170 700 220V275Z" fill="#427c66"/>
                <path d="M55 245 L75 190 120 190 135 245Z M575 245 L590 175 645 175 660 245Z" fill="#f0c98b" stroke="#986c4a" strokeWidth="5"/>
                <g transform="translate(270 55)">
                  <path d="M20 15 V310 M150 15 V310" stroke="#e7e6d9" strokeWidth="9"/>
                  <path d="M25 25 Q80 5 145 25 V95 Q80 115 25 95Z" fill="#e51b36"/>
                  <path d="M155 25 Q220 5 280 25 V95 Q220 115 155 95Z" fill="#169b62"/>
                  <path d="M220 25 V95 H280 V25Z" fill="#ed2939"/>
                  <path d="M75 44 l8 -15 8 15 16 0 -13 10 5 16 -16 -10 -15 10 5 -16 -13 -10Z" fill="white"/>
                  <path d="M80 48 a19 19 0 1 0 0 28 a15 15 0 1 1 0 -28" fill="white"/>
                </g>
                <g transform="translate(280 175)">
                  <circle cx="58" cy="48" r="42" fill="#f7c49e"/><path d="M17 45 Q18 -8 65 5 Q100 14 100 50 Q80 24 17 45Z" fill="#283746"/>
                  <circle cx="44" cy="50" r="5" fill="#172b40"/><circle cx="72" cy="50" r="5" fill="#172b40"/><path d="M49 69 Q59 78 70 68" fill="none" stroke="#9e4d43" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M25 95 Q58 78 92 95 L105 205 H10Z" fill="#365b3c"/><path d="M20 110 L-10 160 5 170 42 130 M90 110 L130 150 118 164 78 135" fill="none" stroke="#365b3c" strokeWidth="20" strokeLinecap="round"/>
                  <path d="M35 205 L30 250 M78 205 L85 250" stroke="#273b4b" strokeWidth="18" strokeLinecap="round"/>
                  <path d="M15 5 Q55 -20 98 8 L91 22 H20Z" fill="#1c2e3e"/>
                  <path d="M40 5 H77" stroke="#e51b36" strokeWidth="8"/>
                </g>
                <g transform="translate(455 175)">
                  <circle cx="58" cy="48" r="42" fill="#f4c39d"/><path d="M17 45 Q18 -8 65 5 Q100 14 100 50 Q80 24 17 45Z" fill="#6c4226"/>
                  <circle cx="44" cy="50" r="5" fill="#172b40"/><circle cx="72" cy="50" r="5" fill="#172b40"/><path d="M49 69 Q59 78 70 68" fill="none" stroke="#9e4d43" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M25 95 Q58 78 92 95 L105 205 H10Z" fill="#c89b50"/><path d="M20 110 L-10 160 5 170 42 130 M90 110 L130 150 118 164 78 135" fill="none" stroke="#c89b50" strokeWidth="20" strokeLinecap="round"/>
                  <path d="M35 205 L30 250 M78 205 L85 250" stroke="#554333" strokeWidth="18" strokeLinecap="round"/>
                  <path d="M10 20 Q15 -25 62 -20 Q105 -18 110 20Z" fill="#d9a44e" stroke="#805d30" strokeWidth="5"/>
                  <path d="M42 -4 H78" stroke="#169b62" strokeWidth="8"/>
                </g>
                <path d="M365 325 Q390 300 410 325" fill="none" stroke="#f5d4b3" strokeWidth="15" strokeLinecap="round"/>
                <path d="M0 370 Q130 350 250 370 T500 370 T700 360" fill="none" stroke="#d6f5ff" strokeWidth="4" opacity=".6"/>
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
