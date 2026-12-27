import { Globe2, Languages, Users, GraduationCap, Compass, Clapperboard, BookOpen, Map, Headphones, Hammer, Brush, Sparkles, Handshake } from 'lucide-react'
import type { GoalItem, Language, NavItem, ShowcaseItem, StatItem } from '../types'

export const project = {
  title: 'From the Dardanelles to the Gulf of Naples: Sailing with Ulysses, Troy and Partenope',
  shortTitle: 'Sailing with Ulysses',
  /**
   * Set the school year once the calendar is confirmed, e.g. 2027.
   * While `null`, phase dates are displayed without a year.
   */
  year: null as number | null,
}

export const languages: Language[] = [
  { code: 'en', label: 'EN', nativeName: 'English', greeting: 'Hello!', flag: 'gb' },
  { code: 'it', label: 'IT', nativeName: 'Italiano', greeting: 'Ciao!', flag: 'it' },
  { code: 'tr', label: 'TR', nativeName: 'Türkçe', greeting: 'Merhaba!', flag: 'tr' },
  { code: 'es', label: 'ES', nativeName: 'Español', greeting: '¡Hola!', flag: 'es' },
]

export const navItems: NavItem[] = [
  { key: 'home', to: '/' },
  { key: 'journey', to: '/journey' },
  { key: 'phases', to: '/phases' },
  { key: 'gallery', to: '/gallery' },
  { key: 'library', to: '/library' },
  { key: 'about', to: '/about' },
  { key: 'leaderboard', to: '/quiz#leaderboard' },
]

export const stats: StatItem[] = [
  { key: 'countries', value: '2', icon: Globe2 },
  { key: 'languages', value: '4', icon: Languages },
  { key: 'groups', value: '3', icon: Users },
  { key: 'students', value: '~50', icon: GraduationCap },
]

export const goals: GoalItem[] = [
  { key: 'multilingual', icon: Languages },
  { key: 'awareness', icon: Compass },
  { key: 'steam', icon: Sparkles },
  { key: 'collaboration', icon: Handshake },
]

export const showcase: ShowcaseItem[] = [
  { key: 'map', icon: Map, phase: 1, accent: 'sea' },
  { key: 'dictionary', icon: Headphones, phase: 2, accent: 'turquoise' },
  { key: 'model', icon: Hammer, phase: 2, accent: 'terracotta' },
  { key: 'comic', icon: Brush, phase: 3, accent: 'turquoise' },
  { key: 'animation', icon: Clapperboard, phase: 4, accent: 'sea' },
  { key: 'ebook', icon: BookOpen, phase: 5, accent: 'terracotta' },
]

