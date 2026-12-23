import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useDemoT } from '../../hooks/useDemoT'
import { ButtonLink } from '../ui/Button'
import { accentStyles } from '../../data/accents'
import { studentGroups } from '../../data/studentGroups'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function StudentGroups() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  return (
    <Section id="groups" labelledBy="groups-title">
      <Reveal>
        <SectionHeading id="groups-title" eyebrow={t('groups.eyebrow')} title={t('groups.title')} description={t('groups.description')} />
      </Reveal>
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {studentGroups.map((g, i) => {
          const a = accentStyles[g.accent]
          const Icon = g.icon
          const activities = t(`groups.items.${g.key}.activities`, { returnObjects: true }) as string[]
          return (
            <li key={g.id}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-heading/8 bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className={cn('relative px-7 pt-7 pb-6', a.soft)}>
                    <span aria-hidden className="absolute top-3 right-6 font-display text-[6rem] leading-none font-semibold text-heading/[0.07]">
                      {g.letter}
                    </span>
                    <span className={cn('inline-flex size-12 items-center justify-center rounded-2xl text-white', a.bg)}>
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <p className={cn('mt-5 text-xs font-bold tracking-[0.16em] uppercase', a.text)}>
                      {t('groups.group')} {g.letter}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold">{t(`groups.items.${g.key}.name`)}</h3>
                    <p className="mt-3 inline-flex rounded-full bg-surface px-3 py-1 text-xs font-bold text-heading shadow-sm">
                      {t(`groups.items.${g.key}.age`)}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col px-7 pt-5 pb-7">
                    <p className="text-sm leading-relaxed text-body/75">{t(`groups.items.${g.key}.audience`)}</p>
                    <p className="mt-5 text-xs font-bold tracking-[0.14em] text-body/45 uppercase">{t(`groups.items.${g.key}.listLabel`)}</p>
                    <ul className="mt-3 space-y-2">
                      {Array.isArray(activities) &&
                        activities.map((act) => (
                          <li key={act} className="flex gap-2.5 text-sm text-body/80">
                            <Check className={cn('mt-0.5 size-4 shrink-0', a.text)} aria-hidden />
                            {act}
                          </li>
                        ))}
                    </ul>
                    {g.key === 'c' && <p className="mt-4 rounded-xl bg-warn-soft px-3 py-2 text-xs font-semibold text-warn ring-1 ring-warn-line">{td('groupsDemo.confirm')}</p>}
                    <ButtonLink to="/about#groups" variant="outline" size="sm" className="mt-auto self-start">{td('groupsDemo.tryActivities')}</ButtonLink>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
