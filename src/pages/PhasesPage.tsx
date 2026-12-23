import { CalendarDays, Compass, Newspaper, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { PageHero } from '../components/content/PageHero'
import { PhaseDemoPanel, SAMPLE_TASKS } from '../components/demo/PhaseDemoPanel'
import { GalleryCard, PostCard } from '../components/content/PublicCards'
import { Button } from '../components/ui/Button'
import { DemoNotice } from '../components/ui/DemoBadge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Reveal } from '../components/ui/Reveal'
import { Container } from '../components/ui/Section'
import { accentStyles } from '../data/accents'
import { useDemoT } from '../hooks/useDemoT'
import { useLive } from '../hooks/useLive'
import { usePhases, useSettings } from '../hooks/useSettings'
import { cn } from '../lib/cn'
import { formatPhaseDate } from '../lib/dates'
import { listPublished } from '../services/api'

export default function PhasesPage() {
  const { t, i18n } = useTranslation()
  const phases = usePhases()
  const { year } = useSettings()
  const { t: td } = useDemoT()
  const [done, setDone] = useState<Record<string, boolean>>({})
  const toggle = (key: string) => setDone((d) => ({ ...d, [key]: !d[key] }))
  const totalTasks = phases.length * SAMPLE_TASKS.length
  const totalDone = Object.values(done).filter(Boolean).length
  const { data: items = [] } = useLive(() => listPublished(), ['items'])

  return (
    <>
      <PageHero icon={Compass} title={t('nav.phases')} intro={t('pages.phases.intro')}>
        <nav aria-label={t('nav.phases')} className="mt-8 flex flex-wrap justify-center gap-2">
          {phases.map((p) => (
            <Link key={p.id} to={`/phases#${p.id}`} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-heading ring-1 ring-heading/10 hover:bg-page">
              {p.number}. {t(`phases.items.${p.key}.title`)}
            </Link>
          ))}
        </nav>
      </PageHero>

      <Container className="pt-12">
        <DemoNotice text={td('phasesDemo.notice')} kind="sample" />
        <div className="mx-auto mt-6 max-w-3xl rounded-2xl bg-surface p-4 shadow-soft ring-1 ring-heading/8">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-heading">
            <span>{td('phasesDemo.overall')}</span>
            <span>{td('phasesDemo.tasksDone', { done: totalDone, total: totalTasks })}</span>
          </div>
          <ProgressBar value={totalDone} max={totalTasks} label={td('phasesDemo.overall')} />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-body/75">{td('phasesDemo.hint')}</p>
            <Button variant="outline" size="sm" onClick={() => setDone({})} disabled={totalDone === 0}><RotateCcw className="size-4" aria-hidden />{td('common.resetProgress')}</Button>
          </div>
        </div>
      </Container>

      <Container className="space-y-20 py-16">
        {phases.map((p) => {
          const a = accentStyles[p.accent]
          const Icon = p.icon
          const posts = items.filter((i) => i.phase === p.number && i.type === 'post')
          const gallery = items.filter((i) => i.phase === p.number && i.type === 'gallery').slice(0, 3)
          return (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="scroll-mt-28">
              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start">
                <span className={cn('inline-flex size-16 items-center justify-center rounded-3xl text-white shadow-soft', a.bg)}>
                  <Icon className="size-7" aria-hidden />
                </span>
                <div>
                  <p className={cn('text-xs font-bold tracking-[0.16em] uppercase', a.text)}>
                    {t('phases.phase')} {p.number}
                    <span className="ml-3 inline-flex items-center gap-1 text-body/55 normal-case tracking-normal">
                      <CalendarDays className="size-3.5" aria-hidden /> {formatPhaseDate(p.date, i18n.resolvedLanguage ?? 'en', year)}
                    </span>
                  </p>
                  <h2 id={`${p.id}-h`} className="mt-1 text-3xl font-semibold">{t(`phases.items.${p.key}.title`)}</h2>
                  <p className="mt-3 max-w-3xl text-body/70">{t(`phases.items.${p.key}.desc`)}</p>
                  <Reveal><PhaseDemoPanel phase={p} done={done} onToggle={toggle} /></Reveal>
                </div>
              </div>

              {posts.length === 0 && gallery.length === 0 ? (
                <p className="mt-8 flex items-center gap-2 rounded-2xl border border-dashed border-heading/20 bg-surface px-5 py-4 text-sm text-body/55">
                  <Newspaper className="size-4" aria-hidden /> {t('content.phaseEmpty')}
                </p>
              ) : (
                <div className="mt-8 space-y-6">
                  {posts.length > 0 && (
                    <div className="grid gap-6 lg:grid-cols-2">
                      {posts.map((i) => <PostCard key={i.id} item={i} />)}
                    </div>
                  )}
                  {gallery.length > 0 && (
                    <ul className="grid gap-5 sm:grid-cols-3">
                      {gallery.map((i) => <li key={i.id}><GalleryCard item={i} /></li>)}
                    </ul>
                  )}
                </div>
              )}
            </section>
          )
        })}
      </Container>
    </>
  )
}
