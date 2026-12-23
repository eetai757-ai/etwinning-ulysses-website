import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Clock, Eye, Lightbulb, Target } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/content/PageHero'
import { LibraryCard } from '../components/content/PublicCards'
import { StageArt } from '../components/demo/StageArt'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Chip } from '../components/ui/Chip'
import { DemoBadge, DemoNotice } from '../components/ui/DemoBadge'
import { Modal } from '../components/ui/Modal'
import { NoResults } from '../components/ui/NoResults'
import { SearchBox } from '../components/ui/SearchBox'
import { Container } from '../components/ui/Section'
import { languages } from '../data/project'
import { libCategories, libLevels, miniGlossary, resources, type BlockTag, type LibCategory, type LibLevel, type Resource } from '../data/library'
import { useDemoT } from '../hooks/useDemoT'
import { useLive } from '../hooks/useLive'
import { cn } from '../lib/cn'
import { listPublished } from '../services/api'
import type { LibraryKind } from '../types/content'

const order: LibraryKind[] = ['audio', 'story', 'ebook', 'document']
const tagStyle: Record<BlockTag, string> = {
  history: 'bg-sea/15 text-sea',
  myth: 'bg-terracotta/15 text-terra-ink',
  practical: 'bg-turquoise/20 text-turq-ink',
}

export default function LibraryPage() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  const { data: items } = useLive(() => listPublished({ type: 'library' }), ['items'])

  const [cat, setCat] = useState<LibCategory | 'all'>('all')
  const [level, setLevel] = useState<LibLevel | 'all'>('all')
  const [query, setQuery] = useState('')
  const [sel, setSel] = useState<Resource | null>(null)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return resources.filter((r) => {
      if (cat !== 'all' && r.cat !== cat) return false
      if (level !== 'all' && r.level !== level) return false
      if (!q) return true
      return `${td(`library.${r.id}.title`)} ${td(`library.${r.id}.text`)} ${td(`library.cat.${r.cat}`)} ${td(`library.type.${r.type}`)}`.toLowerCase().includes(q)
    })
  }, [cat, level, query, td])
  const reset = () => {
    setCat('all')
    setLevel('all')
    setQuery('')
  }

  return (
    <>
      <PageHero icon={BookOpen} title={t('nav.library')} intro={td('library.intro')} />
      <section className="py-14">
        <Container className="space-y-16">
          <div>
            <DemoNotice text={td('library.notice')} kind="sample" />
            <div className="mt-8 space-y-4">
              <SearchBox id="library-search" value={query} onChange={setQuery} placeholder={td('library.searchPlaceholder')} />
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label={td('library.catLabel')}>
                <span className="mr-1 text-sm font-bold text-heading">{td('library.catLabel')}:</span>
                <Chip group="lib-cat" active={cat === 'all'} onClick={() => setCat('all')}>{td('common.all')}</Chip>
                {libCategories.map((c) => <Chip key={c} group="lib-cat" active={cat === c} onClick={() => setCat(c)}>{td(`library.cat.${c}`)}</Chip>)}
              </div>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label={td('library.levelLabel')}>
                <span className="mr-1 text-sm font-bold text-heading">{td('library.levelLabel')}:</span>
                <Chip group="lib-level" active={level === 'all'} onClick={() => setLevel('all')}>{td('common.levelAll')}</Chip>
                {libLevels.map((l) => <Chip key={l} group="lib-level" active={level === l} onClick={() => setLevel(l)}>{td(`library.levels.${l}`)}</Chip>)}
              </div>
            </div>
            <p className="mt-5 mb-4 text-sm font-semibold text-body/70" aria-live="polite">{td('library.count', { n: list.length, total: resources.length })}</p>

            {list.length === 0 ? (
              <NoResults onReset={reset} />
            ) : (
              <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {list.map((r) => {
                    const Icon = r.icon
                    return (
                      <motion.li key={r.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}>
                        <Card className="flex h-full flex-col transition-shadow hover:shadow-lift">
                          <div className="flex items-start justify-between gap-2">
                            <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-sand"><Icon className="size-6" aria-hidden /></span>
                            <DemoBadge kind="sample" />
                          </div>
                          <h2 className="mt-4 text-xl">{td(`library.${r.id}.title`)}</h2>
                          <p className="mt-1 flex-1 text-[0.97rem] text-body/80">{td(`library.${r.id}.text`)}</p>
                          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-body/70">
                            <span>{td(`library.cat.${r.cat}`)}</span>
                            <span>{td(`library.type.${r.type}`)}</span>
                            <span>{td(`library.levels.${r.level}`)}</span>
                            <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden />{td('common.minutes', { n: r.minutes })}</span>
                          </p>
                          <p className="mt-2 text-xs text-body/60"><span className="sr-only">{td('library.languages')}: </span>{r.langs.join(' · ')}</p>
                          <Button className="mt-4 self-start" onClick={() => setSel(r)}><Eye className="size-4" aria-hidden />{td('library.preview')}</Button>
                        </Card>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>

          <div>
            <h2 className="text-2xl">{td('library.uploaded')}</h2>
            {items && items.length === 0 && <p className="mt-3 rounded-2xl border border-dashed border-heading/25 bg-surface px-5 py-4 text-sm text-body/75">{td('library.uploadedHint')}</p>}
            {order.map((kind) => {
              const group = items?.filter((i) => (i.libraryKind ?? 'document') === kind) ?? []
              if (!group.length) return null
              return (
                <div key={kind} className="mt-8">
                  <h3 className="text-xl">{t(`content.libraryGroups.${kind}`)}</h3>
                  <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.map((i) => <li key={i.id}><LibraryCard item={i} /></li>)}
                  </ul>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel ? td(`library.${sel.id}.title`) : ''} wide>
        {sel && <ResourceView key={sel.id} r={sel} onOpen={(id) => setSel(resources.find((x) => x.id === id) ?? sel)} />}
      </Modal>
    </>
  )
}

function ResourceView({ r, onOpen }: { r: Resource; onOpen: (id: string) => void }) {
  const { t: td } = useDemoT()
  const Icon = r.icon
  const blocks = [
    { tag: r.blocks[0], h: td(`library.${r.id}.h1`), b: td(`library.${r.id}.b1`) },
    { tag: r.blocks[1], h: td(`library.${r.id}.h2`), b: td(`library.${r.id}.b2`) },
  ]
  return (
    <div>
      <div className="relative h-44 sm:h-52">
        <StageArt scene={r.scene} art={r.scene === 'troy' ? 'horse' : r.scene === 'ship' ? 'ship' : 'scene'} seed={r.minutes} label={td(`library.${r.id}.title`)} className="absolute inset-0" />
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <DemoBadge kind="preview" /><DemoBadge kind="sample" />
          <span className="text-sm font-semibold text-sea">{td(`library.type.${r.type}`)} · {td(`library.cat.${r.cat}`)} · {td(`library.levels.${r.level}`)} · {td('common.minutes', { n: r.minutes })}</span>
        </div>
        <h3 className="mt-3 flex items-center gap-3 text-3xl"><Icon className="size-7 shrink-0 text-terracotta" aria-hidden />{td(`library.${r.id}.title`)}</h3>
        <p className="mt-2 text-body/85">{td(`library.${r.id}.text`)}</p>

        {blocks.map((blk, i) => (
          <section key={i} className="mt-6">
            <p className={cn('inline-flex rounded-full px-3 py-1 text-xs font-extrabold tracking-wide uppercase', tagStyle[blk.tag])}>{td(`library.tag.${blk.tag}`)}</p>
            <h4 className="mt-2 text-xl">{blk.h}</h4>
            <p className="mt-1">{blk.b}</p>
            <p className="mt-1 text-xs text-body/60 italic">{td(`library.tagNote.${blk.tag}`)}</p>
          </section>
        ))}

        {r.id === 'r11' && (
          <div className="mt-5 overflow-x-auto rounded-2xl bg-surface ring-1 ring-heading/10">
            <table className="w-full min-w-[22rem] border-collapse text-left text-[0.97rem]">
              <thead>
                <tr className="border-b border-heading/15">{languages.map((l) => <th key={l.code} scope="col" className="px-3 py-2 text-heading">{l.nativeName}</th>)}</tr>
              </thead>
              <tbody>
                {miniGlossary.map((row) => (
                  <tr key={row.en} className="border-b border-heading/8 last:border-0">{languages.map((l) => <td key={l.code} lang={l.code} className="px-3 py-2">{row[l.code]}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl bg-heading/5 p-4">
            <h4 className="flex items-center gap-2 text-base"><Lightbulb className="size-5 text-terracotta" aria-hidden />{td('library.facts')}</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>{td(`library.${r.id}.f1`)}</li>
              <li>{td(`library.${r.id}.f2`)}</li>
            </ul>
          </section>
          <section className="rounded-2xl bg-heading/5 p-4">
            <h4 className="flex items-center gap-2 text-base"><Target className="size-5 text-terracotta" aria-hidden />{td('library.objectives')}</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>{td(`library.${r.id}.o1`)}</li>
              <li>{td(`library.${r.id}.o2`)}</li>
            </ul>
          </section>
        </div>

        <section className="mt-6">
          <h4 className="text-base">{td('common.related')}</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {r.related.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => onOpen(id)} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-heading ring-1 ring-heading/15 hover:bg-soft">
                  {td(`library.${id}.title`)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
