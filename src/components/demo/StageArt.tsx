import { useDemoT } from '../../hooks/useDemoT'
import { ParallaxStage } from '../visual/ParallaxStage'
import { Ship3D, TrojanHorse3D } from '../visual/Illustrations'
import { ScenePic, type SceneKey } from '../ui/ScenePic'

/** Picture for a journey stage or project: layered 3D-style artwork where we have it, otherwise a local scene. */
export function StageArt({ scene, art, seed = 1, label, className }: { scene: SceneKey; art?: 'scene' | 'horse' | 'ship'; seed?: number; label: string; className?: string }) {
  const { t } = useDemoT()
  if (art === 'horse' || art === 'ship') {
    return (
      <div className={`relative overflow-hidden ${className ?? ''}`}>
        <ScenePic scene={scene} seed={seed} noIcon className="absolute inset-0 aspect-auto h-full" />
        <ParallaxStage className="absolute inset-0 flex items-end justify-center px-4 pt-6 pb-3">
          {art === 'horse' ? (
            <TrojanHorse3D label={label || t('badge.preview')} className="h-full max-h-60 w-auto drop-shadow-[0_14px_14px_rgb(0_0_0/0.25)]" />
          ) : (
            <Ship3D label={label || t('badge.preview')} className="h-full max-h-60 w-auto drop-shadow-[0_14px_14px_rgb(0_0_0/0.25)]" />
          )}
        </ParallaxStage>
      </div>
    )
  }
  return <ScenePic scene={scene} seed={seed} className={`aspect-auto h-full ${className ?? ''}`} />
}
