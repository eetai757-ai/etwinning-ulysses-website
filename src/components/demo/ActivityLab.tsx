import { AnimatePresence, motion } from 'motion/react'
import { Check, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { accentStyles } from '../../data/accents'
import { activitiesByGroup, type Activity } from '../../data/activities'
import { studentGroups } from '../../data/studentGroups'
import { useDemoT } from '../../hooks/useDemoT'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { DemoBadge, DemoNotice } from '../ui/DemoBadge'
import { Modal } from '../ui/Modal'
import { ProgressBar } from '../ui/ProgressBar'

type GroupKey = 'a' | 'b' | 'c'

/** Group picker plus interactive example activities with selectable answers and a demonstration completion state. */
export function ActivityLab() {
  const { t } = useDemoT()
  const { t: tb } = useTranslation()
  const [group, setGroup] = useState<GroupKey>('a')
  const [active, setActive] = useState<Activity | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const [completed, setCompleted] = useState<Record<string, boolean>>({})

  const g = studentGroups.find((x) => x.key === group) ?? studentGroups[0]
  const style = accentStyles[g.accent]
  const list = activitiesByGroup[group]
  const doneCount = list.filter((a) => completed[a.id]).length
  const GroupIcon = g.icon
  const key = active ? `groupsDemo.${group}.${active.id}` : ''
  const right = active !== null && picked === active.correct

  const open = (a: Activity) => {
    setActive(a)
    setPicked(completed[a.id] ? a.correct : null)
  }
  const choose = (n: number) => {
    if (!active) return
    setPicked(n)
    if (n === active.correct) setCompleted((c) => ({ ...c, [active.id]: true }))
  }

  return (
    <div>
      <DemoNotice text={t('groupsDemo.notice')} kind="example" />
      <div role="tablist" aria-label={t('groupsDemo.pick')} className="mt-8 mb-6 grid gap-3 sm:grid-cols-3">
        {studentGroups.map((s) => {
          const SIcon = s.icon
          const sel = s.key === group
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`grp-${s.key}`}
              aria-selected={sel}
              aria-controls="group-panel"
              onClick={() => setGroup(s.key as GroupKey)}
              className={cn('relative flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-colors', sel ? 'border-transparent text-ivory' : 'border-heading/15 bg-surface text-heading hover:border-sea')}
            >
              {sel && <motion.span layoutId="group-tab" aria-hidden className="absolute inset-0 rounded-2xl bg-navy" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className={cn('relative flex size-11 shrink-0 items-center justify-center rounded-xl text-white', accentStyles[s.accent].bg)}><SIcon className="size-6" aria-hidden /></span>
              <span className="relative">
                <span className="block text-xs font-bold tracking-wide uppercase opacity-80">{tb('groups.group')} {s.letter}</span>
                <span className="block font-display text-lg font-semibold">{tb(`groups.items.${s.key}.name`)}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div id="group-panel" role="tabpanel" aria-labelledby={`grp-${group}`}>
        <Card>
          <div className="flex flex-wrap items-start gap-4">
            <span className={cn('flex size-14 shrink-0 items-center justify-center rounded-2xl text-white', style.bg)}><GroupIcon className="size-7" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 font-semibold text-sea">
                {tb(`groups.items.${group}.age`)} · {tb(`groups.items.${group}.audience`)}
                {group === 'c' && <span className="rounded-full bg-warn-soft px-2.5 py-0.5 text-xs font-bold text-warn ring-1 ring-warn-line">{t('groupsDemo.confirm')}</span>}
              </p>
              <p className="mt-1">{t(`groupsDemo.${group}.intro`)}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <section>
              <h3 className="text-lg">{t('groupsDemo.objectives')}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {(['o1', 'o2', 'o3'] as const).map((o) => <li key={o}>{t(`groupsDemo.${group}.${o}`)}</li>)}
              </ul>
            </section>
            <section aria-live="polite">
              <h3 className="flex items-center gap-2 text-lg">{t('groupsDemo.progress')} <DemoBadge kind="demo" /></h3>
              <p className="mt-2 text-sm font-semibold text-heading">{t('groupsDemo.progressCount', { done: doneCount, total: list.length })}</p>
              <ProgressBar value={doneCount} max={list.length} label={t('groupsDemo.progress')} className="mt-2" />
              <p className="mt-2 text-sm text-body/75">{doneCount === list.length ? t('groupsDemo.allDone') : t('groupsDemo.progressHint')}</p>
            </section>
          </div>
        </Card>

        <h3 className="mt-8 mb-4 text-2xl">{t('groupsDemo.activities')}</h3>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={group} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="grid gap-5 md:grid-cols-3">
            {list.map((a) => {
              const AIcon = a.icon
              const done = !!completed[a.id]
              return (
                <li key={a.id}>
                  <Card className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-turquoise/20 text-turq-ink"><AIcon className="size-6" aria-hidden /></span>
                      <DemoBadge kind="example" />
                    </div>
                    <h4 className="mt-3 text-xl">{t(`groupsDemo.${group}.${a.id}.title`)}</h4>
                    <p className="mt-1 flex-1 text-body/85">{t(`groupsDemo.${group}.${a.id}.text`)}</p>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <Button variant={done ? 'outline' : 'primary'} onClick={() => open(a)}>{done ? t('groupsDemo.reopen') : t('groupsDemo.open')}</Button>
                      {done && <span className="inline-flex items-center gap-1 text-sm font-bold text-sea"><Check className="size-4" aria-hidden />{t('groupsDemo.completed')}</span>}
                    </div>
                  </Card>
                </li>
              )
            })}
          </motion.ul>
        </AnimatePresence>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} title={active ? t(`${key}.title`) : ''}>
        {active && (
          <div className="p-6 sm:p-8">
            <DemoBadge kind="example" />
            <h3 className="mt-2 pr-10 text-2xl">{t(`${key}.title`)}</h3>
            <p className="mt-3 rounded-2xl bg-heading/5 p-4"><strong>{t('groupsDemo.assignment')}:</strong> {t(`${key}.assign`)}</p>
            <p className="mt-5 text-lg font-semibold text-heading">{t(`${key}.q`)}</p>
            <ul className="mt-3 space-y-3">
              {[0, 1, 2].map((n) => {
                const isRight = n === active.correct
                const isPicked = picked === n
                return (
                  <li key={n}>
                    <button
                      type="button"
                      onClick={() => choose(n)}
                      disabled={right}
                      aria-pressed={isPicked}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-semibold transition-colors',
                        !isPicked && 'border-heading/15 bg-surface text-heading hover:border-sea',
                        isPicked && isRight && 'border-turquoise bg-turquoise/15 text-heading',
                        isPicked && !isRight && 'border-terracotta bg-terracotta/10 text-heading',
                      )}
                    >
                      <span className="flex-1">{t(`${key}.o${n}`)}</span>
                      {isPicked && isRight && <Check className="size-5 text-turq-ink" aria-hidden />}
                      {isPicked && !isRight && <X className="size-5 text-terra-ink" aria-hidden />}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div aria-live="polite" className="mt-4">
              {picked !== null && <p className={cn('rounded-2xl px-4 py-3', right ? 'bg-turquoise/15' : 'bg-terracotta/10')}>{right ? t('groupsDemo.feedbackOk') : t('groupsDemo.feedbackNo')}</p>}
            </div>
            {right && (
              <div className="mt-5 rounded-2xl border border-dashed border-sea/50 bg-surface p-4">
                <p className="flex items-center gap-2 font-semibold text-heading"><Check className="size-5 text-turq-ink" aria-hidden />{t('groupsDemo.completed')} <DemoBadge kind="demo" /></p>
                <p className="mt-3 text-sm font-bold tracking-wide text-sea uppercase">{t('groupsDemo.sampleOutput')}</p>
                <blockquote className="mt-1 border-l-4 border-sand pl-4 italic">{t(`${key}.sample`)}</blockquote>
                <p className="mt-2 text-xs text-body/70">{t('groupsDemo.sampleNote')}</p>
              </div>
            )}
            <div className="mt-6 flex flex-wrap justify-between gap-3">
              {picked !== null && !right ? <Button variant="outline" onClick={() => setPicked(null)}><RotateCcw className="size-4" aria-hidden />{t('groupsDemo.tryAgain')}</Button> : <span />}
              <Button onClick={() => setActive(null)}>{t('common.close')}</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
