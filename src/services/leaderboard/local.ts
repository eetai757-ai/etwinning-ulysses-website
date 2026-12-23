import { db, notify } from '../db'
import { aggregate, questionStatsFrom } from './aggregate'
import type { LeaderboardProvider, QuizResult } from './types'

const KEY = 'quiz-results'
const MAX_STORED = 500

/** Local demonstration provider: results live only in this browser's IndexedDB. Nobody else can see them. */
export const localProvider: LeaderboardProvider = {
  id: 'local',
  async list() {
    return aggregate((await db.get<QuizResult[]>(KEY)) ?? [])
  },
  async submit(result) {
    const all = (await db.get<QuizResult[]>(KEY)) ?? []
    await db.set(KEY, [...all, result].slice(-MAX_STORED))
    notify('leaderboard')
  },
  async questionStats() {
    return questionStatsFrom((await db.get<QuizResult[]>(KEY)) ?? [])
  },
}
