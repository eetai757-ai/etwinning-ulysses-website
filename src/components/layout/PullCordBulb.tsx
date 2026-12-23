import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

const CORD_REST = 36 // resting cord length in px
const MAX_PULL = 46 // furthest the cord can be pulled
const TRIGGER = 22 // pull distance that counts as a completed pull

/** Resistance: the further you pull, the stiffer the cord feels. */
const rubber = (dy: number) => MAX_PULL * (1 - Math.exp(-Math.max(dy, 0) / MAX_PULL))

/**
 * A ceiling-mounted bulb with a pull cord. Drag the handle down and release to switch theme;
 * the cord recoils like a spring and swings like a pendulum. Enter / Space (or a tap) does the same pull for
 * keyboard and assistive-technology users.
 */
export function PullCordBulb({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { theme, toggle } = useTheme()
  const reduce = useReducedMotion()
  const lit = theme === 'light'

  const pull = useMotionValue(0)
  const swing = useMotionValue(0)
  const cordHeight = useTransform(pull, (p) => CORD_REST + p)
  const bulbSwing = useTransform(swing, (a) => a * 0.4)

  const drag = useRef<{ id: number; x: number; y: number; moved: boolean; lastY: number; lastT: number; v: number } | null>(null)
  const running = useRef<{ stop: () => void }[]>([])
  const suppressClick = useRef(false)
  const [active, setActive] = useState(false)
  const [live, setLive] = useState('')

  const stopAll = () => {
    running.current.forEach((c) => c.stop())
    running.current = []
  }

  const release = (dx: number, velocity: number, completed: boolean) => {
    if (completed) {
      toggle()
      setLive(t(lit ? 'theme.announceDark' : 'theme.announceLight'))
    }
    if (reduce) {
      pull.set(0)
      swing.set(0)
      return
    }
    // springs back past its rest point, then settles
    const dir = dx < 0 ? -1 : 1
    swing.set(dir * (6 + (pull.get() / MAX_PULL) * 9))
    stopAll()
    running.current = [
      animate(pull, 0, { type: 'spring', stiffness: 360, damping: 7, mass: 0.9, velocity: -Math.min(Math.abs(velocity), 1200) }),
      animate(swing, 0, { type: 'spring', stiffness: 36, damping: 2.4 }),
    ]
  }

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.currentTarget.setPointerCapture(e.pointerId)
    stopAll()
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, lastY: e.clientY, lastT: e.timeStamp, v: 0 }
    setActive(true)
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dy = e.clientY - d.y
    if (Math.abs(dy) > 4 || Math.abs(e.clientX - d.x) > 4) d.moved = true
    const dt = Math.max(e.timeStamp - d.lastT, 1)
    d.v = ((e.clientY - d.lastY) / dt) * 1000
    d.lastY = e.clientY
    d.lastT = e.timeStamp
    pull.set(rubber(dy))
    swing.set(Math.max(-12, Math.min(12, (e.clientX - d.x) / 5)))
  }

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    setActive(false)
    if (!d.moved) return // a plain tap is handled by onClick
    suppressClick.current = true // the click that follows a drag must not pull again
    window.setTimeout(() => (suppressClick.current = false), 0)
    release(e.clientX - d.x, d.v, pull.get() >= TRIGGER)
  }

  const onPointerCancel = () => {
    drag.current = null
    setActive(false)
    release(0, 0, false)
  }

  /** Keyboard, screen readers and plain taps: a scripted full pull. */
  const scriptedPull = () => {
    stopAll()
    if (reduce) {
      release(0, 0, true)
      return
    }
    running.current = [
      animate(pull, MAX_PULL * 0.8, {
        duration: 0.16,
        ease: 'easeOut',
        onComplete: () => release(1, 600, true),
      }),
    ]
  }

  /** Taps, Enter and Space all arrive here as a click. */
  const onClick = () => {
    if (!suppressClick.current) scriptedPull()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      scriptedPull()
    }
  }

  const glass = lit ? '#fff1c2' : '#3c4c5c'
  const filament = lit ? '#ff9f1c' : '#6f6558'

  return (
    <div className={cn('relative w-12 shrink-0 self-stretch', className)}>
      {/* soft light spill, only while the bulb is lit */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute top-6 -left-9 size-40 rounded-full transition-opacity duration-700',
          lit ? 'opacity-100' : 'opacity-0',
        )}
        style={{ background: 'radial-gradient(circle, rgb(255 217 138 / 0.42) 0%, rgb(255 217 138 / 0.16) 38%, transparent 68%)' }}
      />

      {/* ceiling mount */}
      <span aria-hidden className="absolute top-0 left-1/2 h-1.5 w-11 -translate-x-1/2 rounded-b-md bg-heading/35" />

      {/* bulb: swings a little when the cord moves */}
      <motion.svg
        aria-hidden
        viewBox="0 0 28 50"
        className="absolute top-1 left-0.5 h-[3.1rem] w-7 overflow-visible drop-shadow-[0_6px_6px_rgb(0_0_0/0.18)]"
        style={{ rotate: bulbSwing, transformOrigin: '50% 0%' }}
      >
        <rect x="13.4" y="0" width="1.2" height="5" fill="currentColor" className="text-heading/55" />
        <rect x="7" y="5" width="14" height="9" rx="2" className="fill-[#7a8794]" />
        <path d="M7 8.5h14M7 11.2h14" stroke="#4d5a66" strokeWidth="1" />
        <path
          d="M8 14h12c3.2 2.4 5.2 5.6 5.2 9.8 0 5.6-4.4 9.4-6.4 12.4-.8 1.2-1 2.8-1 4H10.2c0-1.2-.2-2.8-1-4C7.2 33.2 2.8 29.4 2.8 23.8 2.8 19.6 4.8 16.4 8 14z"
          style={{ fill: glass, transition: 'fill 0.6s ease' }}
          stroke="currentColor"
          strokeOpacity="0.25"
          className="text-heading"
        />
        <path d="M11 38.5V27.5l3 3 3-3v11" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: filament, transition: 'stroke 0.6s ease' }} />
        <ellipse cx="9" cy="21" rx="2.2" ry="4" fill="#fff" opacity={lit ? 0.55 : 0.12} transform="rotate(18 9 21)" />
      </motion.svg>

      {/* pull cord */}
      <motion.div className="absolute top-0 left-[2.15rem] w-0" style={{ rotate: swing, transformOrigin: '50% 0%' }}>
        <motion.span aria-hidden className="block w-px bg-heading/55" style={{ height: cordHeight }} />
        <button
          type="button"
          role="switch"
          aria-checked={lit}
          aria-label={t('theme.cordLabel')}
          title={t(lit ? 'theme.hintToDark' : 'theme.hintToLight')}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onClick={onClick}
          onKeyDown={onKeyDown}
          className={cn(
            'absolute top-full left-1/2 flex h-9 w-7 -translate-x-1/2 touch-none cursor-grab flex-col items-center rounded-full select-none active:cursor-grabbing',
            active && 'cursor-grabbing',
          )}
        >
          <span aria-hidden className="block h-1.5 w-px bg-heading/55" />
          <span aria-hidden className="mt-px flex size-5 items-center justify-center rounded-full bg-terracotta text-white shadow-md ring-2 ring-surface">
            {lit ? <Moon className="size-3" /> : <Sun className="size-3" />}
          </span>
          <span aria-hidden className="mt-0.5 h-1.5 w-1 rounded-b-full bg-terracotta/70" />
        </button>
      </motion.div>

      <span className="sr-only" role="status" aria-live="polite">{live}</span>
    </div>
  )
}

/** Plain button alternative (mobile menu, footer) for anyone who prefers not to use the cord. */
export function ThemeButton({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const { t } = useTranslation()
  const { theme, toggle } = useTheme()
  const Icon = theme === 'light' ? Moon : Sun
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors',
        tone === 'dark' ? 'border-heading/15 text-heading hover:bg-heading/5' : 'border-ivory/25 text-ivory hover:bg-ivory/10',
        className,
      )}
    >
      <Icon className="size-4" aria-hidden />
      {t(theme === 'light' ? 'theme.switchToDark' : 'theme.switchToLight')}
    </button>
  )
}
