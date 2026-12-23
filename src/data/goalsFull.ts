import { Brain, Castle, Cpu, Handshake, Heart, Landmark, Languages, Map as MapIcon, Palette, Scroll, type LucideIcon } from 'lucide-react'

/** Ten expanded learning goals; texts live in demo.goalsFull.<id>. */
export const goalsFull: { id: string; icon: LucideIcon }[] = [
  { id: 'h1', icon: Landmark },
  { id: 'h2', icon: Castle },
  { id: 'h3', icon: Scroll },
  { id: 'h4', icon: MapIcon },
  { id: 'h5', icon: Cpu },
  { id: 'h6', icon: Handshake },
  { id: 'h7', icon: Languages },
  { id: 'h8', icon: Palette },
  { id: 'h9', icon: Brain },
  { id: 'h10', icon: Heart },
]
