import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { formatPhaseDate, phases } from '@/data/phases'
import { icons } from '@/lib/icons'
import { cn } from '@/lib/utils'

/** Vertical on mobile, horizontal on large screens. */
export function ProjectTimeline({ showHeading = true }: { showHeading?: boolean }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage ?? 'en'
  return (
    <section id="phases" aria-labelledby={showHeading ? "phases-title" : undefined} className="section-y">
      <div className="container-page">
        {showHeading && <SectionHeading id="phases-title" title={t('phases.title')} subtitle={t('phases.intro')} />}
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5">
          <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 border-l-2 border-dashed border-sea/40 lg:bottom-auto lg:left-6 lg:right-6 lg:top-6 lg:h-0.5 lg:w-auto lg:border-l-0 lg:border-t-2" />
          {phases.map((p) => {
            const Icon = icons[p.icon]
            return (
              <li key={p.id} className="relative pl-16 lg:pl-0 lg:pt-16">
                <span className={cn('absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white ring-4 ring-ivory', p.accent)}>
                  {p.number}
                </span>
                <Card className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-sea">{t('phases.phase')} {p.number}</span>
                    <Icon className="h-6 w-6 text-terracotta" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 text-xl font-semibold">{t(`phases.${p.id}.title`)}</h3>
                  <p className="mt-1 text-sm font-semibold text-terracotta-700">
                    <time>{formatPhaseDate(p, locale)}</time>
                  </p>
                  <p className="mt-3 flex-1 text-[0.97rem] text-ink/85">{t(`phases.${p.id}.text`)}</p>
                  <Link to={`/phases#${p.id}`} className="mt-4 inline-flex items-center gap-1.5 rounded font-semibold text-navy hover:text-sea">
                    {t('phases.explore')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">: {t(`phases.${p.id}.title`)}</span>
                  </Link>
                </Card>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
