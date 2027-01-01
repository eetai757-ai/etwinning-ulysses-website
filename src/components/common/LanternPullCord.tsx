import { animate, motion, useAnimation, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

const PULL_THRESHOLD = 42
const MAX_PULL = 84
const ROPE_REST = 42
const ROPE_STRETCH = 38

const SPARKLES = [
  { id: 1, x: -24, y: 12, delay: 0 },
  { id: 2, x: 26, y: 18, delay: 0.15 },
  { id: 3, x: -16, y: -14, delay: 0.25 },
  { id: 4, x: 18, y: -10, delay: 0.1 },
  { id: 5, x: 0, y: 28, delay: 0.2 },
]

/**
 * Interactive Christmas Pull-String Lantern Mechanism built from separate visual layers:
 * 1. Ambient golden glow & sparkle particles layer (reactive to pull state)
 * 2. Hanging red Christmas lantern layer (idle unlit -> illuminated golden-yellow while pulled)
 * 3. Stretching hanging rope layer (driven by real pointer drag)
 * 4. Santa Claus character layer holding the rope (follows pull with subtle downward motion)
 *
 * Behavior:
 * - Pull down (mouse/touch/keyboard): rope stretches and Santa descends; crossing
 *   PULL_THRESHOLD lights the lantern and toggles the site theme once per gesture.
 * - Release: lantern turns off and rope/Santa spring back. The theme stays.
 */
export function LanternPullCord({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const { isLight, toggleTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()

  const pullY = useMotionValue(0)
  const ropeHeight = useTransform(pullY, [0, MAX_PULL], [ROPE_REST, ROPE_REST + ROPE_STRETCH])
  const swingControls = useAnimation()

  const pointerId = useRef<number | null>(null)
  const keyHeld = useRef(false)
  const toggled = useRef(false) // one theme change per gesture
  const startY = useRef(0)
  const [pulling, setPulling] = useState(false)
  const [lanternLit, setLanternLit] = useState(false)
  const [showPullHint, setShowPullHint] = useState(false)

  // Santa art differs per theme; load both so the swap mid-drag doesn't flicker.
  useEffect(() => {
    for (const name of ['santa-lights.png', 'santa-rope.png']) {
      new Image().src = `${import.meta.env.BASE_URL}assets/${name}`
    }
  }, [])

  // Show the small pull hint once per browser, without affecting the theme preference.
  useEffect(() => {
    try {
      if (localStorage.getItem('etwinning-pull-hint-seen') === '1') return
    } catch {
      // If storage is unavailable, still show the hint for this visit.
    }
    const timer = window.setTimeout(() => setShowPullHint(true), 1100)
    return () => window.clearTimeout(timer)
  }, [])

  const dismissPullHint = () => {
    setShowPullHint(false)
    try {
      localStorage.setItem('etwinning-pull-hint-seen', '1')
    } catch {
      // The hint will simply be eligible to appear on a later visit.
    }
  }

  const triggerSpringSwing = (direction = 1) => {
    if (prefersReducedMotion) return
    swingControls.start({
      rotate: [0, 5.5 * direction, -3.5 * direction, 1.8 * direction, -0.8 * direction, 0],
      transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
    })
  }

  const toggleOnce = () => {
    setLanternLit(true)
    if (toggled.current) return
    toggled.current = true
    dismissPullHint()
    toggleTheme()
  }

  const release = () => {
    const didToggle = toggled.current
    toggled.current = false
    setPulling(false)
    setLanternLit(false)
    if (prefersReducedMotion) pullY.set(0)
    else animate(pullY, 0, { type: 'spring', stiffness: 320, damping: 20 })
    triggerSpringSwing(didToggle ? 1 : -1)
  }

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || pointerId.current !== null || keyHeld.current) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointerId.current = e.pointerId
    startY.current = e.clientY
    pullY.stop()
    setPulling(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (pointerId.current !== e.pointerId) return
    const delta = Math.max(0, e.clientY - startY.current)
    const resisted = delta < MAX_PULL ? delta : MAX_PULL + Math.log1p(delta - MAX_PULL) * 6
    pullY.set(Math.min(resisted, MAX_PULL + 14))
    if (delta >= PULL_THRESHOLD) toggleOnce()
    else setLanternLit(false)
  }

  // Also runs on lostpointercapture; the id check makes the second call a no-op.
  const handlePointerEnd = (e: PointerEvent<HTMLButtonElement>) => {
    if (pointerId.current !== e.pointerId) return
    pointerId.current = null
    release()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    if (e.repeat || keyHeld.current || pointerId.current !== null) return
    keyHeld.current = true
    pullY.stop()
    pullY.set(PULL_THRESHOLD + 8)
    toggleOnce()
  }

  const handleKeyEnd = () => {
    if (!keyHeld.current) return
    keyHeld.current = false
    release()
  }

  const handleKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    handleKeyEnd()
  }

  // Screen readers activate with a synthetic click (detail 0) and no pointer or key events.
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 && !keyHeld.current && pointerId.current === null) {
      dismissPullHint()
      toggleTheme()
    }
  }

  const ropeLabel = isLight ? t('theme.switchToDark') : t('theme.switchToLight')

  const assetBase = `${import.meta.env.BASE_URL}assets`

  return (
    <div
      className={cn(
        'pointer-events-none select-none',
        compact
          ? 'relative flex flex-col items-center'
          : 'fixed top-[80px] right-2 z-[70] flex flex-col items-center md:top-[80px] md:right-4 lg:top-[80px] lg:right-6',
      )}
    >
      {showPullHint && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto absolute top-[112px] right-[38px] z-[80] w-[min(232px,calc(100vw-88px))]"
        >
          <div className="relative rounded-2xl border border-amber-200/70 bg-[#071a34]/95 px-3.5 py-3 pr-8 text-center shadow-[0_8px_28px_rgba(0,0,0,0.35),0_0_18px_rgba(245,190,82,0.16)] backdrop-blur-md">
            <span aria-hidden className="absolute -top-1.5 right-5 size-3 rotate-45 border-t border-l border-amber-200/70 bg-[#071a34]" />
            <p className="text-[12px] font-semibold leading-snug tracking-wide text-white sm:text-[13px]">
              {t(isLight ? 'theme.pullHintDark' : 'theme.pullHintLight')}
            </p>
            <span aria-hidden className="mt-1 block text-[11px] font-bold text-amber-300">↓</span>
            <button
              type="button"
              onClick={dismissPullHint}
              aria-label={t('admin.common.close')}
              className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              <span aria-hidden>×</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Layer 0: Whole hanging assembly with pendulum origin at top edge */}
      <motion.div
        animate={swingControls}
        style={{ transformOrigin: '50% 0%' }}
        className="pointer-events-auto relative flex flex-col items-center"
      >
        {/* Layer 1: Warm Golden Glow & Sparkle Particles (active ONLY while pulled past threshold) */}
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute top-[46px] left-1/2 -z-10 size-28 -translate-x-1/2 rounded-full blur-2xl transition-all duration-300 motion-reduce:transition-none',
            lanternLit
              ? 'scale-125 bg-amber-300/90 opacity-100'
              : 'scale-75 bg-amber-200/0 opacity-0',
          )}
        />
        {lanternLit && !prefersReducedMotion && (
          <span aria-hidden className="pointer-events-none absolute top-[50px] left-1/2 -z-10">
            {SPARKLES.map((s) => (
              <motion.span
                key={s.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.4], x: s.x, y: s.y }}
                transition={{ duration: 0.9, delay: s.delay, repeat: Infinity }}
                className="absolute size-2 rounded-full bg-amber-200 shadow-[0_0_8px_#ffd56b]"
              />
            ))}
          </span>
        )}

        {/* Layer 2: Hanging Red Christmas Lantern */}
        <div className={cn('relative flex flex-col items-center', compact ? 'w-12' : 'w-[3.4rem] sm:w-[4.1rem]')}>
          <img
            src={`${assetBase}/lantern.png`}
            alt=""
            draggable={false}
            className={cn(
              'h-auto w-full object-contain transition-all duration-300 motion-reduce:transition-none',
              lanternLit
                ? 'brightness-115 saturate-125 drop-shadow-[0_0_18px_rgba(255,202,88,0.85)]'
                : 'brightness-[0.58] contrast-105 saturate-75 drop-shadow-md',
            )}
          />
          {/* Dark unlit glass pane veil when idle */}
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute top-[62%] left-1/2 h-[22%] w-[36%] -translate-x-1/2 rounded-md transition-all duration-300 motion-reduce:transition-none',
              lanternLit
                ? 'bg-amber-300/65 shadow-[inset_0_0_10px_#fff3b0] mix-blend-screen'
                : 'bg-slate-950/65 mix-blend-multiply',
            )}
          />
        </div>

        {/* Layer 3: Stretching Vertical Rope */}
        <div className="relative -top-[25px] mt-6 flex flex-col items-center">
          <motion.div
            style={{ height: ropeHeight }}
            className="relative w-[3px] rounded-full bg-gradient-to-b from-[#9f7644] via-[#1e5b43] to-[#9f7644]"
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-1 -left-1.5 size-2 rounded-full transition-all duration-300 motion-reduce:transition-none',
                lanternLit ? 'bg-amber-300 shadow-[0_0_8px_#fcd34d]' : 'bg-red-900/60',
              )}
            />
            <span
              aria-hidden
              className={cn(
                'absolute top-4 -right-1.5 size-2 rounded-full transition-all duration-300 motion-reduce:transition-none',
                lanternLit ? 'bg-red-400 shadow-[0_0_8px_#f87171]' : 'bg-emerald-950/60',
              )}
            />
          </motion.div>
        </div>

        {/* Layer 4: Interactive Santa Claus Pull Handle */}
        <div className="-mt-1 relative -top-[30px]">
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={handlePointerEnd}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onBlur={handleKeyEnd}
            onClick={handleClick}
            aria-label={ropeLabel}
            title={ropeLabel}
            className={cn(
              'group relative flex touch-none flex-col items-center rounded-2xl p-0.5 transition-transform motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-amber-400',
              pulling ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-105',
            )}
          >
            <img
              src={isLight ? `${assetBase}/santa-lights.png` : `${assetBase}/santa-rope.png`}
              alt=""
              draggable={false}
              className={cn(
                'pointer-events-none h-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.3)] transition-all duration-300 motion-reduce:transition-none',
                compact ? 'w-10' : 'w-[2.6rem] sm:w-[3rem]',
              )}
            />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
