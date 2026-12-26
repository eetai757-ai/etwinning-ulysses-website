import { useTranslation } from 'react-i18next'
import { usePhases } from '../../hooks/useSettings'
import { accentStyles } from '../../data/accents'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { PhaseCard } from './PhaseCard'

export function ProjectTimeline() {
  const { t } = useTranslation()
  const phases = usePhases()
  return (
    <Section id="journey" labelledBy="journey-title" className="wave-pattern relative bg-sand-light/60">
      <Reveal>
        <SectionHeading id="journey-title" eyebrow={t('phases.eyebrow')} title={t('phases.title')} description={t('phases.description')} />
      </Reveal>

      <ol className="relative mt-14 grid gap-6 lg:grid-cols-5 lg:gap-5">
        {/* connecting route line: vertical on mobile, horizontal on desktop */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-0 border-l-2 border-dashed border-navy/20 lg:hidden" />
        <span aria-hidden className="absolute top-[1.15rem] right-[10%] left-[10%] hidden h-0 border-t-2 border-dashed border-navy/20 lg:block" />

        {phases.map((phase, i) => (
          <li key={phase.id} id={phase.id} className="relative pl-12 lg:pl-0 lg:pt-14">
            <span
              aria-hidden
              className={cn(
                'absolute top-0 left-0 inline-flex size-9 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-sand-light lg:left-1/2 lg:-translate-x-1/2',
                accentStyles[phase.accent].bg,
              )}
            >
              {phase.number}
            </span>
            <Reveal delay={i * 0.07} className="h-full">
              <PhaseCard phase={phase} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
