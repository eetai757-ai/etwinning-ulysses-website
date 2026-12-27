import { motion, useAnimation, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

const PULL_THRESHOLD = 42
const MAX_PULL = 84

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
 * - Idle: Lantern stays unlit; Santa & rope rest naturally.
 * - Pull down (mouse/touch via Pointer Events): Rope stretches, Santa descends slightly;
 *   crossing PULL_THRESHOLD immediately lights up the lantern with warm golden glow & sparkles.
 * - Release (pointerup/cancel/lostpointercapture): Lantern immediately turns off,
 *   glow fades smoothly, and rope/Santa spring back to resting position.
 * - Theme switches reset interaction state cleanly.
 */
export function LanternPullCord({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const { theme, isLight } = useTheme()
  const prefersReducedMotion = useReducedMotion()

  const pullY = useMotionValue(0)
  const ropeScaleY = useTransform(pullY, [0, MAX_PULL], [1, 1.5])
  const santaY = useTransform(pullY, [0, MAX_PULL], [0, 38])
  const swingControls = useAnimation()

  const dragging = useRef(false)
  const startY = useRef(0)
  const [pulling, setPulling] = useState(false)
  const [lanternLit, setLanternLit] = useState(false)

  // Reset interaction state cleanly whenever theme changes
  useEffect(() => {
    dragging.current = false
    setPulling(false)
    setLanternLit(false)
    pullY.set(0)
  }, [theme, pullY])

  const triggerSpringSwing = (direction = 1) => {
    if (prefersReducedMotion) return
    swingControls.start({
      rotate: [0, 5.5 * direction, -3.5 * direction, 1.8 * direction, -0.8 * direction, 0],
      transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
    })
  }

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragging.current = true
    startY.current = e.clientY
    setPulling(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return
    const delta = Math.max(0, e.clientY - startY.current)
    const resisted = delta < MAX_PULL ? delta : MAX_PULL + Math.log1p(delta - MAX_PULL) * 6
    pullY.set(Math.min(resisted, MAX_PULL + 14))
    setLanternLit(delta >= PULL_THRESHOLD)
  }

  const handlePointerEnd = (e?: PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return
    if (e && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    const wasLit = lanternLit
    dragging.current = false
    setPulling(false)
    setLanternLit(false)
    pullY.set(0)
    triggerSpringSwing(wasLit ? 1 : -1)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setLanternLit(true)
      pullY.set(PULL_THRESHOLD + 8)
      triggerSpringSwing(1)
    }
  }

  const handleKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      setLanternLit(false)
      pullY.set(0)
    }
  }

  const assetBase = `${import.meta.env.BASE_URL}assets`

  return (
    <div
      className={cn(
        'pointer-events-none select-none',
        compact
          ? 'relative flex flex-col items-center'
          : 'fixed top-0 right-2 z-[70] flex flex-col items-center md:right-4 lg:right-6',
      )}
    >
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
            'pointer-events-none absolute top-[46px] left-1/2 -z-10 size-28 -translate-x-1/2 rounded-full blur-2xl transition-all duration-300',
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
            alt={lanternLit ? t('theme.lanternLit') : t('theme.lanternOff')}
            draggable={false}
            className={cn(
              'h-auto w-full object-contain transition-all duration-300',
              lanternLit
                ? 'brightness-115 saturate-125 drop-shadow-[0_0_18px_rgba(255,202,88,0.85)]'
                : 'brightness-[0.58] contrast-105 saturate-75 drop-shadow-md',
            )}
          />
          {/* Dark unlit glass pane veil when idle */}
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute top-[62%] left-1/2 h-[22%] w-[36%] -translate-x-1/2 rounded-md transition-all duration-300',
              lanternLit
                ? 'bg-amber-300/65 shadow-[inset_0_0_10px_#fff3b0] mix-blend-screen'
                : 'bg-slate-950/65 mix-blend-multiply',
            )}
          />
        </div>

        {/* Layer 3: Stretching Vertical Rope */}
        <motion.div
          style={{ scaleY: ropeScaleY, transformOrigin: '50% 0%' }}
          className="relative -mt-1 flex flex-col items-center"
        >
          <div className="relative h-7 w-[3px] rounded-full bg-gradient-to-b from-[#9f7644] via-[#1e5b43] to-[#9f7644]">
            <span
              aria-hidden
              className={cn(
                'absolute top-1 -left-1.5 size-2 rounded-full transition-all duration-300',
                lanternLit ? 'bg-amber-300 shadow-[0_0_8px_#fcd34d]' : 'bg-red-900/60',
              )}
            />
            <span
              aria-hidden
              className={cn(
                'absolute top-4 -right-1.5 size-2 rounded-full transition-all duration-300',
                lanternLit ? 'bg-red-400 shadow-[0_0_8px_#f87171]' : 'bg-emerald-950/60',
              )}
            />
          </div>
        </motion.div>

        {/* Layer 4: Interactive Santa Claus Pull Handle */}
        <motion.div
          style={{ y: santaY }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className="-mt-1"
        >
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={() => handlePointerEnd()}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            aria-label={t('theme.pullToLight')}
            aria-pressed={lanternLit}
            title={t('theme.pullToLight')}
            className={cn(
              'group relative flex touch-none flex-col items-center rounded-2xl p-0.5 transition-transform focus-visible:outline-2 focus-visible:outline-amber-400',
              pulling ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-105',
            )}
          >
            <img
              src={isLight ? `${assetBase}/santa-lights.png` : `${assetBase}/santa-rope.png`}
              alt=""
              draggable={false}
              className={cn(
                'pointer-events-none h-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.3)] transition-all duration-300',
                compact ? 'w-10' : 'w-[2.6rem] sm:w-[3rem]',
              )}
            />
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}

/** Compact button toggle for switching between Light Christmas and Dark Christmas palettes. */
export function ThemeSyncToggle({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { isLight, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? t('theme.switchToDark') : t('theme.switchToLight')}
      aria-pressed={!isLight}
      title={isLight ? t('theme.switchToDark') : t('theme.switchToLight')}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-bold transition-all',
        isLight
          ? 'border-[#b42336]/25 bg-[#fff6eb] text-[#b42336] hover:bg-[#ffe9d6]'
          : 'border-[#f0c975]/35 bg-[#142c49] text-[#f0c975] hover:bg-[#1c3b61]',
        className,
      )}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/lantern.png`}
        alt=""
        className={cn('h-6 w-auto object-contain transition-all', !isLight && 'brightness-75')}
      />
      <span className="hidden sm:inline">{isLight ? t('theme.lightBadge') : t('theme.darkBadge')}</span>
    </button>
  )
}
