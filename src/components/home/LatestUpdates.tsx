import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLive } from '../../hooks/useLive'
import { listPublished } from '../../services/api'
import { GalleryCard, PostCard } from '../content/PublicCards'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

/** Shows the newest approved posts and pictures; hidden until something is published. */
export function LatestUpdates() {
  const { t } = useTranslation()
  const { data } = useLive(() => listPublished(), ['items'])
  const latest = (data ?? []).filter((i) => i.type !== 'library').slice(0, 3)
  if (!latest.length) return null
  return (
    <Section id="latest" labelledBy="latest-title">
      <Reveal>
        <SectionHeading id="latest-title" eyebrow={t('content.latestEyebrow')} title={t('content.latestTitle')} />
      </Reveal>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {latest.map((i) => (
          <li key={i.id}>{i.type === 'gallery' ? <GalleryCard item={i} /> : <PostCard item={i} compact />}</li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/phases" variant="outline">{t('nav.phases')} <ArrowRight className="size-4" aria-hidden /></ButtonLink>
        <ButtonLink to="/gallery" variant="outline">{t('nav.gallery')} <ArrowRight className="size-4" aria-hidden /></ButtonLink>
      </div>
    </Section>
  )
}
