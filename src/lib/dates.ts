import type { PhaseDate } from '../types'

/** Formats a phase date in the active language, without inventing a year. */
export function formatPhaseDate(date: PhaseDate, locale: string, year: number | null = null) {
  const d = new Date(Date.UTC(year ?? 2000, date.month - 1, date.day)) // placeholder year is never displayed
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    ...(year ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(d)
}

export function formatDateTime(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
}

export function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(iso))
}
