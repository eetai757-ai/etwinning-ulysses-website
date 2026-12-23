import { useTranslation } from 'react-i18next'
import { goals } from '../../data/project'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function EducationalGoals() {
  const { t } = useTranslation()
  return (
    <Section id="goals" labelledBy="goals-title">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
        <Reveal>
          <SectionHeading id="goals-title" align="left" eyebrow={t('goals.eyebrow')} title={t('goals.title')} description={t('goals.description')} />
        </Reveal>
        <ol className="grid gap-4 sm:grid-cols-2">
          {goals.map((g, i) => {
            const Icon = g.icon
            return (
              <li key={g.key}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="flex h-full gap-4 rounded-3xl border border-heading/8 bg-surface p-6 shadow-soft">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy text-sand">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-terracotta">0{i + 1}</p>
                      <h3 className="mt-0.5 font-sans text-base font-bold text-heading">{t(`goals.items.${g.key}.title`)}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-body/70">{t(`goals.items.${g.key}.desc`)}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
