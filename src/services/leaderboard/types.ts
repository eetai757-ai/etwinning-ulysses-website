/** One finished quiz, as submitted to a leaderboard provider. Contains no personal data: the nickname is invented by the player. */
export interface QuizResult {
  nickname: string
  correct: number
  total: number
  category: string
  level: string
  /** correct / total per category, used for the optional category performance. */
  perCategory: Record<string, { c: number; t: number }>
  /** Which questions were answered right or wrong (feeds the aggregated question statistics). */
  answers: { id: string; ok: boolean }[]
  at: string
}

export interface LeaderboardRow {
  rank: number
  nickname: string
  correct: number
  answered: number
  quizzes: number
  /** 0-100, one decimal. correct / answered * 100 */
  accuracy: number
  lastAt: string
}

export type QuestionStats = Record<string, { answered: number; correct: number }>
export type ProviderId = 'local' | 'supabase'

/** Anything that can store results and return the ranking. The UI only talks to this interface. */
export interface LeaderboardProvider {
  id: ProviderId
  list: () => Promise<LeaderboardRow[]>
  submit: (result: QuizResult) => Promise<void>
  questionStats: () => Promise<QuestionStats>
}
