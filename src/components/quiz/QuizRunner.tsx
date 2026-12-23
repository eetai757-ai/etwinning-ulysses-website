import { AnimatePresence, motion } from 'motion/react'
import { Check, Clock, Flame, RotateCcw, Send, Sparkles, Trophy, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { quizBank, quizCategories, quizLevels, type QuizCategory, type QuizLevel } from '../../data/quizBank'
import { useDemoT } from '../../hooks/useDemoT'
import type { useLeaderboard } from '../../hooks/useLeaderboard'
import { cn } from '../../lib/cn'
import { pickRound, prepare, type RunQuestion } from '../../lib/quizRound'
import { isValidNickname } from '../../services/leaderboard'
import { addAttempt, bestAccuracy, getHistory, getNickname, setNickname, type Attempt } from '../../services/quizStore'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { DemoBadge } from '../ui/DemoBadge'
import { ProgressBar } from '../ui/ProgressBar'
import { ScenePic } from '../ui/ScenePic'

const SECONDS = 20
type Phase = 'setup' | 'play' | 'result'

interface AnswerRec {
  id: string
  cat: QuizCategory
  ok: boolean
}

type Board = ReturnType<typeof useLeaderboard>

const suggestNick = () => `Sailor-${100 + Math.floor(Math.random() * 900)}`

export function QuizRunner({ board }: { board: Board }) {
  const { t } = useDemoT()
  const { i18n: i18 } = useTranslation()
  const [phase, setPhase] = useState<Phase>('setup')
  const [cat, setCat] = useState<QuizCategory | 'all'>('all')
  const [level, setLevel] = useState<QuizLevel | 'all'>('all')
  const [count, setCount] = useState(10)
  const [timed, setTimed] = useState(false)

  const [round, setRound] = useState<RunQuestion[]>([])
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [timedOut, setTimedOut] = useState(false)
  const [answers, setAnswers] = useState<AnswerRec[]>([])
  const [streak, setStreak] = useState(0)
  const [left, setLeft] = useState(SECONDS)

  const [history, setHistory] = useState<Attempt[]>(() => getHistory())
  const [bestBefore, setBestBefore] = useState<number | null>(null)
  const [nick, setNick] = useState(() => getNickname() || suggestNick())
  const [sent, setSent] = useState<{ board: 'live' | 'local'; ok: boolean } | null>(null)
  const [nickError, setNickError] = useState(false)
  const [sending, setSending] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const pool = useMemo(() => quizBank.filter((q) => (cat === 'all' || q.cat === cat) && (level === 'all' || q.level === level)), [cat, level])
  const countOptions = [5, 10, 15].filter((n) => n <= pool.length)
  const effectiveCount = Math.min(count, pool.length)

  const current = round[i]
  const answered = picked !== null || timedOut
  const total = round.length
  const score = answers.filter((a) => a.ok).length

  const start = () => {
    if (pool.length === 0) return
    const questions = pickRound(pool, effectiveCount).map(prepare)
    setRound(questions)
    setI(0)
    setPicked(null)
    setTimedOut(false)
    setAnswers([])
    setStreak(0)
    setLeft(SECONDS)
    setSent(null)
    setPhase('play')
  }

  const record = (idx: number | null) => {
    if (!current || answered) return
    const ok = idx !== null && idx === current.correctIndex
    setPicked(idx)
    setTimedOut(idx === null)
    setAnswers((a) => [...a, { id: current.q.id, cat: current.q.cat, ok }])
    setStreak((s) => (ok ? s + 1 : 0))
  }

  // countdown for the optional timed challenge
  useEffect(() => {
    if (phase !== 'play' || !timed || answered) return
    if (left <= 0) {
      record(null)
      return
    }
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timed, answered, left])

  const next = () => {
    if (i + 1 < total) {
      setI(i + 1)
      setPicked(null)
      setTimedOut(false)
      setLeft(SECONDS)
      return
    }
    // finished: keep the personal best from *before* this attempt for the comparison
    const prev = getHistory()
    setBestBefore(bestAccuracy(prev))
    const c = answers.filter((a) => a.ok).length
    const attempt: Attempt = { at: new Date().toISOString(), correct: c, total, accuracy: Math.round((c / total) * 1000) / 10, category: cat, level }
    addAttempt(attempt)
    setHistory(getHistory())
    setPhase('result')
  }

  useEffect(() => {
    if (phase !== 'play' || !answered) return
    // move focus to the feedback so screen readers announce it
    document.getElementById('quiz-feedback')?.focus()
  }, [phase, answered])

  useEffect(() => {
    if (phase === 'result') headingRef.current?.focus()
  }, [phase])

  // keyboard and screen-reader users land on the new question after pressing "Next"
  useEffect(() => {
    if (phase === 'play') document.getElementById('quiz-question')?.focus()
  }, [phase, i])

  // ---- results ----
  const byCat = useMemo(() => {
    const m: Record<string, { c: number; t: number }> = {}
    for (const a of answers) {
      const e = (m[a.cat] ??= { c: 0, t: 0 })
      e.t += 1
      if (a.ok) e.c += 1
    }
    return m
  }, [answers])
  const accuracy = total ? Math.round((score / total) * 1000) / 10 : 0
  const tier = accuracy >= 90 ? 'top' : accuracy >= 50 ? 'mid' : 'low'
  const isNewBest = history.length > 0 && (bestBefore === null || accuracy > bestBefore) && accuracy > 0

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isValidNickname(nick)) {
      setNickError(true)
      return
    }
    setNickError(false)
    setSending(true)
    const clean = nick.trim()
    setNickname(clean)
    const res = await board.submit({
      nickname: clean,
      correct: score,
      total,
      category: cat,
      level,
      perCategory: byCat,
      answers: answers.map((a) => ({ id: a.id, ok: a.ok })),
      at: new Date().toISOString(),
    })
    setSending(false)
    setSent(res)
  }

  const cheerOk = t('quizUi.cheerOk', { returnObjects: true }) as unknown as string[]
  const cheerNo = t('quizUi.cheerNo', { returnObjects: true }) as unknown as string[]
  const rightPick = answered && picked === current?.correctIndex
  const qStat = current ? board.stats[current.q.id] : undefined
  const optionText = (rq: RunQuestion, display: number) =>
    rq.q.type === 'tf' ? t(display === 0 ? 'quizUi.true' : 'quizUi.false') : t(`quizUi.bank.${rq.q.id}.o${rq.order[display]}`)

  return (
    <Card className="mx-auto max-w-3xl p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-2xl">{t('quizUi.title')}</h2>
        <DemoBadge kind="sample" />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'setup' && (
          <motion.div key="setup" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <p className="text-body/80">{t('quizUi.intro')}</p>
            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-bold text-heading">{t('quizUi.categoryLabel')}</legend>
              <div className="flex flex-wrap gap-2">
                <Chip group="quiz-cat" active={cat === 'all'} onClick={() => setCat('all')}>{t('quizUi.allCategories')}</Chip>
                {quizCategories.map((c) => <Chip key={c} group="quiz-cat" active={cat === c} onClick={() => setCat(c)}>{t(`quizUi.cat.${c}`)}</Chip>)}
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-bold text-heading">{t('quizUi.difficultyLabel')}</legend>
              <div className="flex flex-wrap gap-2">
                <Chip group="quiz-level" active={level === 'all'} onClick={() => setLevel('all')}>{t('quizUi.allLevels')}</Chip>
                {quizLevels.map((l) => <Chip key={l} group="quiz-level" active={level === l} onClick={() => setLevel(l)}>{t(`quizUi.level.${l}`)}</Chip>)}
              </div>
            </fieldset>
            {pool.length > 0 && (
              <fieldset className="mt-5">
                <legend className="mb-2 text-sm font-bold text-heading">{t('quizUi.countLabel')}</legend>
                <div className="flex flex-wrap gap-2">
                  {(countOptions.length ? countOptions : [pool.length]).map((n) => (
                    <Chip key={n} group="quiz-count" active={effectiveCount === n} onClick={() => setCount(n)}>{n}</Chip>
                  ))}
                </div>
              </fieldset>
            )}
            <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl bg-heading/5 px-4 py-3">
              <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="size-5 accent-[var(--color-terracotta)]" />
              <span className="flex items-center gap-2 font-semibold text-heading"><Clock className="size-4 text-terracotta" aria-hidden />{t('quizUi.timedLabel', { s: SECONDS })}</span>
            </label>
            <p className={cn('mt-4 text-sm font-semibold', pool.length ? 'text-body/70' : 'text-danger')} aria-live="polite">
              {pool.length ? t('quizUi.poolInfo', { n: pool.length }) : t('quizUi.notEnough')}
            </p>
            <Button className="mt-5" size="lg" variant="accent" onClick={start} disabled={pool.length === 0}>{t('quizUi.start')}</Button>
          </motion.div>
        )}

        {phase === 'play' && current && (
          <motion.div key={`q-${i}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-heading">
              <span>{t('quizUi.questionOf', { n: i + 1, total })}</span>
              <span className="flex items-center gap-3">
                {streak >= 2 && <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2.5 py-0.5 text-terra-ink"><Flame className="size-4" aria-hidden />{t('quizUi.streak', { n: streak })}</span>}
                <span>{t('quizUi.score', { score })}</span>
              </span>
            </div>
            <ProgressBar value={i + (answered ? 1 : 0)} max={total} label={t('quizUi.progress')} />
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide uppercase">
              <span className="rounded-full bg-heading/8 px-2.5 py-1 text-body/75">{t(`quizUi.cat.${current.q.cat}`)}</span>
              <span className="rounded-full bg-heading/8 px-2.5 py-1 text-body/75">{t(`quizUi.level.${current.q.level}`)}</span>
              <span className="rounded-full bg-heading/8 px-2.5 py-1 text-body/75">{t(`quizUi.type.${current.q.type}`)}</span>
              {timed && !answered && <span className={cn('ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1', left <= 5 ? 'bg-danger-soft text-danger' : 'bg-turquoise/20 text-turq-ink')}><Clock className="size-3.5" aria-hidden />{t('quizUi.timeLeft', { s: left })}</span>}
            </div>
            {i + 1 === Math.ceil(total / 2) && total >= 6 && !answered && <p className="mt-3 text-sm font-semibold text-turq-ink">{t('quizUi.half')}</p>}

            {current.q.type === 'image' && current.q.scene && (
              <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-heading/10">
                <ScenePic scene={current.q.scene} seed={3} className="max-h-48" />
                <span className="sr-only">{t('quizUi.imageAlt')}</span>
              </div>
            )}
            <h3 id="quiz-question" tabIndex={-1} className="mt-4 font-display text-xl leading-snug text-heading focus:outline-none sm:text-2xl">{t(`quizUi.bank.${current.q.id}.q`)}</h3>

            <ul className={cn('mt-4 gap-3', current.q.type === 'tf' ? 'grid grid-cols-2' : 'space-y-3')}>
              {current.order.map((_, d) => {
                const isRight = d === current.correctIndex
                const isPicked = picked === d
                return (
                  <li key={d}>
                    <motion.button
                      type="button"
                      onClick={() => record(d)}
                      disabled={answered}
                      aria-pressed={isPicked}
                      animate={answered && isPicked ? (isRight ? { scale: [1, 1.03, 1] } : { x: [0, -8, 8, -5, 5, 0] }) : {}}
                      transition={{ duration: 0.4 }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-semibold transition-colors',
                        !answered && 'border-heading/15 bg-surface text-heading hover:border-sea hover:bg-soft',
                        answered && isRight && 'border-turquoise bg-turquoise/15 text-heading shadow-[0_0_0_4px_rgb(72_184_176/0.18)]',
                        answered && isPicked && !isRight && 'border-terracotta bg-terracotta/10 text-heading',
                        answered && !isPicked && !isRight && 'border-heading/10 bg-surface text-body/55',
                      )}
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-heading/10 text-sm">{current.q.type === 'tf' ? (d === 0 ? 'T' : 'F') : String.fromCharCode(65 + d)}</span>
                      <span className="flex-1">{optionText(current, d)}</span>
                      {answered && isRight && <Check className="size-5 text-turq-ink" aria-hidden />}
                      {answered && isPicked && !isRight && <X className="size-5 text-terra-ink" aria-hidden />}
                    </motion.button>
                  </li>
                )
              })}
            </ul>

            <div id="quiz-feedback" tabIndex={-1} aria-live="polite" className="mt-4 min-h-16 focus:outline-none">
              {answered && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn('rounded-2xl px-4 py-3', rightPick ? 'bg-turquoise/15' : 'bg-terracotta/10')}>
                  {timedOut && <p className="mb-1 text-sm font-semibold text-danger">{t('quizUi.timeUp')}</p>}
                  <p>
                    <strong>{rightPick ? cheerOk[answers.length % cheerOk.length] : cheerNo[answers.length % cheerNo.length]}</strong>{' '}
                    {!rightPick && <span className="font-semibold">{t('quizUi.answerWas', { answer: optionText(current, current.correctIndex) })}. </span>}
                    {t(`quizUi.bank.${current.q.id}.e`)}
                  </p>
                  {qStat && qStat.answered >= 5 ? (
                    <p className={cn('mt-2 inline-flex flex-wrap items-center gap-x-2 rounded-full px-3 py-1 text-xs font-bold', qStat.correct / qStat.answered >= 0.75 ? 'bg-turquoise/25 text-turq-ink' : qStat.correct / qStat.answered <= 0.5 ? 'bg-terracotta/20 text-terra-ink' : 'bg-heading/10 text-body/80')}>
                      {qStat.correct / qStat.answered >= 0.75 ? t('quizUi.statEasy') : qStat.correct / qStat.answered <= 0.5 ? t('quizUi.statHard') : ''}
                      <span className="font-semibold opacity-80">{t('quizUi.statScope', { n: qStat.answered, scope: board.mode === 'live' ? t('quizUi.scopeLive') : t('quizUi.scopeLocal') })}</span>
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-body/60">{t('quizUi.statNone')}</p>
                  )}
                </motion.div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => setPhase('setup')} className="rounded-full px-3 py-2 text-sm font-semibold text-body/70 hover:bg-heading/5 hover:text-heading">{t('quizUi.quit')}</button>
              <Button onClick={next} disabled={!answered}>{i + 1 >= total ? t('quizUi.seeResults') : t('quizUi.next')}</Button>
            </div>
          </motion.div>
        )}

        {phase === 'result' && (
          <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="relative">
            {accuracy >= 80 && <Burst />}
            <p className="text-center text-xs font-extrabold tracking-[0.18em] text-terra-ink uppercase">{t('quizUi.completed')}</p>
            <h3 ref={headingRef} tabIndex={-1} className="mt-1 text-center text-3xl focus:outline-none">{t('quizUi.resultTitle')}</h3>
            <div className="mx-auto mt-5 grid max-w-md place-items-center">
              <svg viewBox="0 0 120 120" className="size-36" role="img" aria-label={`${t('quizUi.accuracy')}: ${accuracy}%`}>
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-heading/10" />
                <motion.circle
                  cx="60" cy="60" r="52" fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-turquoise"
                  transform="rotate(-90 60 60)" strokeDasharray={2 * Math.PI * 52}
                  initial={{ strokeDashoffset: 2 * Math.PI * 52 }} animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - accuracy / 100) }} transition={{ duration: 0.9, ease: 'easeOut' }}
                />
                <text x="60" y="66" textAnchor="middle" className="fill-heading font-display text-[26px] font-semibold">{accuracy.toLocaleString(i18.resolvedLanguage, { maximumFractionDigits: 1 })}%</text>
              </svg>
              <p className="mt-2 text-lg font-semibold text-heading">{t('quizUi.scoreLine', { correct: score, total })}</p>
              {isNewBest && <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-terracotta/15 px-3 py-1 text-sm font-bold text-terra-ink"><Trophy className="size-4" aria-hidden />{t('quizUi.newBest')}</p>}
            </div>
            <p className="mx-auto mt-3 max-w-lg text-center text-body/85">{t(`quizUi.tier.${tier}`)}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                [t('quizUi.totalLabel'), total],
                [t('quizUi.correctLabel'), score],
                [t('quizUi.incorrectLabel'), total - score],
                [t('quizUi.accuracy'), `${accuracy.toLocaleString(i18.resolvedLanguage, { maximumFractionDigits: 1 })}%`],
              ].map(([k, v]) => (
                <div key={String(k)} className="rounded-2xl bg-heading/5 p-3 text-center">
                  <dt className="text-xs font-bold tracking-wide text-body/65 uppercase">{k}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-heading">{v}</dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-6 text-lg">{t('quizUi.byCategory')}</h4>
            <ul className="mt-2 space-y-2">
              {Object.entries(byCat).map(([c, v]) => (
                <li key={c}>
                  <div className="flex justify-between text-sm font-semibold text-heading"><span>{t(`quizUi.cat.${c}`)}</span><span>{v.c}/{v.t}</span></div>
                  <ProgressBar value={v.c} max={v.t} label={t(`quizUi.cat.${c}`)} className="mt-1 h-2" />
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-heading/10 p-4">
                <p className="text-sm font-bold text-heading">{bestAccuracy(history) !== null ? t('quizUi.personalBest', { p: bestAccuracy(history) }) : ''}</p>
                <p className="mt-2 text-xs font-bold tracking-wide text-body/60 uppercase">{t('quizUi.previous')}</p>
                {history.length <= 1 ? (
                  <p className="mt-1 text-sm text-body/70">{t('quizUi.noPrevious')}</p>
                ) : (
                  <ul className="mt-1 space-y-1 text-sm text-body/80">
                    {history.slice(-6, -1).reverse().map((a) => (
                      <li key={a.at} className="flex justify-between gap-2"><span>{new Intl.DateTimeFormat(i18.resolvedLanguage, { dateStyle: 'short', timeStyle: 'short' }).format(new Date(a.at))}</span><span className="font-semibold">{a.correct}/{a.total} · {a.accuracy}%</span></li>
                    ))}
                  </ul>
                )}
              </div>
              <form onSubmit={submit} className="rounded-2xl border border-heading/10 p-4" noValidate>
                <label htmlFor="nick" className="text-sm font-bold text-heading">{t('quizUi.submitTitle')}</label>
                <input
                  id="nick" value={nick} onChange={(e) => { setNick(e.target.value); setNickError(false) }} maxLength={20} autoComplete="off" disabled={sent?.ok === true}
                  aria-invalid={nickError} aria-describedby="nick-hint"
                  className="mt-2 h-11 w-full rounded-xl border border-heading/20 bg-surface px-3 text-body focus:border-sea"
                />
                <p id="nick-hint" className={cn('mt-1 text-xs', nickError ? 'font-semibold text-danger' : 'text-body/65')}>{nickError ? t('quizUi.nicknameInvalid') : t('quizUi.nicknameHint')}</p>
                <Button type="submit" size="sm" className="mt-3" disabled={sending || sent?.ok === true}><Send className="size-4" aria-hidden />{t('quizUi.submit')}</Button>
                <p aria-live="polite" className="mt-2 text-sm font-semibold">
                  {sent && (sent.ok ? <span className="text-ok">{t('quizUi.submitted', { mode: sent.board === 'live' ? t('quizUi.lbLive') : t('quizUi.lbLocal') })}</span> : <span className="text-danger">{t('quizUi.submitError')}</span>)}
                </p>
              </form>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="accent" onClick={start}><RotateCcw className="size-4" aria-hidden />{t('quizUi.restart')}</Button>
              <Button variant="outline" onClick={() => setPhase('setup')}>{t('quizUi.changeSettings')}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

/** A short, quiet sparkle burst for good results. Decorative only. */
function Burst() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-8 flex justify-center">
      {Array.from({ length: 10 }).map((_, k) => {
        const a = (k / 10) * Math.PI * 2
        return (
          <motion.span
            key={k}
            className="absolute text-terracotta"
            initial={{ opacity: 0.9, x: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, x: Math.cos(a) * 90, y: Math.sin(a) * 70, scale: 1.1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <Sparkles className="size-4" />
          </motion.span>
        )
      })}
    </div>
  )
}
