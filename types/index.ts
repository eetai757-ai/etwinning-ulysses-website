import type { icons } from '@/lib/icons'

export type IconName = keyof typeof icons
export type LangCode = 'en' | 'it' | 'tr' | 'es'

export interface Language {
  code: LangCode
  label: string
  native: string
  hello: string
}

export interface Phase {
  id: 'p1' | 'p2' | 'p3' | 'p4' | 'p5'
  number: number
  icon: IconName
  /** Month (1-12) and day. The year is intentionally not stored. */
  month: number
  day: number
  accent: string
}

export interface StudentGroup {
  id: 'a' | 'b' | 'c'
  icon: IconName
  accent: string
}

export interface School {
  id: string
  /** null = not supplied yet; the UI shows a "To be added" placeholder */
  name: string | null
  roleKey: 'founding' | 'partner1' | 'partner2'
  officialName?: string | null
  teacher: string | null
}

export interface PartnerCountry {
  id: 'it' | 'tr'
  titleKey: 'italy' | 'turkiye'
  schools: School[]
}

export interface ShowcaseItem {
  id: 's1' | 's2' | 's3' | 's4' | 's5' | 's6'
  icon: IconName
}
