import { CalendarDays, Compass, Newspaper } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { PageHero } from '../components/content/PageHero'
import { GalleryCard, PostCard } from '../components/content/PublicCards'
import { Container } from '../components/ui/Section'
import { accentStyles } from '../data/accents'
import { useLive } from '../hooks/useLive'
import { usePhases, useSettings } from '../hooks/useSettings'
import { cn } from '../lib/cn'
import { formatPhaseDate } from '../lib/dates'
import { listPublished } from '../services/api'

export default function PhasesPage() {
  const { t, i18n } = useTranslation()
  const phases = usePhases()
  const { year } = useSettings()
  const { data: items = [] } = useLive(() => listPublished(), ['items'])

  return (
    <>
      <PageHero icon={Compass} title={t('nav.phases')} intro={t('pages.phases.intro')}>
        <nav aria-label={t('nav.phases')} className="mt-8 flex flex-wrap justify-center gap-2">
          {phases.map((p) => (
            <Link key={p.id} to={`/phases#${p.id}`} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-navy/10 hover:bg-ivory">
              {p.number}. {t(`phases.items.${p.key}.title`)}
            </Link>
          ))}
        </nav>
      </PageHero>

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
                    <span className="ml-3 inline-flex items-center gap-1 text-ink/55 normal-case tracking-normal">
                      <CalendarDays className="size-3.5" aria-hidden /> {formatPhaseDate(p.date, i18n.resolvedLanguage ?? 'en', year)}
                    </span>
                  </p>
                  <h2 id={`${p.id}-h`} className="mt-1 text-3xl font-semibold">{t(`phases.items.${p.key}.title`)}</h2>
                  <p className="mt-3 max-w-3xl text-ink/70">{t(`phases.items.${p.key}.desc`)}</p>
                </div>
              </div>

              {posts.length === 0 && gallery.length === 0 ? (
                <p className="mt-8 flex items-center gap-2 rounded-2xl border border-dashed border-navy/20 bg-white px-5 py-4 text-sm text-ink/55">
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
