import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { createAccumulation } from './snowAccumulation'
import { catchFlake } from './snowman'

const started = Date.now()

type Snowflake = {
  x: number
  y: number
  size: number
  speed: number
  phase: number
  alpha: number
  rotation: number
  spin: number
  branchScale: number
}

/** Draw a small six-fold ice crystal with delicate, backward-facing side branches. */
function drawSnowflake(ctx: CanvasRenderingContext2D, flake: Snowflake) {
  const armLength = flake.size * 0.58
  const branchScale = flake.branchScale

  ctx.save()
  ctx.translate(flake.x, flake.y)
  ctx.rotate(flake.rotation)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.lineWidth = Math.max(0.65, flake.size * 0.085)
  ctx.beginPath()

  // Natural snow crystals share a six-fold structure, while their small branches vary.
  for (let arm = 0; arm < 6; arm++) {
    const angle = (Math.PI * 2 * arm) / 6
    const ux = Math.cos(angle)
    const uy = Math.sin(angle)
    const px = -uy
    const py = ux

    ctx.moveTo(0, 0)
    ctx.lineTo(ux * armLength, uy * armLength)

    for (const position of [0.48, 0.74]) {
      const distance = armLength * position
      const branchLength = armLength * (position === 0.48 ? 0.3 : 0.21) * branchScale
      const bx = ux * distance
      const by = uy * distance
      const back = branchLength * 0.68
      const side = branchLength * 0.72

      ctx.moveTo(bx, by)
      ctx.lineTo(bx - ux * back + px * side, by - uy * back + py * side)
      ctx.moveTo(bx, by)
      ctx.lineTo(bx - ux * back - px * side, by - uy * back - py * side)
    }
  }

  ctx.stroke()
  ctx.restore()
}

/** Fade the snowfall gently at the extreme edges without leaving empty side bands. */
function edgeDensity(x: number, width: number) {
  const distance = Math.min(x, width - x)
  const fadeRange = Math.max(1, width * 0.18)
  const t = Math.max(0, Math.min(1, distance / fadeRange))
  const smooth = t * t * (3 - 2 * t)
  return 0.58 + smooth * 0.42
}

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { isDark } = useTheme()
  const darkRef = useRef(isDark)
  const repaint = useRef<() => void>(() => {})

  useEffect(() => {
    darkRef.current = isDark
    repaint.current()
  }, [isDark])

  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const elapsed = Math.min(1, (Date.now() - started) / 150000)
      // Snow settles gradually, with a gentle ease-in rather than appearing all at once.
      const settled = 1 - Math.pow(1 - elapsed, 1.65)
      const depth = reduced.matches ? 0.52 : 0.18 + settled * 0.82
      root.style.setProperty('--snow-depth', depth.toFixed(3))
    }

    update()
    const timer = window.setInterval(update, 3000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    const flakes: Snowflake[] = []
    const snow = createAccumulation()
    let syncRaf = 0
    let lastSync = 0
    let lastPaint = 0
    let hotUntil = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      flakes.length = 0

      // Preserve the existing count, sizes and speed; spread flakes across the full width.
      const count = w < 640 ? 45 : Math.min(150, Math.round(w / 10))
      for (let i = 0; i < count; i++) {
        flakes.push({
          // Stratified starting positions prevent random gaps, especially near the sides.
          x: ((i + Math.random()) / count) * w,
          y: Math.random() * h,
          size: 3 + Math.random() * 7,
          speed: 20 + Math.random() * 35,
          phase: Math.random() * 6.28,
          alpha: 0.35 + Math.random() * 0.5,
          rotation: Math.random() * 6.28,
          spin: (Math.random() - 0.5) * 0.22,
          branchScale: 0.82 + Math.random() * 0.36,
        })
      }
    }

    const sync = () => {
      cancelAnimationFrame(syncRaf)
      syncRaf = requestAnimationFrame(() => {
        snow.sync()
        if (reduced.matches) snow.prefill()
        snow.paint(darkRef.current)
      })
    }
    repaint.current = () => snow.paint(darkRef.current, true)

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (now < hotUntil || now - lastSync > 400) {
        lastSync = now
        snow.sync()
      }
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = darkRef.current ? '#ffffff' : '#8fc4ea'
      for (const flake of flakes) {
        const fromY = flake.y
        flake.y += flake.speed * dt
        flake.x += (Math.sin(now / 7000) * 18 + Math.sin(now / 1400 + flake.phase) * 14) * dt
        flake.rotation += flake.spin * dt
        flake.x = (flake.x + w) % w
        if (flake.y > h + flake.size || snow.collide(flake.x, fromY, flake.y, flake.size) || catchFlake(flake.x, fromY, flake.y)) {
          flake.y = -flake.size
          flake.x = Math.random() * w
        }
        ctx.globalAlpha = flake.alpha * edgeDensity(flake.x, w)
        drawSnowflake(ctx, flake)
      }
      ctx.globalAlpha = 1
      snow.drizzle(dt)
      if (now - lastPaint > 150) {
        lastPaint = now
        snow.paint(darkRef.current)
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, w, h)
      if (document.hidden) return
      if (reduced.matches) sync()
      else {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    }
    const onResize = () => {
      resize()
      sync()
    }
    const heat = (event: Event) => {
      const target = event.target as Element | null
      if (!target?.closest?.('[data-snow-surface], button')) return
      hotUntil = performance.now() + 600
      if (reduced.matches) sync()
    }

    resize()
    start()
    sync()
    const sizes = new ResizeObserver(sync)
    sizes.observe(document.body)
    const dom = new MutationObserver((records) => {
      if (records.some((record) => !(record.target as Element).closest?.('[aria-hidden="true"]'))) sync()
    })
    dom.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true })
    const hotEvents = ['pointerover', 'pointerout', 'click', 'transitionend'] as const
    hotEvents.forEach((event) => document.addEventListener(event, heat, { passive: true }))
    window.addEventListener('resize', onResize)
    reduced.addEventListener('change', start)
    document.addEventListener('visibilitychange', start)

    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(syncRaf)
      sizes.disconnect()
      dom.disconnect()
      hotEvents.forEach((event) => document.removeEventListener(event, heat))
      window.removeEventListener('resize', onResize)
      reduced.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', start)
      snow.destroy()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[65] h-full w-full" />
}
