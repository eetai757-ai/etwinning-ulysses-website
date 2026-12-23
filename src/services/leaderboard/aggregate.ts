import type { LeaderboardRow, QuestionStats, QuizResult } from './types'

/**
 * Ranking rule (shown to visitors on the leaderboard):
 *   accuracy = correct answers / answered questions x 100, summed over all quizzes of a nickname.
 *   Ties: more answered questions first, then the most recent result.
 */
export function aggregate(results: QuizResult[], limit = 50): LeaderboardRow[] {
  const by = new Map<string, { nickname: string; correct: number; answered: number; quizzes: number; lastAt: string }>()
  for (const r of results) {
    const key = r.nickname.trim().toLowerCase()
    const row = by.get(key) ?? { nickname: r.nickname.trim(), correct: 0, answered: 0, quizzes: 0, lastAt: r.at }
    row.correct += r.correct
    row.answered += r.total
    row.quizzes += 1
    if (r.at > row.lastAt) {
      row.lastAt = r.at
      row.nickname = r.nickname.trim()
    }
    by.set(key, row)
  }
  return [...by.values()]
    .filter((r) => r.answered > 0)
    .map((r) => ({ ...r, accuracy: Math.round((r.correct / r.answered) * 1000) / 10 }))
    .sort((a, b) => b.accuracy - a.accuracy || b.answered - a.answered || (a.lastAt < b.lastAt ? 1 : -1))
    .slice(0, limit)
    .map((r, i) => ({ rank: i + 1, ...r }))
}

export function questionStatsFrom(results: QuizResult[]): QuestionStats {
  const stats: QuestionStats = {}
  for (const r of results) {
    for (const a of r.answers) {
      const s = (stats[a.id] ??= { answered: 0, correct: 0 })
      s.answered += 1
      if (a.ok) s.correct += 1
    }
  }
  return stats
}

/** Nicknames: 3-20 letters (any alphabet), numbers, spaces or hyphens. Never a real name: the UI says so. */
export const NICKNAME_RE = /^[\p{L}\p{N}][\p{L}\p{N} -]{1,18}[\p{L}\p{N}]$/u
export const isValidNickname = (s: string) => NICKNAME_RE.test(s.trim())
