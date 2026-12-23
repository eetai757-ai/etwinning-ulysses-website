import { Castle, Compass, Mountain, Ship, Waves, type LucideIcon } from 'lucide-react'
import type { SceneKey } from '../components/ui/ScenePic'

export interface JourneyStage {
  id: 's1' | 's2' | 's3' | 's4' | 's5'
  icon: LucideIcon
  scene: SceneKey
  /** Which illustration to show next to the text. */
  art: 'scene' | 'horse' | 'ship'
  /** Position on the schematic map (viewBox 600 x 320). Not geographic coordinates. */
  x: number
  y: number
}

export const journeyStages: JourneyStage[] = [
  { id: 's1', icon: Compass, scene: 'dardanelles', art: 'scene', x: 520, y: 64 },
  { id: 's2', icon: Castle, scene: 'troy', art: 'horse', x: 452, y: 112 },
  { id: 's3', icon: Ship, scene: 'mediterranean', art: 'ship', x: 330, y: 190 },
  { id: 's4', icon: Waves, scene: 'sirens', art: 'ship', x: 214, y: 236 },
  { id: 's5', icon: Mountain, scene: 'naples', art: 'scene', x: 152, y: 150 },
]
