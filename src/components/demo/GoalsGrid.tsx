import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { goalsFull } from '../../data/goalsFull'
import { useDemoT } from '../../hooks/useDemoT'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { DemoBadge } from '../ui/DemoBadge'
import { Reveal } from '../ui/Reveal'

/** Ten expandable learning-goal cards with expand all / collapse all. */
export function GoalsGrid() {
  const { t } = useDemoT()
  const [open, setOpen] = useState<Set<string>>(new Set())
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  const allOpen = open.size === goalsFull.length

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-body/85">{t('goalsFull.intro')}</p>
        <Button variant="outline" onClick={() => setOpen(allOpen ? new Set() : new Set(goalsFull.map((g) => g.id)))}>
          {allOpen ? t('common.collapseAll') : t('common.expandAll')}
        </Button>
      </div>
      <ul className="grid items-start gap-4 sm:grid-cols-2">
        {goalsFull.map((g, i) => {
          const Icon = g.icon
          const isOpen = open.has(g.id)
          return (
            <li key={g.id}>
              <Reveal delay={(i % 2) * 0.06}>
                <div className="rounded-3xl border border-heading/8 bg-surface shadow-soft">
                  <button type="button" aria-expanded={isOpen} aria-controls={`${g.id}-detail`} onClick={() => toggle(g.id)} className="flex w-full items-start gap-4 p-5 text-left">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-turquoise/20 text-turq-ink"><Icon className="size-6" aria-hidden /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold text-heading">{t(`goalsFull.${g.id}.title`)}</span>
                      <span className="mt-1 block text-[0.97rem] text-body/80">{t(`goalsFull.${g.id}.text`)}</span>
                    </span>
                    <ChevronDown className={cn('mt-1 size-5 shrink-0 text-heading transition-transform', isOpen && 'rotate-180')} aria-hidden />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`${g.id}-detail`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <div className="border-t border-heading/10 px-5 pt-4 pb-5">
                          <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-terra-ink">{t('goalsFull.inPractice')} <DemoBadge kind="sample" /></p>
                          <p>{t(`goalsFull.${g.id}.detail`)}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
