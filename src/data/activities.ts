import { BookOpen, Film, Hammer, Languages, Layers, Lightbulb, Map as MapIcon, Palette, Puzzle, type LucideIcon } from 'lucide-react'

export interface Activity {
  id: string
  icon: LucideIcon
  /** Index (0-2) of the right answer to the activity's mini-task. */
  correct: number
}

/** Demonstration activities. Texts: demo.groupsDemo.<group>.<id>. */
export const activitiesByGroup: Record<'a' | 'b' | 'c', Activity[]> = {
  a: [
    { id: 'a1', icon: Languages, correct: 1 },
    { id: 'a2', icon: Palette, correct: 0 },
    { id: 'a3', icon: Puzzle, correct: 2 },
  ],
  b: [
    { id: 'b1', icon: MapIcon, correct: 2 },
    { id: 'b2', icon: BookOpen, correct: 0 },
    { id: 'b3', icon: Lightbulb, correct: 1 },
  ],
  c: [
    { id: 'c1', icon: Hammer, correct: 1 },
    { id: 'c2', icon: Layers, correct: 2 },
    { id: 'c3', icon: Film, correct: 0 },
  ],
}
