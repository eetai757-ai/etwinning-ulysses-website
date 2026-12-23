import { AnimatePresence, motion } from 'motion/react'
import { Eye } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { demoProjects, type DemoProject } from '../../data/showcaseDemo'
import { useDemoT } from '../../hooks/useDemoT'
import { StageArt } from '../demo/StageArt'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { DemoBadge, DemoNotice } from '../ui/DemoBadge'
import { Modal } from '../ui/Modal'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

type Filter = 'all' | DemoProject['group']
const filters: Filter[] = ['all', 'digital', 'handmade', 'story']

/** Demonstration exhibition: eleven example projects with filters and a detail view. Everything is labelled DEMO CONTENT. */
export function ProjectShowcase() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  const [filter, setFilter] = useState<Filter>('all')
  const [openId, setOpenId] = useState<string | null>(null)
  const [example, setExample] = useState<'e1' | 'e2'>('e1')

  const list = demoProjects.filter((p) => filter === 'all' || p.group === filter)
  const idx = list.findIndex((p) => p.id === openId)
  const current = idx >= 0 ? list[idx] : undefined
  const show = (id: string | null) => {
    setOpenId(id)
    setExample('e1')
  }
  const move = (d: number) => {
    const n = list[idx + d]
    if (n) show(n.id)
  }

  return (
    <Section id="showcase" labelledBy="showcase-title" className="bg-soft/60">
      <Reveal>
        <SectionHeading id="showcase-title" eyebrow={t('showcase.eyebrow')} title={t('showcase.title')} description={t('showcase.description')} />
      </Reveal>
      <div className="mt-8"><DemoNotice text={td('showcaseDemo.notice')} /></div>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label={td('showcaseDemo.filterLabel')}>
        {filters.map((f) => (
          <Chip key={f} group="showcase" active={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? td('common.all') : td(`showcaseDemo.group.${f}`)}</Chip>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => {
            const Icon = p.icon
            return (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.25 }}>
                <TiltCard max={4} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-heading/8 bg-surface shadow-soft transition-shadow duration-300 hover:shadow-lift">
                    <div className="relative h-44">
                      <StageArt scene={p.scene} art={p.art} seed={Number(p.id.slice(1))} label={td(`showcaseDemo.${p.id}.title`)} className="absolute inset-0" />
                      <span className="absolute top-3 left-3"><DemoBadge kind="demo" /></span>
                      <span className="absolute top-3 right-3 rounded-full bg-surface/90 px-2.5 py-1 text-[0.7rem] font-bold text-heading">{t('phases.phase')} {p.phase}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-sea uppercase">
                        <Icon className="size-4" aria-hidden />{td(`showcaseDemo.group.${p.group}`)} · {p.planned ? td('showcaseDemo.planned') : td('showcaseDemo.extra')}
                      </p>
                      <h3 className="mt-2 text-xl">{td(`showcaseDemo.${p.id}.title`)}</h3>
                      <p className="mt-1 flex-1 text-sm text-body/75">{td(`showcaseDemo.${p.id}.text`)}</p>
                      <Button variant="outline" size="sm" className="mt-4 self-start" onClick={() => show(p.id)}>
                        <Eye className="size-4" aria-hidden />{td('showcaseDemo.open')}
                        <span className="sr-only">: {td(`showcaseDemo.${p.id}.title`)}</span>
                      </Button>
                    </div>
                  </article>
                </TiltCard>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <Modal
        open={!!current}
        onClose={() => show(null)}
        title={current ? td(`showcaseDemo.${current.id}.title`) : ''}
        wide
        onPrev={idx > 0 ? () => move(-1) : undefined}
        onNext={idx >= 0 && idx < list.length - 1 ? () => move(1) : undefined}
        position={idx >= 0 ? td('showcaseDemo.position', { n: idx + 1, total: list.length }) : undefined}
      >
        {current && (
          <div>
            <div className="relative h-52 sm:h-60">
              <StageArt scene={current.scene} art={current.art} seed={Number(current.id.slice(1))} label={td(`showcaseDemo.${current.id}.title`)} className="absolute inset-0" />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <DemoBadge kind="demo" /><DemoBadge kind="preview" />
                <span className="text-xs font-extrabold tracking-wide text-terra-ink uppercase">{td('showcaseDemo.demoLabel')}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-sea">
                {td('showcaseDemo.category')}: {td(`showcaseDemo.group.${current.group}`)} · {td('showcaseDemo.phaseLabel')}: {t('phases.phase')} {current.phase} – {t(`phases.items.p${current.phase}.title`)}
              </p>
              <h3 className="mt-1 text-2xl">{td(`showcaseDemo.${current.id}.title`)}</h3>
              <p className="mt-3">{td(`showcaseDemo.${current.id}.text`)}</p>
              <h4 className="mt-5 text-lg">{td('showcaseDemo.objectives')}</h4>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{td(`showcaseDemo.${current.id}.o1`)}</li>
                <li>{td(`showcaseDemo.${current.id}.o2`)}</li>
              </ul>
              <div className="mt-5 rounded-2xl border border-dashed border-sea/50 bg-surface p-4" aria-live="polite">
                <p className="text-sm font-bold tracking-wide text-sea uppercase">{td('showcaseDemo.example')} · {td('showcaseDemo.exampleOf', { n: example === 'e1' ? 1 : 2, total: 2 })}</p>
                <p className="mt-1 italic">{td(`showcaseDemo.${current.id}.${example}`)}</p>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => setExample((e) => (e === 'e1' ? 'e2' : 'e1'))}>{td('showcaseDemo.nextExample')}</Button>
              </div>
              <p className="mt-4 text-xs text-body/70">{td('showcaseDemo.disclaimer')}</p>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  )
}
