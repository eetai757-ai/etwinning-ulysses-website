import { Sparkles, Compass, Cog } from 'lucide-react'
import type { StudentGroup } from '../types'

export const studentGroups: StudentGroup[] = [
  { id: 'group-a', letter: 'A', key: 'a', icon: Sparkles, accent: 'turquoise' },
  { id: 'group-b', letter: 'B', key: 'b', icon: Compass, accent: 'sea' },
  { id: 'group-c', letter: 'C', key: 'c', icon: Cog, accent: 'terracotta' },
]
