import { ArrowRight, CalendarDays } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { accentStyles } from '../../data/accents'
import { cn } from '../../lib/cn'
import { formatPhaseDate } from '../../lib/dates'
import { useSettings } from '../../hooks/useSettings'
import type { Phase } from '../../types'

export function PhaseCard({ phase }: { phase: Phase }) {
  const { t, i18n } = useTranslation()
  const { year } = useSettings()
  const a = accentStyles[phase.accent]
  const Icon = phase.icon
  const Secondary = phase.secondaryIcon

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-heading/8 bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      aria-labelledby={`${phase.id}-title`}
    >
      <span aria-hidden className={cn('absolute inset-x-0 top-0 h-1.5', a.bg)} />
      <Secondary aria-hidden className={cn('absolute -right-4 -bottom-4 size-28 opacity-[0.07] transition-transform duration-500 group-hover:rotate-6', a.text)} />

      <div className="flex items-start justify-between gap-3">
        <span className={cn('inline-flex size-12 items-center justify-center rounded-2xl', a.soft, a.text)}>
          <Icon className="size-6" aria-hidden />
        </span>
        <span className="font-display text-4xl leading-none font-semibold text-heading/12">0{phase.number}</span>
      </div>

      <p className={cn('mt-5 text-xs font-bold tracking-[0.16em] uppercase', a.text)}>
        {t('phases.phase')} {phase.number}
      </p>
      <h3 id={`${phase.id}-title`} className="mt-1.5 text-xl leading-snug font-semibold">
        {t(`phases.items.${phase.key}.title`)}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-body/70">{t(`phases.items.${phase.key}.desc`)}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-heading/8 pt-4">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-heading">
          <CalendarDays className="size-4 text-body/45" aria-hidden />
          <time>{formatPhaseDate(phase.date, i18n.resolvedLanguage ?? 'en', year)}</time>
        </span>
        <Link
          to={`/phases#${phase.id}`}
          className={cn('inline-flex items-center gap-1 text-sm font-bold whitespace-nowrap', a.text)}
          aria-label={`${t('phases.explore')}: ${t(`phases.items.${phase.key}.title`)}`}
        >
          {t('phases.explore')}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </article>
  )
}
