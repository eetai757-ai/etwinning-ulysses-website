import { motion, useAnimation, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'

const PULL_THRESHOLD = 46
const MAX_PULL = 86

/**
 * Interactive festive hanging red Christmas Lantern + pull-cord ("İp") toggle.
 * - Uses the supplied transparent Lantern, Santa-on-string-lights (ref1), and wooden Santa-on-rope (ref2) assets.
 * - Real pointer/touch/mouse drag downward past the threshold toggles between Light Christmas Theme (candle lit)
 *   and Dark Christmas Theme (candle extinguished with moonlight rim).
 * - Recoils with damped spring pendulum physics on release.
 */
export function LanternPullCord({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const { isLight, toggleTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()

  const pullY = useMotionValue(0)
  const ropeScaleY = useTransform(pullY, [0, MAX_PULL], [1, 1.38])
  const swingControls = useAnimation()
  const cordControls = useAnimation()

  const dragging = useRef(false)
  const startY = useRef(0)
  const triggered = useRef(false)
  const [pulling, setPulling] = useState(false)
  const [hintActive, setHintActive] = useState(false)

  const triggerSwing = (direction = 1) => {
    if (prefersReducedMotion) return
    swingControls.start({
      rotate: [0, 8 * direction, -6 * direction, 3.8 * direction, -2 * direction, 0.9 * direction, 0],
      transition: { duration: 1.9, ease: [0.22, 1, 0.36, 1] },
    })
  }

  const doToggle = () => {
    toggleTheme()
    setHintActive(true)
    window.setTimeout(() => setHintActive(false), 1200)
    triggerSwing(isLight ? 1 : -1)
  }

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragging.current = true
    triggered.current = false
    startY.current = e.clientY
    setPulling(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return
    const delta = Math.max(0, e.clientY - startY.current)
    // Elastic resistance as the cord approaches max pull
    const resisted = delta < MAX_PULL ? delta : MAX_PULL + Math.log1p(delta - MAX_PULL) * 6
    pullY.set(Math.min(resisted, MAX_PULL + 14))
    if (delta >= PULL_THRESHOLD && !triggered.current) {
      triggered.current = true
      doToggle()
    }
  }

  const handlePointerEnd = () => {
    if (!dragging.current) return
    dragging.current = false
    setPulling(false)
    const wasPulledFar = pullY.get() >= PULL_THRESHOLD * 0.85
    if (!triggered.current && !wasPulledFar) {
      // Friendly click/tap also toggles with a small animated tug
      doToggle()
      if (!prefersReducedMotion) {
        cordControls.start({
          y: [0, 18, -6, 3, 0],
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
        })
      }
    }
    pullY.set(0)
    if (!prefersReducedMotion && triggered.current) {
      triggerSwing(isLight ? -1 : 1)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      doToggle()
      if (!prefersReducedMotion) {
        cordControls.start({
          y: [0, 20, -6, 3, 0],
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
        })
      }
    }
  }

  const assetBase = `${import.meta.env.BASE_URL}assets`

  return (
    <div
      className={cn(
        'pointer-events-none select-none',
        compact ? 'relative flex flex-col items-center' : 'fixed top-0 right-3 z-[48] hidden flex-col items-center md:flex lg:right-[21rem] xl:right-[25rem]',
      )}
    >
      {/* Hanging Lantern assembly with pendulum origin at top ceiling edge */}
      <motion.div
        animate={swingControls}
        style={{ transformOrigin: '50% 0%' }}
        className="pointer-events-auto relative flex flex-col items-center"
      >
        {/* Warm golden spill when Light Christmas theme is active; cool moonlight aura when Dark */}
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute top-[54px] left-1/2 -z-10 size-24 -translate-x-1/2 rounded-full blur-2xl transition-all duration-700',
            isLight ? 'animate-flicker bg-amber-300/70 opacity-95' : 'bg-sky-300/20 opacity-60',
          )}
        />

        {/* Lantern Image */}
        <div className={cn('relative flex flex-col items-center', compact ? 'w-14' : 'w-[4.5rem]')}>
          <img
            src={`${assetBase}/lantern.png`}
            alt={isLight ? t('theme.lanternLit') : t('theme.lanternOff')}
            draggable={false}
            className={cn(
              'h-auto w-full object-contain drop-shadow-md transition-all duration-700',
              isLight ? 'brightness-105 saturate-110' : 'brightness-[0.62] contrast-110 saturate-75 drop-shadow-[0_0_12px_rgba(148,197,255,0.28)]',
            )}
          />
          {/* Subtle candle-off dim veil over the glass pane in Dark theme */}
          {!isLight && (
            <span
              aria-hidden
              className="pointer-events-none absolute top-[62%] left-1/2 h-[22%] w-[36%] -translate-x-1/2 rounded-md bg-slate-950/65 mix-blend-multiply transition-opacity duration-500"
            />
          )}
        </div>

        {/* Interactive Pull-Cord / Rope ("İp") with Santa climbing figures */}
        <motion.div
          animate={cordControls}
          style={{ y: pullY, transformOrigin: '50% 0%' }}
          className="relative -mt-1 flex flex-col items-center"
        >
          <motion.div
            style={{ scaleY: ropeScaleY, transformOrigin: '50% 0%' }}
            className="flex flex-col items-center"
          >
            {/* Glowing string-light cord accent */}
            <div className="relative h-6 w-[3px] rounded-full bg-gradient-to-b from-[#9f7644] via-[#1e5b43] to-[#9f7644]">
              <span
                aria-hidden
                className={cn(
                  'absolute top-1 -left-1.5 size-2 rounded-full transition-all duration-500',
                  isLight ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-red-900/70',
                )}
              />
              <span
                aria-hidden
                className={cn(
                  'absolute top-3 -right-1.5 size-2 rounded-full transition-all duration-500',
                  isLight ? 'bg-amber-300 shadow-[0_0_8px_#fcd34d]' : 'bg-amber-900/60',
                )}
              />
              <span
                aria-hidden
                className={cn(
                  'absolute top-5 -left-1.5 size-2 rounded-full transition-all duration-500',
                  isLight ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-emerald-950/70',
                )}
              />
            </div>
          </motion.div>

          {/* Draggable handle button featuring our Santa artwork (switches between ref1 lights-Santa in Light theme & ref2 wooden-rope-Santa in Dark theme) */}
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
            aria-label={isLight ? t('theme.switchToDark') : t('theme.switchToLight')}
            aria-pressed={!isLight}
            title={isLight ? t('theme.pullHintDark') : t('theme.pullHintLight')}
            className={cn(
              'group relative -mt-1 flex touch-none flex-col items-center rounded-2xl p-0.5 transition-transform focus-visible:outline-2 focus-visible:outline-amber-400',
              pulling ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-105',
            )}
          >
            <img
              src={isLight ? `${assetBase}/santa-lights.png` : `${assetBase}/santa-rope.png`}
              alt=""
              draggable={false}
              className={cn(
                'pointer-events-none h-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.3)] transition-all duration-500',
                compact ? 'w-11' : 'w-[3.2rem]',
              )}
            />
            <span
              className={cn(
                'mt-0.5 rounded-full px-2 py-0.5 text-[0.62rem] font-extrabold tracking-wide whitespace-nowrap shadow-sm transition-all duration-300',
                isLight
                  ? 'bg-[#b42336] text-white'
                  : 'bg-[#f0c975] text-[#0c2a44]',
                hintActive || pulling ? 'scale-105 opacity-100' : 'opacity-90 group-hover:opacity-100',
              )}
            >
              {isLight ? t('theme.lightBadge') : t('theme.darkBadge')}
            </span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}

/** Compact button toggle for Admin Panel header & mobile menu, synced to the exact same theme state. */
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
