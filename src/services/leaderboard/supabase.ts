import type { LeaderboardProvider, LeaderboardRow, QuestionStats } from './types'

/**
 * Shared online provider, talking to a Supabase project through its REST API with the public anon key only.
 * Reading goes through two read-only views; writing is insert-only (see supabase/schema.sql for the Row Level Security rules).
 * No service-role key is ever used or needed in the browser.
 */
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '')
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigured = Boolean(url && key)

const headers = (extra?: Record<string, string>): Record<string, string> => ({
  apikey: key ?? '',
  Authorization: `Bearer ${key ?? ''}`,
  'Content-Type': 'application/json',
  ...extra,
})

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { ...headers(), ...(init?.headers as Record<string, string> | undefined) } })
  if (!res.ok) throw new Error(`Leaderboard service answered ${res.status}`)
  return (res.status === 204 ? undefined : await res.json()) as T
}

interface ViewRow { nickname: string; correct: number; answered: number; quizzes: number; accuracy: number; last_at: string }
interface StatRow { question_id: string; answered: number; correct: number }

export const supabaseProvider: LeaderboardProvider = {
  id: 'supabase',
  async list() {
    const rows = await request<ViewRow[]>('leaderboard_view?select=*&limit=50')
    return rows.map<LeaderboardRow>((r, i) => ({
      rank: i + 1,
      nickname: r.nickname,
      correct: r.correct,
      answered: r.answered,
      quizzes: r.quizzes,
      accuracy: Number(r.accuracy),
      lastAt: r.last_at,
    }))
  },
  async submit(result) {
    // 1) one row per finished quiz
    await request<void>('quiz_results', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        nickname: result.nickname,
        correct: result.correct,
        total: result.total,
        category: result.category,
        level: result.level,
      }),
    })
    // 2) one row per answered question, for the aggregated question statistics (best effort)
    await request<void>('quiz_answers', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify(result.answers.map((a) => ({ question_id: a.id, correct: a.ok }))),
    }).catch(() => undefined)
  },
  async questionStats() {
    const rows = await request<StatRow[]>('question_stats_view?select=*')
    const stats: QuestionStats = {}
    for (const r of rows) stats[r.question_id] = { answered: r.answered, correct: r.correct }
    return stats
  },
}
