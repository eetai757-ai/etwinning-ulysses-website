import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { accentStyles } from '../../data/accents'
import { showcase } from '../../data/project'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function ProjectShowcase() {
  const { t } = useTranslation()
  return (
    <Section id="showcase" labelledBy="showcase-title" className="bg-sand-light/60">
      <Reveal>
        <SectionHeading id="showcase-title" eyebrow={t('showcase.eyebrow')} title={t('showcase.title')} description={t('showcase.description')} />
      </Reveal>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {showcase.map((item, i) => {
          const a = accentStyles[item.accent]
          const Icon = item.icon
          return (
            <li key={item.key}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/8 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className={cn('wave-pattern relative flex h-36 items-center justify-center', a.soft)}>
                    <span className="inline-flex size-16 items-center justify-center rounded-3xl bg-white shadow-soft transition-transform duration-300 group-hover:scale-105">
                      <Icon className={cn('size-7', a.text)} aria-hidden />
                    </span>
                    <span className="absolute top-4 left-4 rounded-full bg-white/85 px-2.5 py-1 text-[0.7rem] font-bold text-navy">
                      {t('phases.phase')} {item.phase}
                    </span>
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[0.7rem] font-bold text-ivory">
                      <Clock className="size-3" aria-hidden />
                      {t('common.comingSoon')}
                    </span>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-lg font-semibold">{t(`showcase.items.${item.key}.title`)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(`showcase.items.${item.key}.desc`)}</p>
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
