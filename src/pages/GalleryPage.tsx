import { AnimatePresence, motion } from 'motion/react'
import { Eye, Images } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/content/PageHero'
import { PhaseFilter } from '../components/content/PhaseFilter'
import { GalleryCard } from '../components/content/PublicCards'
import { Card } from '../components/ui/Card'
import { Chip } from '../components/ui/Chip'
import { DemoBadge, DemoNotice } from '../components/ui/DemoBadge'
import { Modal } from '../components/ui/Modal'
import { NoResults } from '../components/ui/NoResults'
import { Reveal } from '../components/ui/Reveal'
import { ScenePic } from '../components/ui/ScenePic'
import { SearchBox } from '../components/ui/SearchBox'
import { Container } from '../components/ui/Section'
import { galleryCategories, galleryDemoItems, type GalleryCategory } from '../data/gallery'
import { useDemoT } from '../hooks/useDemoT'
import { useLive } from '../hooks/useLive'
import { listPublished } from '../services/api'

export default function GalleryPage() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  const [phase, setPhase] = useState<number | null>(null)
  const { data: items } = useLive(() => listPublished({ type: 'gallery', phase: phase ?? undefined }), ['items'], [phase])

  const [cat, setCat] = useState<GalleryCategory | 'all'>('all')
  const [query, setQuery] = useState('')
  const [sel, setSel] = useState<number | null>(null)

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return galleryDemoItems.filter((i) => {
      if (cat !== 'all' && i.cat !== cat) return false
      if (!q) return true
      return `${td(`gallery.${i.id}.title`)} ${td(`gallery.${i.id}.cap`)} ${td(`gallery.cat.${i.cat}`)}`.toLowerCase().includes(q)
    })
  }, [cat, query, td])

  const reset = () => {
    setCat('all')
    setQuery('')
  }
  const current = sel !== null ? shown[sel] : undefined
  const move = (d: number) => setSel((s) => (s === null ? s : Math.min(Math.max(s + d, 0), shown.length - 1)))

  return (
    <>
      <PageHero icon={Images} title={t('nav.gallery')} intro={t('pages.gallery.intro')} />
      <section className="py-14">
        <Container className="space-y-20">
          <div>
            <h2 className="text-2xl">{td('gallery.realTitle')}</h2>
            <div className="mt-5"><PhaseFilter value={phase} onChange={setPhase} /></div>
            <div className="mt-8">
              {items && items.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-heading/25 bg-surface px-5 py-4 text-sm text-body/75">{td('gallery.realEmptyHint')}</p>
              ) : (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items?.map((i) => <li key={i.id}><GalleryCard item={i} /></li>)}
                </ul>
              )}
            </div>
          </div>

          <div id="exhibition" className="scroll-mt-28">
            <Reveal>
              <h2 className="text-center text-3xl">{td('gallery.demoTitle')}</h2>
              <p className="mx-auto mt-2 mb-6 max-w-2xl text-center text-body/75">{td('gallery.intro')}</p>
              <DemoNotice text={td('gallery.notice')} />
            </Reveal>
            <div className="mt-8 mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label={td('gallery.filterLabel')}>
                <Chip group="gallery" active={cat === 'all'} onClick={() => setCat('all')}>{td('common.all')}</Chip>
                {galleryCategories.map((c) => <Chip key={c} group="gallery" active={cat === c} onClick={() => setCat(c)}>{td(`gallery.cat.${c}`)}</Chip>)}
              </div>
              <SearchBox id="gallery-search" value={query} onChange={setQuery} placeholder={td('gallery.searchPlaceholder')} />
            </div>
            <p className="mb-4 text-sm font-semibold text-body/70" aria-live="polite">{td('gallery.count', { n: shown.length, total: galleryDemoItems.length })}</p>

            {shown.length === 0 ? (
              <NoResults onReset={reset} />
            ) : (
              <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {shown.map((i, idx) => (
                    <motion.li key={i.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.25 }}>
                      <Card className="group overflow-hidden p-0">
                        <button type="button" onClick={() => setSel(idx)} className="block w-full text-left" aria-label={td('gallery.view', { title: td(`gallery.${i.id}.title`) })}>
                          <div className="relative overflow-hidden">
                            <ScenePic scene={i.scene} seed={i.seed} className="transition-transform duration-500 group-hover:scale-105" />
                            <span className="absolute top-3 left-3"><DemoBadge kind="demo" /></span>
                            <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-ivory/90 text-navy-ink"><Eye className="size-5" aria-hidden /></span>
                          </div>
                          <div className="p-5">
                            <p className="text-xs font-bold tracking-wider text-sea uppercase">{td(`gallery.cat.${i.cat}`)}</p>
                            <h3 className="mt-1 text-xl">{td(`gallery.${i.id}.title`)}</h3>
                            <p className="mt-1 text-[0.97rem] text-body/80">{td(`gallery.${i.id}.cap`)}</p>
                          </div>
                        </button>
                      </Card>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>
        </Container>
      </section>

      <Modal
        open={!!current}
        onClose={() => setSel(null)}
        title={current ? td(`gallery.${current.id}.title`) : ''}
        onPrev={sel !== null && sel > 0 ? () => move(-1) : undefined}
        onNext={sel !== null && sel < shown.length - 1 ? () => move(1) : undefined}
        position={sel !== null ? td('gallery.imageOf', { n: sel + 1, total: shown.length }) : undefined}
      >
        {current && (
          <div>
            <ScenePic scene={current.scene} seed={current.seed} className="max-h-[48vh]" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2"><DemoBadge kind="demo" /><DemoBadge kind="preview" /></div>
              <p className="mt-3 text-xs font-bold tracking-wider text-sea uppercase">{td(`gallery.cat.${current.cat}`)}</p>
              <h3 className="mt-1 text-2xl">{td(`gallery.${current.id}.title`)}</h3>
              <p className="mt-2 text-body/90">{td(`gallery.${current.id}.cap`)}</p>
              <p className="mt-4 rounded-xl bg-heading/5 px-3 py-2 text-sm text-body/80">{td('gallery.illustrationNote')}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
