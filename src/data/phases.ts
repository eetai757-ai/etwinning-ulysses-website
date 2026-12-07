import type { Phase } from '@/types'

export const phases: Phase[] = [
  { id: 'p1', number: 1, icon: 'Compass', month: 1, day: 20, accent: 'bg-sea' },
  { id: 'p2', number: 2, icon: 'Landmark', month: 2, day: 20, accent: 'bg-terracotta' },
  { id: 'p3', number: 3, icon: 'Shell', month: 3, day: 20, accent: 'bg-turquoise' },
  { id: 'p4', number: 4, icon: 'Trophy', month: 4, day: 20, accent: 'bg-navy' },
  { id: 'p5', number: 5, icon: 'BookOpen', month: 5, day: 20, accent: 'bg-sea' },
]

/** Formats "20 January" in the active language, never showing a year. */
export function formatPhaseDate(p: Phase, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(new Date(2001, p.month - 1, p.day))
}
