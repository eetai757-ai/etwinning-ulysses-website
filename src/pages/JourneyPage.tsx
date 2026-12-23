import { Map as MapIcon, Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { JourneyExplorer } from '../components/demo/JourneyExplorer'
import { PageHero } from '../components/content/PageHero'
import { ButtonLink } from '../components/ui/Button'
import { DemoNotice } from '../components/ui/DemoBadge'
import { Reveal } from '../components/ui/Reveal'
import { Container } from '../components/ui/Section'
import { useDemoT } from '../hooks/useDemoT'

export default function JourneyPage() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  return (
    <>
      <PageHero icon={MapIcon} title={t('nav.journey')} intro={td('journey.subtitle')} />
      <section className="py-12 sm:py-16">
        <Container className="max-w-5xl space-y-8">
          <DemoNotice text={td('journey.notice')} kind="prototype" />
          <JourneyExplorer />
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-navy p-6 text-ivory shadow-soft sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ivory/10 text-sand"><Trophy className="size-6" aria-hidden /></span>
                <div>
                  <h2 className="text-2xl text-ivory">{td('journey.quizCta')}</h2>
                  <p className="mt-1 text-ivory/80">{td('journey.quizCtaText')}</p>
                </div>
              </div>
              <ButtonLink to="/quiz" variant="accent" size="lg">{td('quizUi.teaserCta')}</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
