import type { IconName } from '@/types'

export const project = {
  /** Project dates are supplied without a year. Set a year here later if desired. */
  year: null as number | null,
  stats: [
    { id: 'countries', value: '2', icon: 'Globe' },
    { id: 'languages', value: '4', icon: 'Languages' },
    { id: 'groups', value: '3', icon: 'Users' },
    { id: 'students', value: '≈50', icon: 'GraduationCap' },
  ] satisfies { id: string; value: string; icon: IconName }[],
  goals: [
    { id: 'g1', icon: 'Languages' },
    { id: 'g2', icon: 'Map' },
    { id: 'g3', icon: 'Lightbulb' },
    { id: 'g4', icon: 'Handshake' },
  ] satisfies { id: string; icon: IconName }[],
}
