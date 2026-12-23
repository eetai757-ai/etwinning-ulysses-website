import { useCallback, useEffect, useState } from 'react'
import { subscribe } from '../services/db'
import { localProvider, supabaseConfigured, supabaseProvider, type LeaderboardRow, type QuestionStats, type QuizResult } from '../services/leaderboard'

/** 'live' is only ever set after a real request to the online backend succeeded. */
export type BoardMode = 'connecting' | 'live' | 'local'

export function useLeaderboard() {
  const [mode, setMode] = useState<BoardMode>(supabaseConfigured ? 'connecting' : 'local')
  const [rows, setRows] = useState<LeaderboardRow[]>([])
  const [stats, setStats] = useState<QuestionStats>({})
  const [fellBack, setFellBack] = useState(false)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    if (supabaseConfigured) {
      try {
        const live = await supabaseProvider.list()
        setRows(live)
        setStats(await supabaseProvider.questionStats().catch(() => ({})))
        setMode('live')
        setFellBack(false)
        setLoading(false)
        return
      } catch {
        setFellBack(true)
      }
    }
    setRows(await localProvider.list())
    setStats(await localProvider.questionStats())
    setMode('local')
    setLoading(false)
  }, [])

  useEffect(() => {
    void refresh()
    return subscribe(['leaderboard'], () => void refresh())
  }, [refresh])

  /** Sends a result to the active board. If the online board fails, the result is kept on this device instead. */
  const submit = useCallback(
    async (result: QuizResult): Promise<{ board: 'live' | 'local'; ok: boolean }> => {
      if (mode === 'live') {
        try {
          await supabaseProvider.submit(result)
          await refresh()
          return { board: 'live', ok: true }
        } catch {
          await localProvider.submit(result)
          return { board: 'local', ok: false }
        }
      }
      await localProvider.submit(result)
      return { board: 'local', ok: true }
    },
    [mode, refresh],
  )

  return { mode, rows, stats, fellBack, loading, refresh, submit }
}
