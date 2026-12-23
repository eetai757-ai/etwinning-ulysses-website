import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronDown, Flag } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router'
import { useDemoT } from '../../hooks/useDemoT'
import { cn } from '../../lib/cn'
import type { Phase } from '../../types'
import { DemoBadge } from '../ui/DemoBadge'
import { ProgressBar } from '../ui/ProgressBar'

export const SAMPLE_TASKS = ['t1', 't2', 't3'] as const

interface Props {
  phase: Phase
  done: Record<string, boolean>
  onToggle: (key: string) => void
}

/** Expandable demonstration details for one phase: milestone, example activities, learning outcomes and tickable sample tasks. */
export function PhaseDemoPanel({ phase, done, onToggle }: Props) {
  const { t } = useDemoT()
  const { hash } = useLocation()
  const [open, setOpen] = useState(() => hash === `#${phase.id}`)
  const count = SAMPLE_TASKS.filter((k) => done[`${phase.key}-${k}`]).length
  const complete = count === SAMPLE_TASKS.length
  const panelId = `${phase.id}-demo`

  return (
    <div className="mt-6 max-w-4xl rounded-3xl border border-heading/10 bg-surface shadow-soft">
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)} className="flex w-full flex-wrap items-center gap-3 p-4 text-left sm:p-5">
        <Flag className="size-5 shrink-0 text-terracotta" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold tracking-wide text-body/60 uppercase">{t('milestones.label')} <DemoBadge kind="demo" className="ml-1" /></span>
          <span className="block font-semibold text-heading">{t(`milestones.m${phase.number}`)}</span>
        </span>
        <span className={cn('rounded-full px-3 py-1 text-xs font-bold', complete ? 'bg-turquoise/25 text-turq-ink' : count > 0 ? 'bg-sand/60 text-navy-ink' : 'bg-heading/8 text-body/70')}>
          {complete ? t('phasesDemo.done') : count > 0 ? t('phasesDemo.inProgress') : t('phasesDemo.notStarted')}
        </span>
        <ChevronDown className={cn('size-5 shrink-0 text-heading transition-transform', open && 'rotate-180')} aria-hidden />
        <span className="sr-only">{open ? t('phasesDemo.collapse') : t('phasesDemo.expand')}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={panelId} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
            <div className="grid gap-6 border-t border-heading/10 p-4 sm:p-5 lg:grid-cols-3">
              <section>
                <h3 className="flex flex-wrap items-center gap-2 text-lg">{t('phasesDemo.activities')} <DemoBadge kind="example" /></h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  {(['a1', 'a2', 'a3'] as const).map((k) => <li key={k}>{t(`phasesDemo.${phase.key}.${k}`)}</li>)}
                </ul>
              </section>
              <section>
                <h3 className="flex flex-wrap items-center gap-2 text-lg">{t('phasesDemo.outcomes')} <DemoBadge kind="sample" /></h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  {(['o1', 'o2', 'o3'] as const).map((k) => <li key={k}>{t(`phasesDemo.${phase.key}.${k}`)}</li>)}
                </ul>
              </section>
              <section>
                <h3 className="flex flex-wrap items-center gap-2 text-lg">{t('phasesDemo.tasks')} <DemoBadge kind="demo" /></h3>
                <ul className="mt-2 space-y-2">
                  {SAMPLE_TASKS.map((k) => {
                    const key = `${phase.key}-${k}`
                    const checked = !!done[key]
                    return (
                      <li key={k}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-heading/5 p-3">
                          <input type="checkbox" checked={checked} onChange={() => onToggle(key)} className="peer sr-only" />
                          <span className={cn('mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-sea', checked ? 'border-turquoise bg-turquoise text-white' : 'border-heading/30 bg-surface')}>
                            {checked && <Check className="size-4" aria-hidden />}
                          </span>
                          <span className={cn(checked && 'text-body/55 line-through')}>{t(`phasesDemo.${phase.key}.${k}`)}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </section>
            </div>
            <div className="border-t border-heading/10 px-4 py-3 sm:px-5" aria-live="polite">
              <ProgressBar value={count} max={SAMPLE_TASKS.length} label={t('phasesDemo.tasksDone', { done: count, total: SAMPLE_TASKS.length })} />
              <p className="mt-2 text-sm font-semibold text-heading">{complete ? t('phasesDemo.completeMsg') : t('phasesDemo.tasksDone', { done: count, total: SAMPLE_TASKS.length })}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
