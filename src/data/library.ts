import { BookOpen, Castle, ClipboardList, Compass, Globe2, GraduationCap, Landmark, Languages, Map as MapIcon, Scroll, Shell, Ship, type LucideIcon } from 'lucide-react'
import type { SceneKey } from '../components/ui/ScenePic'

export type LibCategory = 'history' | 'mythology' | 'geography' | 'classroom'
export type LibType = 'guide' | 'worksheet' | 'activity' | 'glossary' | 'story'
export type LibLevel = 'beginner' | 'intermediate' | 'advanced'
export type BlockTag = 'history' | 'myth' | 'practical'
export type LibLang = 'EN' | 'IT' | 'TR' | 'ES'

export interface Resource {
  id: string
  cat: LibCategory
  type: LibType
  level: LibLevel
  minutes: number
  icon: LucideIcon
  scene: SceneKey
  /** Label of the two text blocks, so history and legend are never mixed up. */
  blocks: [BlockTag, BlockTag]
  /** Languages the sample text is available in: the interface text is translated into all four. */
  langs: LibLang[]
  related: string[]
}

export const libCategories: LibCategory[] = ['history', 'mythology', 'geography', 'classroom']
export const libLevels: LibLevel[] = ['beginner', 'intermediate', 'advanced']
const ALL: LibLang[] = ['EN', 'IT', 'TR', 'ES']

/** Texts live in demo.library.<id>. Replace or extend them with the teachers' real material. */
export const resources: Resource[] = [
  { id: 'r1', cat: 'mythology', type: 'guide', level: 'beginner', minutes: 4, icon: Ship, scene: 'ship', blocks: ['myth', 'history'], langs: ALL, related: ['r2', 'r5'] },
  { id: 'r2', cat: 'history', type: 'guide', level: 'intermediate', minutes: 5, icon: Castle, scene: 'troy', blocks: ['history', 'myth'], langs: ALL, related: ['r3', 'r1'] },
  { id: 'r3', cat: 'history', type: 'guide', level: 'intermediate', minutes: 4, icon: Landmark, scene: 'museum', blocks: ['history', 'history'], langs: ALL, related: ['r2', 'r4'] },
  { id: 'r4', cat: 'geography', type: 'guide', level: 'beginner', minutes: 4, icon: Compass, scene: 'dardanelles', blocks: ['history', 'myth'], langs: ALL, related: ['r3', 'r6'] },
  { id: 'r5', cat: 'mythology', type: 'glossary', level: 'beginner', minutes: 4, icon: Scroll, scene: 'story', blocks: ['myth', 'myth'], langs: ALL, related: ['r1', 'r8'] },
  { id: 'r6', cat: 'geography', type: 'guide', level: 'beginner', minutes: 4, icon: Globe2, scene: 'mediterranean', blocks: ['history', 'history'], langs: ALL, related: ['r4', 'r9'] },
  { id: 'r7', cat: 'history', type: 'guide', level: 'intermediate', minutes: 5, icon: Landmark, scene: 'naples', blocks: ['history', 'history'], langs: ALL, related: ['r8', 'r6'] },
  { id: 'r8', cat: 'mythology', type: 'story', level: 'beginner', minutes: 3, icon: Shell, scene: 'siren', blocks: ['myth', 'history'], langs: ALL, related: ['r7', 'r5'] },
  { id: 'r9', cat: 'geography', type: 'activity', level: 'intermediate', minutes: 4, icon: MapIcon, scene: 'map', blocks: ['history', 'practical'], langs: ALL, related: ['r6', 'r4'] },
  { id: 'r10', cat: 'classroom', type: 'worksheet', level: 'beginner', minutes: 3, icon: ClipboardList, scene: 'activity', blocks: ['practical', 'practical'], langs: ALL, related: ['r11', 'r12'] },
  { id: 'r11', cat: 'classroom', type: 'glossary', level: 'beginner', minutes: 3, icon: Languages, scene: 'book', blocks: ['practical', 'practical'], langs: ALL, related: ['r10', 'r5'] },
  { id: 'r12', cat: 'classroom', type: 'guide', level: 'intermediate', minutes: 4, icon: GraduationCap, scene: 'presentation', blocks: ['practical', 'practical'], langs: ALL, related: ['r10', 'r11'] },
]

export const resourceIcon = (r: Resource): LucideIcon => r.icon ?? BookOpen

/** Real translations of everyday words, used by the vocabulary resource (r11). */
export const miniGlossary: Record<'en' | 'it' | 'tr' | 'es', string>[] = [
  { en: 'sea', it: 'mare', tr: 'deniz', es: 'mar' },
  { en: 'ship', it: 'nave', tr: 'gemi', es: 'barco' },
  { en: 'horse', it: 'cavallo', tr: 'at', es: 'caballo' },
  { en: 'island', it: 'isola', tr: 'ada', es: 'isla' },
  { en: 'friend', it: 'amico', tr: 'arkadaş', es: 'amigo' },
  { en: 'journey', it: 'viaggio', tr: 'yolculuk', es: 'viaje' },
]
