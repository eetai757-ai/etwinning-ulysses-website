import type { QuizQuestion } from '../data/quizBank'
import { getSeen, setSeen } from '../services/quizStore'
import { shuffle } from './random'

/** A question prepared for one attempt: `order[i]` is the original option shown at position i. */
export interface RunQuestion {
  q: QuizQuestion
  order: number[]
  correctIndex: number
}

/** Shuffles the options of one question and keeps track of where the right answer ends up. True/false keeps its fixed order. */
export function prepare(q: QuizQuestion): RunQuestion {
  if (q.type === 'tf') return { q, order: [0, 1], correctIndex: q.correct }
  const order = shuffle([0, 1, 2])
  return { q, order, correctIndex: order.indexOf(q.correct) }
}

/**
 * Picks `n` questions from `pool` without repeating one until the whole pool has been asked.
 * When the pool is used up, a new cycle starts and the round is topped up with earlier questions.
 */
export function pickRound(pool: QuizQuestion[], n: number): QuizQuestion[] {
  const seen = new Set(getSeen())
  const unseen = pool.filter((q) => !seen.has(q.id))
  let chosen = shuffle(unseen).slice(0, n)
  if (chosen.length < n) {
    const rest = shuffle(pool.filter((q) => !chosen.includes(q))).slice(0, n - chosen.length)
    chosen = [...chosen, ...rest]
    const poolIds = new Set(pool.map((q) => q.id))
    setSeen([...getSeen().filter((id) => !poolIds.has(id)), ...rest.map((q) => q.id)])
  } else {
    setSeen([...seen, ...chosen.map((q) => q.id)])
  }
  return shuffle(chosen)
}
