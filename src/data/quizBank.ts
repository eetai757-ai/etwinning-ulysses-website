import type { SceneKey } from '../components/ui/ScenePic'

export type QuizCategory = 'history' | 'mythology' | 'geography' | 'culture' | 'project' | 'discoveries'
export type QuizLevel = 'beginner' | 'intermediate' | 'advanced'
export type QuizType = 'mc' | 'tf' | 'image'

export interface QuizQuestion {
  id: string
  cat: QuizCategory
  level: QuizLevel
  type: QuizType
  /** mc / image: index (0-2) of the right option. tf: 0 = true, 1 = false. */
  correct: number
  /** Picture shown with image questions. */
  scene?: SceneKey
}

export const quizCategories: QuizCategory[] = ['history', 'mythology', 'geography', 'culture', 'project', 'discoveries']
export const quizLevels: QuizLevel[] = ['beginner', 'intermediate', 'advanced']

/**
 * Question bank. All texts (question, options, explanation) are in the translation files
 * under demo.quizUi.bank.<id>; only structure and the right answer live here.
 */
export const quizBank: QuizQuestion[] = [
  // geography
  { id: 'q1', cat: 'geography', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q5', cat: 'geography', level: 'beginner', type: 'mc', correct: 2 },
  { id: 'q14', cat: 'geography', level: 'beginner', type: 'image', correct: 0, scene: 'naples' },
  { id: 'q15', cat: 'geography', level: 'intermediate', type: 'mc', correct: 0 },
  { id: 'q16', cat: 'geography', level: 'intermediate', type: 'mc', correct: 0 },
  { id: 'q17', cat: 'geography', level: 'advanced', type: 'tf', correct: 1 },
  // history
  { id: 'q7', cat: 'history', level: 'beginner', type: 'tf', correct: 0 },
  { id: 'q6', cat: 'history', level: 'intermediate', type: 'mc', correct: 1 },
  { id: 'q8', cat: 'history', level: 'intermediate', type: 'mc', correct: 1 },
  { id: 'q10', cat: 'history', level: 'intermediate', type: 'tf', correct: 0 },
  { id: 'q9', cat: 'history', level: 'advanced', type: 'mc', correct: 0 },
  // mythology
  { id: 'q2', cat: 'mythology', level: 'beginner', type: 'mc', correct: 1 },
  { id: 'q3', cat: 'mythology', level: 'beginner', type: 'mc', correct: 2 },
  { id: 'q11', cat: 'mythology', level: 'beginner', type: 'tf', correct: 0 },
  { id: 'q12', cat: 'mythology', level: 'intermediate', type: 'mc', correct: 0 },
  { id: 'q13', cat: 'mythology', level: 'advanced', type: 'mc', correct: 1 },
  // culture
  { id: 'q4', cat: 'culture', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q18', cat: 'culture', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q20', cat: 'culture', level: 'beginner', type: 'tf', correct: 0 },
  { id: 'q19', cat: 'culture', level: 'intermediate', type: 'image', correct: 0, scene: 'troy' },
  { id: 'q21', cat: 'culture', level: 'intermediate', type: 'mc', correct: 0 },
  // project knowledge
  { id: 'q22', cat: 'project', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q23', cat: 'project', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q25', cat: 'project', level: 'beginner', type: 'tf', correct: 0 },
  { id: 'q24', cat: 'project', level: 'intermediate', type: 'mc', correct: 0 },
  { id: 'q26', cat: 'project', level: 'intermediate', type: 'mc', correct: 0 },
  // educational discoveries
  { id: 'q27', cat: 'discoveries', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q28', cat: 'discoveries', level: 'beginner', type: 'mc', correct: 0 },
  { id: 'q29', cat: 'discoveries', level: 'intermediate', type: 'mc', correct: 0 },
  { id: 'q30', cat: 'discoveries', level: 'intermediate', type: 'tf', correct: 0 },
  { id: 'q31', cat: 'discoveries', level: 'advanced', type: 'mc', correct: 0 },
]
