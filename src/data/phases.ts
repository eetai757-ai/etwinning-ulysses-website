import { Compass, Map, Landmark, Castle, Shell, Palette, Trophy, Puzzle, BookOpen, Ship } from 'lucide-react'
import type { Phase } from '../types'

/** Phase dates are configurable. The year is set in project.ts. */
export const phases: Phase[] = [
  { id: 'phase-1', number: 1, key: 'p1', date: { day: 20, month: 1 }, icon: Compass, secondaryIcon: Map, accent: 'sea' },
  { id: 'phase-2', number: 2, key: 'p2', date: { day: 20, month: 2 }, icon: Castle, secondaryIcon: Landmark, accent: 'terracotta' },
  { id: 'phase-3', number: 3, key: 'p3', date: { day: 20, month: 3 }, icon: Shell, secondaryIcon: Palette, accent: 'turquoise' },
  { id: 'phase-4', number: 4, key: 'p4', date: { day: 20, month: 4 }, icon: Trophy, secondaryIcon: Puzzle, accent: 'sand' },
  { id: 'phase-5', number: 5, key: 'p5', date: { day: 20, month: 5 }, icon: BookOpen, secondaryIcon: Ship, accent: 'navy' },
]
