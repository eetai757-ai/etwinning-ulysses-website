import { Images } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EmptyState } from '../admin/components/ui'
import { PageHero } from '../components/content/PageHero'
import { PhaseFilter } from '../components/content/PhaseFilter'
import { GalleryCard } from '../components/content/PublicCards'
import { Container } from '../components/ui/Section'
import { useLive } from '../hooks/useLive'
import { listPublished } from '../services/api'

export default function GalleryPage() {
  const { t } = useTranslation()
  const [phase, setPhase] = useState<number | null>(null)
  const { data: items } = useLive(() => listPublished({ type: 'gallery', phase: phase ?? undefined }), ['items'], [phase])
  return (
    <>
      <PageHero icon={Images} title={t('nav.gallery')} intro={t('pages.gallery.intro')} />
      <section className="py-14">
        <Container>
          <PhaseFilter value={phase} onChange={setPhase} />
          <div className="mt-10">
            {items && items.length === 0 ? (
              <EmptyState icon={Images} title={t('content.galleryEmpty')} description={t('content.emptyHint')} />
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items?.map((i) => <li key={i.id}><GalleryCard item={i} /></li>)}
              </ul>
            )}
          </div>
        </Container>
      </section>
    </>
  )
}
