import { useEffect, useRef } from 'react'
import { mountSnowman } from './snowman'

export function Snowman() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    return mountSnowman(canvas)
  }, [])

  // Keep the snow family at the bottom edge of the visible screen, like the reference video.
  return (
    <canvas
      ref={ref}
      aria-hidden
      data-snowman
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[64] h-36 w-full sm:h-48"
    />
  )
}
