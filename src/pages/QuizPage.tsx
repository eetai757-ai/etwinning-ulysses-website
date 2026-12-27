import { Award, CheckCircle2, Clock, Lock, LogIn, RefreshCw, ShieldCheck, Timer, Trophy, XCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { PageHero } from '../components/content/PageHero'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Section'
import { quizQuestions, type QuizCategory, type QuizDifficulty, type QuizQuestion } from '../data/quizQuestions'
import { useAuth } from '../hooks/useAuth'
import { useLive } from '../hooks/useLive'
import { cn } from '../lib/cn'
import { computeRoleModifier, getQuestionStats, listLeaderboard, listRoles, submitQuizAttempt } from '../services/api'
import type { LanguageCode } from '../types'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

interface PreparedQuestion {
  original: QuizQuestion
  shuffledOptions: string[]
  correctShuffledIndex: number
}

function prepareQuestions(list: QuizQuestion[], lang: LanguageCode): PreparedQuestion[] {
  return shuffleArray(list).map((q) => {
    const indexed = q.options[lang].map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }))
    const mixed = shuffleArray(indexed)
    return {
      original: q,
      shuffledOptions: mixed.map((m) => m.text),
      correctShuffledIndex: mixed.findIndex((m) => m.isCorrect),
    }
  })
}

const categories: (QuizCategory | 'all')[] = ['all', 'history', 'mythology', 'geography', 'culture', 'project', 'discoveries']
const difficulties: (QuizDifficulty | 'all')[] = ['all', 'beginner', 'intermediate', 'advanced']

export default function QuizPage() {
  const { t, i18n } = useTranslation()
  const lang = (['en', 'it', 'tr', 'es'].includes(i18n.resolvedLanguage ?? '') ? i18n.resolvedLanguage : 'en') as LanguageCode
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const viewingLeaderboardOnly = location.hash === '#leaderboard'

  const { data: roles = [] } = useLive(listRoles, ['roles'])
  const { data: leaderboard = [] } = useLive(listLeaderboard, ['quiz', 'roles'])
  const { data: stats = {} } = useLive(getQuestionStats, ['quiz'])

  const [category, setCategory] = useState<QuizCategory | 'all'>('all')
  const [difficulty, setDifficulty] = useState<QuizDifficulty | 'all'>('all')
  const [timerEnabled, setTimerEnabled] = useState(true)
  const [nickname, setNickname] = useState('')
  const [phase, setPhase] = useState<'setup' | 'playing' | 'results'>('setup')

  const [questions, setQuestions] = useState<PreparedQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([])
  const [secondsLeft, setSecondsLeft] = useState(25)
  const [startedAt, setStartedAt] = useState<number>(0)
  const [lastPoints, setLastPoints] = useState<{ raw: number; adjusted: number; multiplier: number; bonus: number } | null>(null)

  const effectiveNickname = nickname || user?.displayName || ''

  const filteredPool = useMemo(
    () =>
      quizQuestions.filter(
        (q) => (category === 'all' || q.category === category) && (difficulty === 'all' || q.difficulty === difficulty),
      ),
    [category, difficulty],
  )

  const startQuiz = () => {
    if (!user) {
      navigate('/admin/login?reason=quiz&next=/quiz')
      return
    }
    const pool = filteredPool.length > 0 ? filteredPool : quizQuestions
    setQuestions(prepareQuestions(pool, lang))
    setCurrentIdx(0)
    setSelectedOpt(null)
    setAnswers([])
    setSecondsLeft(25)
    setStartedAt(Date.now())
    setLastPoints(null)
    setPhase('playing')
  }

  const handleSelect = (optIdx: number) => {
    if (selectedOpt !== null) return
    const q = questions[currentIdx]
    setSelectedOpt(optIdx)
    const isCorrect = optIdx === q.correctShuffledIndex
    setAnswers((prev) => [...prev, { questionId: q.original.id, correct: isCorrect }])
  }

  useEffect(() => {
    if (phase !== 'playing' || !timerEnabled || selectedOpt !== null) return
    if (secondsLeft <= 0) {
      const q = questions[currentIdx]
      if (!q) return
      const timer = window.setTimeout(() => {
        setSelectedOpt(-1)
        setAnswers((prev) => [...prev, { questionId: q.original.id, correct: false }])
      }, 0)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [phase, timerEnabled, secondsLeft, selectedOpt, questions, currentIdx])

  const nextQuestion = async () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1)
      setSelectedOpt(null)
      setSecondsLeft(25)
      return
    }
    // Finish & submit attempt
    const totalCorrect = answers.filter((a) => a.correct).length
    const durationSeconds = Math.round((Date.now() - startedAt) / 1000)
    const roleIds = user?.roleIds && user.roleIds.length > 0 ? user.roleIds : ['student']
    const mod = computeRoleModifier(roleIds, roles)
    const attempt = await submitQuizAttempt({
      nickname: effectiveNickname.trim() || t('quiz.anonymousDefault'),
      category,
      difficulty,
      totalQuestions: questions.length,
      correctAnswers: totalCorrect,
      durationSeconds,
      questionResults: answers,
    })
    setLastPoints({ raw: attempt.rawPoints, adjusted: attempt.adjustedPoints, multiplier: mod.multiplier, bonus: mod.bonus })
    setPhase('results')
  }

  const currentQ = questions[currentIdx]
  const correctCount = answers.filter((a) => a.correct).length
  const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0

  if (loading) return <div className="min-h-[60vh] bg-ivory" />
  // Enforce authentication before starting/entering the exam directly.
  // Guests arriving specifically via the Leaderboard link (#leaderboard) may still view rankings.
  if (!user && !viewingLeaderboardOnly) {
    return <Navigate to="/admin/login?reason=quiz&next=/quiz" replace />
  }

  return (
    <>
      <PageHero icon={Trophy} title={t('quiz.pageTitle')} intro={t('quiz.pageIntro')} />

      <Container className="grid gap-8 py-12 lg:grid-cols-[1.25fr_1fr]">
        {/* Interactive Quiz Area */}
        <section className="rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lift sm:p-8">
          {!user ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="inline-flex size-16 items-center justify-center rounded-3xl bg-navy/8 text-navy">
                <Lock className="size-8" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-navy sm:text-3xl">
                {t('quiz.loginRequiredTitle')}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
                {t('quiz.loginRequiredDesc')}
              </p>
              <Link
                to="/admin/login?reason=quiz&next=/quiz"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f06e22] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(240,110,34,0.55)] transition-colors hover:bg-[#d95b13]"
              >
                <LogIn className="size-4" aria-hidden />
                {t('quiz.loginToStart')}
              </Link>
            </div>
          ) : (
          <AnimatePresence mode="wait">
            {phase === 'setup' && (
              <motion.div key="setup" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <h2 className="text-2xl font-semibold text-navy">{t('quiz.setupTitle')}</h2>
                <p className="mt-2 text-sm text-ink/65">{t('quiz.setupDesc')}</p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="quiz-nick" className="block text-sm font-bold text-navy">
                      {t('quiz.nicknameLabel')}
                    </label>
                    <input
                      id="quiz-nick"
                      value={effectiveNickname}
                      onChange={(e) => setNickname(e.target.value)}
                      maxLength={28}
                      placeholder={t('quiz.nicknamePlaceholder')}
                      className="mt-1.5 w-full rounded-xl border border-navy/15 bg-white px-4 py-2.5 text-sm text-ink focus:border-sea focus:outline-none focus:ring-3 focus:ring-sea/15"
                    />
                    <p className="mt-1 text-xs text-ink/55">{t('quiz.privacyNote')}</p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-navy">{t('quiz.categoryLabel')}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={cn(
                            'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                            category === cat ? 'bg-navy text-ivory' : 'bg-sand-light text-navy hover:bg-sand',
                          )}
                        >
                          {t(`quiz.categories.${cat}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-navy">{t('quiz.difficultyLabel')}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {difficulties.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDifficulty(d)}
                          className={cn(
                            'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                            difficulty === d ? 'bg-terracotta text-white' : 'bg-sand-light text-navy hover:bg-sand',
                          )}
                        >
                          {t(`quiz.difficulties.${d}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-sand-light/60 p-4 text-sm font-semibold text-navy">
                    <input
                      type="checkbox"
                      checked={timerEnabled}
                      onChange={(e) => setTimerEnabled(e.target.checked)}
                      className="size-4 accent-terracotta"
                    />
                    <Timer className="size-4 text-terracotta" aria-hidden />
                    {t('quiz.timerOption')}
                  </label>

                  <Button size="lg" onClick={startQuiz} className="w-full bg-[#f06e22] text-white hover:bg-[#d95b13]">
                    {t('quiz.startBtn')} ({filteredPool.length || quizQuestions.length})
                  </Button>
                </div>
              </motion.div>
            )}

            {phase === 'playing' && currentQ && (
              <motion.div key={currentQ.original.id} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-sand-light px-3 py-1 text-xs font-bold text-navy">
                    {currentIdx + 1} / {questions.length} · {t(`quiz.categories.${currentQ.original.category}`)}
                  </span>
                  {timerEnabled && (
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold',
                        secondsLeft <= 7 ? 'bg-red-100 text-red-700' : 'bg-sea/10 text-sea',
                      )}
                    >
                      <Clock className="size-3.5" aria-hidden /> {secondsLeft}s
                    </span>
                  )}
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand-light">
                  <div
                    className="h-full rounded-full bg-terracotta transition-all duration-300"
                    style={{ width: `${((currentIdx + (selectedOpt !== null ? 1 : 0)) / questions.length) * 100}%` }}
                  />
                </div>

                <h2 className="mt-6 font-display text-2xl leading-snug font-semibold text-navy">
                  {currentQ.original.prompt[lang]}
                </h2>

                {stats[currentQ.original.id] && (
                  <p className="mt-2 text-xs text-ink/55">
                    {t('quiz.communityAccuracy', {
                      pct: Math.round((stats[currentQ.original.id].correctCount / Math.max(1, stats[currentQ.original.id].attempts)) * 100),
                      count: stats[currentQ.original.id].attempts,
                    })}
                  </p>
                )}

                <ul className="mt-6 space-y-3">
                  {currentQ.shuffledOptions.map((opt, idx) => {
                    const isPicked = selectedOpt === idx
                    const isRight = idx === currentQ.correctShuffledIndex
                    const revealed = selectedOpt !== null
                    return (
                      <li key={`${currentQ.original.id}-${idx}`}>
                        <button
                          type="button"
                          disabled={revealed}
                          onClick={() => handleSelect(idx)}
                          className={cn(
                            'flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all',
                            !revealed && 'border-navy/12 bg-white text-navy hover:border-sea hover:bg-sea/5',
                            revealed && isRight && 'border-emerald-500 bg-emerald-50 text-emerald-900',
                            revealed && isPicked && !isRight && 'border-red-400 bg-red-50 text-red-900',
                            revealed && !isRight && !isPicked && 'border-navy/8 bg-white/60 text-ink/50',
                          )}
                        >
                          <span>{opt}</span>
                          {revealed && isRight && <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-hidden />}
                          {revealed && isPicked && !isRight && <XCircle className="size-5 shrink-0 text-red-500" aria-hidden />}
                        </button>
                      </li>
                    )
                  })}
                </ul>

                {selectedOpt !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'mt-6 rounded-2xl p-4 text-sm leading-relaxed',
                      selectedOpt === currentQ.correctShuffledIndex
                        ? 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
                        : 'bg-amber-50 text-amber-950 ring-1 ring-amber-200',
                    )}
                  >
                    <p className="font-bold">
                      {selectedOpt === currentQ.correctShuffledIndex ? t('quiz.feedbackCorrect') : t('quiz.feedbackIncorrect')}
                    </p>
                    <p className="mt-1">{currentQ.original.explanation[lang]}</p>
                    <div className="mt-4 flex justify-end">
                      <Button onClick={nextQuestion}>
                        {currentIdx + 1 < questions.length ? t('quiz.nextQuestion') : t('quiz.seeResults')}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {phase === 'results' && (
              <motion.div key="results" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <span className="mx-auto inline-flex size-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-700">
                  <Award className="size-8" aria-hidden />
                </span>
                <h2 className="mt-4 text-3xl font-semibold text-navy">{t('quiz.resultsTitle')}</h2>
                <p className="mt-2 text-sm text-ink/65">
                  {t('quiz.resultsSummary', { correct: correctCount, total: questions.length, pct: accuracy })}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-sand-light/60 p-4">
                    <p className="text-2xl font-bold text-navy">{accuracy}%</p>
                    <p className="text-xs font-semibold text-ink/60">{t('quiz.accuracyLabel')}</p>
                  </div>
                  <div className="rounded-2xl bg-sand-light/60 p-4">
                    <p className="text-2xl font-bold text-emerald-700">{correctCount}</p>
                    <p className="text-xs font-semibold text-ink/60">{t('quiz.correctLabel')}</p>
                  </div>
                  <div className="rounded-2xl bg-sand-light/60 p-4">
                    <p className="text-2xl font-bold text-terracotta">{lastPoints?.adjusted ?? 0}</p>
                    <p className="text-xs font-semibold text-ink/60">{t('quiz.pointsLabel')}</p>
                  </div>
                </div>

                {lastPoints && (
                  <p className="mt-4 text-xs text-ink/60">
                    {t('quiz.roleModifierNote', {
                      raw: lastPoints.raw,
                      mult: lastPoints.multiplier.toFixed(2),
                      bonus: lastPoints.bonus,
                      total: lastPoints.adjusted,
                    })}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Button onClick={startQuiz} size="lg">
                    <RefreshCw className="size-4" aria-hidden /> {t('quiz.playAgain')}
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => setPhase('setup')}>
                    {t('quiz.changeSettings')}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          )}
        </section>

        {/* Dynamic Role-Aware Leaderboard */}
        <aside id="leaderboard" className="scroll-mt-28 rounded-[2rem] border border-navy/10 bg-white p-6 shadow-lift sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-navy">
                <Trophy className="size-6 text-amber-500" aria-hidden />
                {t('quiz.leaderboardTitle')}
              </h2>
              <p className="mt-1 text-xs text-ink/60">{t('quiz.leaderboardFormula')}</p>
            </div>
            <ShieldCheck className="size-5 shrink-0 text-sea" aria-hidden />
          </div>

          {leaderboard.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-navy/20 p-8 text-center text-sm text-ink/60">
              {t('quiz.leaderboardEmpty')}
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {leaderboard.map((entry, idx) => {
                const mod = computeRoleModifier(entry.roleIds, roles)
                const primary = mod.primaryRole
                const medalColor =
                  idx === 0 ? 'bg-amber-400 text-amber-950' : idx === 1 ? 'bg-slate-300 text-slate-900' : idx === 2 ? 'bg-orange-300 text-orange-950' : 'bg-sand-light text-navy'
                return (
                  <li
                    key={entry.nickname}
                    className={cn(
                      'flex items-center gap-3 rounded-2xl border p-3.5 transition-all',
                      idx < 3 ? 'border-amber-300/60 bg-amber-50/40' : 'border-navy/10 bg-sand-light/25',
                    )}
                  >
                    <span className={cn('inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold', medalColor)}>
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-bold" style={{ color: primary?.color }}>
                          {entry.nickname}
                        </span>
                        {primary && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[0.65rem] font-extrabold text-white"
                            style={{ backgroundColor: primary.color }}
                          >
                            {primary.name}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-ink/60">
                        {entry.totalCorrect}/{entry.totalAnswered} · {entry.quizzesCompleted} {t('quiz.attemptsShort')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-navy">{entry.accuracyPct.toFixed(1)}%</p>
                      <p className="text-[0.7rem] font-bold text-terracotta">{entry.adjustedPoints} pts</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}

          <p className="mt-6 text-[0.72rem] leading-relaxed text-ink/55">
            {t('quiz.localBackendNote')}
          </p>
        </aside>
      </Container>
    </>
  )
}
