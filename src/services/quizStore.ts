/** Small per-device memory for the quiz: previous attempts, questions already seen, nickname. Stored in localStorage. */
const HISTORY = 'etwinning-quiz-history'
const SEEN = 'etwinning-quiz-seen'
const NICK = 'etwinning-quiz-nickname'

export interface Attempt {
  at: string
  correct: number
  total: number
  accuracy: number
  category: string
  level: string
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: the quiz still works, it just forgets */
  }
}

export const getHistory = () => read<Attempt[]>(HISTORY, [])
export const addAttempt = (a: Attempt) => write(HISTORY, [...getHistory(), a].slice(-20))
export const bestAccuracy = (h: Attempt[]) => (h.length ? Math.max(...h.map((a) => a.accuracy)) : null)

/** Ids of questions that were already asked, so a question is not repeated until its pool is used up. */
export const getSeen = () => read<string[]>(SEEN, [])
export const setSeen = (ids: string[]) => write(SEEN, ids)

export const getNickname = () => read<string>(NICK, '')
export const setNickname = (n: string) => write(NICK, n)
