import { BookOpen, Clapperboard, Hammer, Headphones, Landmark, Layers, Map as MapIcon, PenTool, Presentation, Shell, Brush, type LucideIcon } from 'lucide-react'
import type { SceneKey } from '../components/ui/ScenePic'

export interface DemoProject {
  id: string
  icon: LucideIcon
  group: 'digital' | 'handmade' | 'story'
  scene: SceneKey
  /** Project phase (1-5) the product belongs to. */
  phase: number
  /** true = one of the six outputs planned by the project; false = additional example. */
  planned: boolean
  art?: 'horse' | 'ship'
}

export const demoProjects: DemoProject[] = [
  { id: 's1', icon: MapIcon, group: 'digital', scene: 'map', phase: 1, planned: true, art: 'ship' },
  { id: 's2', icon: Headphones, group: 'digital', scene: 'digital', phase: 2, planned: true },
  { id: 's3', icon: Hammer, group: 'handmade', scene: 'horse', phase: 2, planned: true, art: 'horse' },
  { id: 's4', icon: Brush, group: 'story', scene: 'siren', phase: 3, planned: true },
  { id: 's5', icon: Clapperboard, group: 'digital', scene: 'presentation', phase: 4, planned: true },
  { id: 's6', icon: BookOpen, group: 'story', scene: 'book', phase: 5, planned: true },
  { id: 's7', icon: Landmark, group: 'digital', scene: 'museum', phase: 2, planned: false },
  { id: 's8', icon: PenTool, group: 'handmade', scene: 'poster', phase: 3, planned: false },
  { id: 's9', icon: Layers, group: 'digital', scene: 'timeline', phase: 5, planned: false },
  { id: 's10', icon: Shell, group: 'story', scene: 'naples', phase: 3, planned: false },
  { id: 's11', icon: Presentation, group: 'digital', scene: 'ship', phase: 1, planned: false, art: 'ship' },
]
