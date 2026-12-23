import { useReducedMotion } from 'motion/react'
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Lightweight depth effect: writes the pointer position to two CSS variables (--mx, --my in -0.5..0.5)
 * and the layers inside move by different amounts. No re-renders, no WebGL, off for touch and reduced motion.
 */
export function ParallaxStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const set = (x: number, y: number) => {
    ref.current?.style.setProperty('--mx', String(x))
    ref.current?.style.setProperty('--my', String(y))
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{ '--mx': 0, '--my': 0 } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={() => set(0, 0)}
    >
      {children}
    </div>
  )
}

/** SVG group that shifts with the pointer; bigger numbers feel closer to the viewer. */
export function Layer({ dx, dy = 0, children }: { dx: number; dy?: number; children: ReactNode }) {
  return (
    <g style={{ transform: `translate(calc(var(--mx, 0) * ${dx}px), calc(var(--my, 0) * ${dy}px))`, transition: 'transform 300ms ease-out' }}>
      {children}
    </g>
  )
}
