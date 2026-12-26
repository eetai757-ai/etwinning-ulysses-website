import { Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Container } from '../ui/Section'

/**
 * Redesigned "Test Your Knowledge and Join the Leaderboard" banner inspired by the bs1 reference image.
 * Uses the bright Mediterranean coastal castle + Turkish & Italian handshake scene on the right
 * with clean localized typography (never relying on garbled AI text).
 */
export function QuizBannerSection() {
  const { t } = useTranslation()
  const bgUrl = `${import.meta.env.BASE_URL}assets/quiz-banner-bg.jpg`

  return (
    <section aria-labelledby="quiz-banner-title" className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#3fa5ff]/45 bg-[#0369c9] shadow-[0_20px_50px_-14px_rgba(3,105,201,0.45)]">
            <img
              src={bgUrl}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_55%]"
            />
            {/* Smooth sky-to-sea blue gradient overlay on the left side to cleanly cover any reference text and ensure crystal-clear readability */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0264c4] via-[#0674d6]/96 via-45% to-[#0674d6]/10"
            />

            <div className="relative z-10 max-w-xl px-7 py-10 sm:px-12 sm:py-14">
              <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-sm">
                <Trophy className="size-7" aria-hidden />
              </span>
              <h2
                id="quiz-banner-title"
                className="mt-5 font-display text-3xl leading-tight font-semibold text-balance !text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)] sm:text-[2.45rem]"
              >
                {t('quiz.bannerTitle')}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-base">
                {t('quiz.bannerDesc')}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink
                  to="/quiz"
                  size="lg"
                  className="bg-[#f3762a] text-white shadow-[0_10px_24px_-6px_rgba(243,118,42,0.6)] hover:bg-[#dc621a]"
                >
                  {t('quiz.startBtn')}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
