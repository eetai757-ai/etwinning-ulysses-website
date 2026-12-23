import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronDown, ChevronLeft, ChevronRight, Lightbulb, Ship } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { journeyStages } from '../../data/journey'
import { useDemoT } from '../../hooks/useDemoT'
import { cn } from '../../lib/cn'
import { Card } from '../ui/Card'
import { DemoBadge } from '../ui/DemoBadge'
import { ProgressBar } from '../ui/ProgressBar'
import { TiltCard } from '../ui/TiltCard'
import { StageArt } from './StageArt'

type Tab = 'history' | 'myth' | 'facts'
const tabs: Tab[] = ['history', 'myth', 'facts']

/** Interactive voyage: a tilting schematic map with five markers, a sailing ship, tabs, expandable facts and progress. */
export function JourneyExplorer() {
  const { t } = useDemoT()
  const { t: tb } = useTranslation()
  const [index, setIndex] = useState(0)
  const [tab, setTab] = useState<Tab>('history')
  const [didOpen, setDidOpen] = useState(false)
  const [visited, setVisited] = useState<Set<string>>(() => new Set([journeyStages[0].id]))

  const stage = journeyStages[index]
  const total = journeyStages.length
  const Icon = stage.icon

  const go = (i: number) => {
    const n = Math.min(Math.max(i, 0), total - 1)
    setIndex(n)
    setTab('history')
    setDidOpen(false)
    setVisited((v) => new Set(v).add(journeyStages[n].id))
  }

  const line = (upTo: number) => journeyStages.slice(0, upTo + 1).map((s, i) => `${i === 0 ? 'M' : 'L'}${s.x} ${s.y}`).join(' ')

  return (
    <div>
      <TiltCard max={3}>
        <Card className="overflow-hidden p-0">
          <div className="relative aspect-[600/320] w-full bg-linear-to-b from-sea to-navy-deep">
            <svg viewBox="0 0 600 320" className="absolute inset-0 h-full w-full" role="img" aria-label={t('journey.mapLabel')}>
              <path d="M600 0H430q-30 30-10 52t60 30l70 4z" fill="#E9D5B3" opacity=".95" />
              <path d="M520 100q30 20 80 10v90q-60-30-80-100z" fill="#E9D5B3" opacity=".9" />
              <path d="M200 0h190q-20 40-60 60t-50 50l-30-10q10-50-50-100z" fill="#E9D5B3" opacity=".9" />
              <path d="M0 40q60-20 100 20t40 60q10 50 40 90l-30 40q-30-20-50-80T0 150z" fill="#E9D5B3" opacity=".95" />
              <path d="M120 250q30 20 70 40l-20 30H110z" fill="#E9D5B3" opacity=".9" />
              <path d={line(total - 1)} fill="none" stroke="#FAF8F2" strokeOpacity=".35" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" strokeLinejoin="round" />
              <path d={line(index)} fill="none" stroke="#48B8B0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {/* the ship sails to the selected stage */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute z-10 -ml-4 -mt-9 flex size-8 items-center justify-center rounded-full bg-ivory text-navy-ink shadow-lg"
              animate={{ left: `${(stage.x / 600) * 100}%`, top: `${(stage.y / 320) * 100}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            >
              <Ship className="size-5" />
            </motion.span>
            {journeyStages.map((s, i) => {
              const SIcon = s.icon
              const active = i === index
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${i + 1}. ${t(`journey.${s.id}.name`)}`}
                  aria-current={active ? 'step' : undefined}
                  style={{ left: `${(s.x / 600) * 100}%`, top: `${(s.y / 320) * 100}%` }}
                  className={cn(
                    'absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-ivory text-white shadow-lg transition-transform hover:scale-110 sm:size-12',
                    active ? 'scale-110 bg-terracotta' : visited.has(s.id) ? 'bg-turquoise' : 'bg-navy',
                  )}
                >
                  <SIcon className="size-5" aria-hidden />
                </button>
              )
            })}
            <p className="absolute bottom-2 left-3 text-xs text-ivory/85">{t('journey.mapNote')}</p>
            <span className="absolute top-3 left-3 text-sm font-bold text-navy-ink">{tb('hero.italy')}</span>
            <span className="absolute top-24 right-4 hidden text-sm font-bold text-navy-ink sm:inline">{tb('hero.turkiye')}</span>
          </div>
          <div className="space-y-2 px-5 py-4">
            <div className="flex items-center justify-between gap-3 text-sm font-semibold text-heading">
              <span>{t('journey.stageOf', { n: index + 1, total })}</span>
              <span>{t('journey.visitedCount', { n: visited.size, total })}</span>
            </div>
            <ProgressBar value={visited.size} max={total} label={t('journey.progress')} />
          </div>
        </Card>
      </TiltCard>

      <Card className="mt-6 overflow-hidden p-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={stage.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="grid md:grid-cols-5">
            <div className="relative min-h-56 md:col-span-2">
              <StageArt scene={stage.scene} art={stage.art} seed={index + 1} label={t(`journey.${stage.id}.name`)} className="absolute inset-0" />
              <span className="absolute top-3 left-3"><DemoBadge kind="preview" /></span>
            </div>
            <div className="p-6 md:col-span-3 md:p-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-terra-ink"><Icon className="size-4" aria-hidden />{t(`journey.${stage.id}.tag`)}</p>
              <h3 className="mt-1 text-3xl">{t(`journey.${stage.id}.name`)}</h3>
              <p className="mt-3 text-body/90">{t(`journey.${stage.id}.intro`)}</p>
              <div role="tablist" aria-label={t('journey.tabsLabel')} className="mt-5 flex flex-wrap gap-2">
                {tabs.map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    id={`jt-${k}`}
                    aria-selected={tab === k}
                    aria-controls="journey-panel"
                    onClick={() => setTab(k)}
                    className={cn('relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors', tab === k ? 'text-ivory' : 'bg-heading/8 text-heading hover:bg-heading/12')}
                  >
                    {tab === k && <motion.span layoutId="journey-tab" aria-hidden className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    <span className="relative">{t(`journey.tab.${k}`)}</span>
                  </button>
                ))}
              </div>
              <div id="journey-panel" role="tabpanel" aria-labelledby={`jt-${tab}`} className="mt-4 min-h-28">
                {tab === 'history' && <p>{t(`journey.${stage.id}.history`)}</p>}
                {tab === 'myth' && <p>{t(`journey.${stage.id}.myth`)}</p>}
                {tab === 'facts' && (
                  <ul className="space-y-2">
                    {(['f1', 'f2', 'f3'] as const).map((f) => (
                      <li key={f} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-turq-ink" aria-hidden /><span>{t(`journey.${stage.id}.${f}`)}</span></li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mt-4 rounded-2xl bg-heading/5">
                <button type="button" onClick={() => setDidOpen((o) => !o)} aria-expanded={didOpen} className="flex w-full items-center gap-2 px-4 py-3 text-left font-semibold text-heading">
                  <Lightbulb className="size-5 text-terracotta" aria-hidden />
                  <span className="flex-1">{t('journey.didYou')}</span>
                  <ChevronDown className={cn('size-5 transition-transform', didOpen && 'rotate-180')} aria-hidden />
                </button>
                {didOpen && <p className="px-4 pb-4">{t(`journey.${stage.id}.did`)}</p>}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-between gap-3 border-t border-heading/10 bg-surface px-4 py-3">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold text-heading hover:bg-heading/5 disabled:opacity-40">
            <ChevronLeft className="size-5" aria-hidden />{t('journey.prevStage')}
          </button>
          <button type="button" onClick={() => go(index + 1)} disabled={index === total - 1} className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 font-semibold text-ivory hover:bg-navy-deep disabled:opacity-40">
            {t('journey.nextStage')}<ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </Card>
    </div>
  )
}
