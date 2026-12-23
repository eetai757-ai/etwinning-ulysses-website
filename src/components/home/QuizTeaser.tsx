import { Trophy } from 'lucide-react'
import { useDemoT } from '../../hooks/useDemoT'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Ship3D } from '../visual/Illustrations'
import { ParallaxStage } from '../visual/ParallaxStage'

/** Home-page entry to the quiz and leaderboard. */
export function QuizTeaser() {
  const { t } = useDemoT()
  return (
    <Section id="quiz" labelledBy="quiz-teaser-title">
      <Reveal>
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-navy text-ivory shadow-lift md:grid-cols-[1.2fr_1fr]">
          <div className="p-8 sm:p-12">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-ivory/10 text-sand"><Trophy className="size-6" aria-hidden /></span>
            <h2 id="quiz-teaser-title" className="mt-5 text-3xl text-ivory sm:text-4xl">{t('quizUi.teaserTitle')}</h2>
            <p className="mt-3 max-w-xl text-ivory/80">{t('quizUi.teaserText')}</p>
            <ButtonLink to="/quiz" variant="accent" size="lg" className="mt-7">{t('quizUi.teaserCta')}</ButtonLink>
          </div>
          <ParallaxStage className="self-end bg-ivory/8 px-6 pt-8">
            <Ship3D label={t('quizUi.teaserTitle')} className="mx-auto h-52 w-auto drop-shadow-[0_14px_14px_rgb(0_0_0/0.3)]" />
          </ParallaxStage>
        </div>
      </Reveal>
    </Section>
  )
}
