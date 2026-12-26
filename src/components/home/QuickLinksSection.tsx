import { BookOpen, Compass, ExternalLink, Globe, Link2, Map, School, Sparkles, Video } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useLive } from '../../hooks/useLive'
import { listQuickLinks, listQuickLinkSlots } from '../../services/api'
import type { QuickLink } from '../../types/content'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<QuickLink['icon'], typeof Globe> = {
  globe: Globe,
  book: BookOpen,
  map: Map,
  compass: Compass,
  sparkles: Sparkles,
  school: School,
  video: Video,
  link: Link2,
}

export function QuickLinksSection() {
  const { t } = useTranslation()
  const { data: slots = [] } = useLive(listQuickLinkSlots, ['quick_links'])
  const { data: links = [] } = useLive(listQuickLinks, ['quick_links'])

  const activeLinks = slots
    .map((slot) => ({ slot, link: links.find((l) => l.slotId === slot.id) }))
    .filter((entry): entry is { slot: typeof entry.slot; link: QuickLink } => Boolean(entry.link))

  return (
    <Section id="quick-links" labelledBy="quick-links-title" className="py-12 sm:py-16">
      <Reveal>
        <SectionHeading
          id="quick-links-title"
          eyebrow={t('quickLinks.eyebrow')}
          title={t('quickLinks.title')}
          description={t('quickLinks.description')}
        />
      </Reveal>

      {activeLinks.length === 0 ? (
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-dashed border-navy/20 bg-white px-6 py-8 text-center">
          <Link2 className="mx-auto size-7 text-sea" aria-hidden />
          <p className="mt-3 font-display text-lg font-semibold text-navy">{t('quickLinks.emptyTitle')}</p>
          <p className="mt-1 text-sm text-ink/65">{t('quickLinks.emptyDescription')}</p>
          <Link
            to="/admin/quick-links"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sand-light px-4 py-2 text-xs font-bold text-navy hover:bg-sand"
          >
            {t('quickLinks.manageCta')} →
          </Link>
        </div>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeLinks.map(({ slot, link }, idx) => {
            const Icon = iconMap[link.icon] ?? Globe
            const isExternal = link.url.startsWith('http://') || link.url.startsWith('https://')
            return (
              <li key={link.id}>
                <Reveal delay={idx * 0.05}>
                  {isExternal ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-3d group flex h-full items-start gap-4 rounded-3xl border border-navy/10 bg-white p-5 shadow-soft transition-all hover:shadow-lift"
                    >
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sea/12 text-sea transition-colors group-hover:bg-sea group-hover:text-white">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.68rem] font-bold tracking-wider text-terracotta uppercase">{slot.label}</p>
                        <h3 className="mt-0.5 flex items-center gap-1.5 text-lg font-semibold text-navy">
                          <span className="truncate">{link.title}</span>
                          <ExternalLink className="size-3.5 shrink-0 opacity-50" aria-hidden />
                        </h3>
                        {link.description && <p className="mt-1 text-sm text-ink/65">{link.description}</p>}
                      </div>
                    </a>
                  ) : (
                    <Link
                      to={link.url}
                      className="card-3d group flex h-full items-start gap-4 rounded-3xl border border-navy/10 bg-white p-5 shadow-soft transition-all hover:shadow-lift"
                    >
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sea/12 text-sea transition-colors group-hover:bg-sea group-hover:text-white">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.68rem] font-bold tracking-wider text-terracotta uppercase">{slot.label}</p>
                        <h3 className="mt-0.5 truncate text-lg font-semibold text-navy">{link.title}</h3>
                        {link.description && <p className="mt-1 text-sm text-ink/65">{link.description}</p>}
                      </div>
                    </Link>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
