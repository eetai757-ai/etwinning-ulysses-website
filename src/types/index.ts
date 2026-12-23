import type { LucideIcon } from 'lucide-react'

export type LanguageCode = 'en' | 'it' | 'tr' | 'es'

export interface Language {
  code: LanguageCode
  label: string
  nativeName: string
  greeting: string
  flag: FlagCode
}

export type FlagCode = 'gb' | 'it' | 'tr' | 'es'

/** A date without a year; the year is configured once in project.ts. */
export interface PhaseDate {
  day: number
  month: number
}

export interface Phase {
  id: string
  number: number
  /** i18n key under `phases.items` */
  key: string
  date: PhaseDate
  icon: LucideIcon
  secondaryIcon: LucideIcon
  accent: Accent
}

export type Accent = 'turquoise' | 'terracotta' | 'sea' | 'sand' | 'navy'

export interface StudentGroup {
  id: string
  letter: string
  key: string
  icon: LucideIcon
  accent: Accent
}

export interface PartnerSchool {
  id: string
  /** Official name. `null` means not yet provided. */
  name: string | null
  /** i18n key for the role label, e.g. partners.founding */
  roleKey: string
  /** Optional working name shown when the official name is pending. */
  workingName?: string
  teacher: string | null
}

export interface PartnerCountry {
  id: 'italy' | 'turkiye'
  flag: FlagCode
  location: string
  schools: PartnerSchool[]
}

export interface NavItem {
  key: string
  to: string
}

export interface StatItem {
  key: string
  value: string
  icon: LucideIcon
}

export interface ShowcaseItem {
  key: string
  icon: LucideIcon
  phase: number
  accent: Accent
}

export interface GoalItem {
  key: string
  icon: LucideIcon
}
