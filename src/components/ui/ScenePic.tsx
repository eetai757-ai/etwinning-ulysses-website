import { useId, type ComponentType } from 'react'
import { Castle, Compass, Cpu, Globe2, Hammer, Landmark, Layers, Map as MapIcon, Mountain, Palette, PenTool, Presentation, BookOpen, Scroll, Shell, Ship, Users, Waves } from 'lucide-react'
import { cn } from '../../lib/cn'

export type SceneKey =
  | 'troy' | 'horse' | 'dardanelles' | 'ship' | 'sirens' | 'naples' | 'siren' | 'mediterranean'
  | 'artwork' | 'activity' | 'digital' | 'map' | 'poster' | 'book' | 'story' | 'timeline' | 'presentation' | 'museum'

interface SceneStyle { from: string; to: string; sun: string; land: string; icon: ComponentType<{ className?: string }> }

/** Local, royalty-free vector pictures in the site palette: nothing external can break. */
const styles: Record<SceneKey, SceneStyle> = {
  troy: { from: '#E9D5B3', to: '#C96F4A', sun: '#FAF8F2', land: '#A9573A', icon: Castle },
  horse: { from: '#F4EAD8', to: '#C96F4A', sun: '#E9D5B3', land: '#123B5D', icon: Hammer },
  dardanelles: { from: '#48B8B0', to: '#123B5D', sun: '#E9D5B3', land: '#0c2a44', icon: Compass },
  ship: { from: '#277DA1', to: '#0c2a44', sun: '#E9D5B3', land: '#0c2a44', icon: Ship },
  sirens: { from: '#48B8B0', to: '#277DA1', sun: '#FAF8F2', land: '#123B5D', icon: Waves },
  naples: { from: '#E9D5B3', to: '#277DA1', sun: '#FAF8F2', land: '#C96F4A', icon: Mountain },
  siren: { from: '#48B8B0', to: '#123B5D', sun: '#E9D5B3', land: '#277DA1', icon: Shell },
  mediterranean: { from: '#277DA1', to: '#48B8B0', sun: '#E9D5B3', land: '#123B5D', icon: Globe2 },
  artwork: { from: '#F4EAD8', to: '#48B8B0', sun: '#C96F4A', land: '#277DA1', icon: Palette },
  activity: { from: '#E9D5B3', to: '#277DA1', sun: '#FAF8F2', land: '#123B5D', icon: Users },
  digital: { from: '#277DA1', to: '#123B5D', sun: '#48B8B0', land: '#0c2a44', icon: Cpu },
  map: { from: '#F4EAD8', to: '#277DA1', sun: '#C96F4A', land: '#A9573A', icon: MapIcon },
  poster: { from: '#C96F4A', to: '#123B5D', sun: '#E9D5B3', land: '#0c2a44', icon: PenTool },
  book: { from: '#E9D5B3', to: '#123B5D', sun: '#FAF8F2', land: '#277DA1', icon: BookOpen },
  story: { from: '#48B8B0', to: '#C96F4A', sun: '#FAF8F2', land: '#123B5D', icon: Scroll },
  timeline: { from: '#277DA1', to: '#E9D5B3', sun: '#FAF8F2', land: '#123B5D', icon: Layers },
  presentation: { from: '#123B5D', to: '#48B8B0', sun: '#E9D5B3', land: '#0c2a44', icon: Presentation },
  museum: { from: '#E9D5B3', to: '#123B5D', sun: '#FAF8F2', land: '#C96F4A', icon: Landmark },
}

/** `seed` shifts the decorative shapes so several pictures of one scene do not look identical. */
export function ScenePic({ scene, seed = 0, className, noIcon = false }: { scene: SceneKey; seed?: number; className?: string; noIcon?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const s = styles[scene]
  const Icon = s.icon
  const sunX = 70 + ((seed * 53) % 260)
  const shift = (seed * 17) % 40
  return (
    <div className={cn('relative aspect-[3/2] w-full overflow-hidden', className)} aria-hidden>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={s.from} />
            <stop offset="1" stopColor={s.to} />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#g${uid})`} />
        <circle cx={sunX} cy="62" r="26" fill={s.sun} opacity=".85" />
        <path d={`M0 ${150 + shift / 4}q60-${40 + shift} 130-10t140 6 130-30v150H0z`} fill={s.land} opacity=".55" />
        <path d="M0 190q40-14 80 0t80 0 80 0 80 0 80 0v70H0z" fill={s.land} opacity=".7" />
        <path d="M0 220q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0v40H0z" fill="#FAF8F2" opacity=".14" />
      </svg>
      {!noIcon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-ivory/90 text-navy-ink shadow-soft sm:size-20">
            <Icon className="size-8 sm:size-10" />
          </span>
        </div>
      )}
    </div>
  )
}
