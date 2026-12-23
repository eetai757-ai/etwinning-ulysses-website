import { Medal, RefreshCw, ShieldCheck, Trophy, WifiOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useDemoT } from '../../hooks/useDemoT'
import type { BoardMode } from '../../hooks/useLeaderboard'
import { cn } from '../../lib/cn'
import type { LeaderboardRow } from '../../services/leaderboard'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface Props {
  mode: BoardMode
  rows: LeaderboardRow[]
  fellBack: boolean
  loading: boolean
  onRefresh: () => void
  me?: string
}

const podium = ['text-[#b8860b]', 'text-[#8a94a0]', 'text-[#a8642f]']

export function Leaderboard({ mode, rows, fellBack, loading, onRefresh, me }: Props) {
  const { t } = useDemoT()
  const { i18n } = useTranslation()
  const live = mode === 'live'
  const fmt = (iso: string) => new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))

  return (
    <Card className="p-0">
      <div className="flex flex-wrap items-start justify-between gap-3 p-5 sm:p-6">
        <div>
          <h2 className="flex items-center gap-2 text-2xl"><Trophy className="size-6 text-terracotta" aria-hidden />{t('leaderboard.title')}</h2>
          <p className="mt-1 max-w-xl text-sm text-body/75">{t('leaderboard.subtitle')}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onRefresh} disabled={loading}>
          <RefreshCw className={cn('size-4', loading && 'animate-spin')} aria-hidden />{t('leaderboard.refresh')}
        </Button>
      </div>

      <div className="px-5 sm:px-6" aria-live="polite">
        {mode === 'connecting' ? (
          <p className="rounded-xl bg-heading/5 px-4 py-3 text-sm font-semibold text-body/80">{t('leaderboard.connecting')}</p>
        ) : (
          <div className={cn('rounded-xl border px-4 py-3 text-sm', live ? 'border-ok/30 bg-ok-soft text-ok' : 'border-warn-line bg-warn-soft text-warn')}>
            <p className="flex items-center gap-2 font-extrabold tracking-wide">
              {live ? <ShieldCheck className="size-4" aria-hidden /> : <WifiOff className="size-4" aria-hidden />}
              {live ? t('leaderboard.modeLive') : t('leaderboard.modeLocal')}
            </p>
            <p className="mt-1">{live ? t('leaderboard.noteLive') : t('leaderboard.noteLocal')}</p>
            {fellBack && !live && <p className="mt-1 font-semibold">{t('leaderboard.fallback')}</p>}
          </div>
        )}
      </div>

      <div className="mt-4 overflow-x-auto">
        {rows.length === 0 ? (
          <div className="px-6 pb-8 text-center">
            <Medal className="mx-auto size-9 text-heading/30" aria-hidden />
            <p className="mt-2 font-semibold text-heading">{t('leaderboard.empty')}</p>
            <p className="text-sm text-body/70">{t('leaderboard.emptyHint')}</p>
          </div>
        ) : (
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">{t('leaderboard.title')}</caption>
            <thead>
              <tr className="border-y border-heading/10 bg-heading/[0.04] text-xs tracking-wide text-body/70 uppercase">
                <th scope="col" className="px-4 py-2.5 sm:px-6">{t('leaderboard.rank')}</th>
                <th scope="col" className="px-2 py-2.5">{t('leaderboard.nickname')}</th>
                <th scope="col" className="px-2 py-2.5 text-right">{t('leaderboard.accuracy')}</th>
                <th scope="col" className="px-2 py-2.5 text-right">{t('leaderboard.correct')}</th>
                <th scope="col" className="px-2 py-2.5 text-right">{t('leaderboard.quizzes')}</th>
                <th scope="col" className="px-4 py-2.5 sm:px-6">{t('leaderboard.updated')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const mine = me !== undefined && me !== '' && r.nickname.toLowerCase() === me.toLowerCase()
                return (
                  <tr key={r.nickname} className={cn('border-b border-heading/8 last:border-0', mine && 'bg-turquoise/10', r.rank <= 3 && 'font-semibold')}>
                    <td className="px-4 py-3 sm:px-6">
                      {r.rank <= 3 ? (
                        <span className={cn('inline-flex items-center gap-1.5', podium[r.rank - 1])}><Medal className="size-5" aria-hidden />{r.rank}</span>
                      ) : (
                        r.rank
                      )}
                    </td>
                    <td className="px-2 py-3 text-heading">
                      {r.nickname}
                      {mine && <span className="ml-2 rounded-full bg-turquoise/25 px-2 py-0.5 text-[0.65rem] font-extrabold tracking-wide text-turq-ink uppercase">{t('leaderboard.you')}</span>}
                    </td>
                    <td className="px-2 py-3 text-right tabular-nums">{r.accuracy.toLocaleString(i18n.resolvedLanguage, { maximumFractionDigits: 1 })}%</td>
                    <td className="px-2 py-3 text-right tabular-nums">{r.correct}/{r.answered}</td>
                    <td className="px-2 py-3 text-right tabular-nums">{r.quizzes}</td>
                    <td className="px-4 py-3 text-body/70 sm:px-6">{fmt(r.lastAt)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
      <p className="px-5 pt-3 pb-5 text-xs text-body/65 sm:px-6">{t('leaderboard.rules')} {t('leaderboard.privacy')}</p>
    </Card>
  )
}
