type SnowmanBuild = {
  center: number
  mass: number
  shown: number
  targetY: number
  captureRadius: number
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const progress = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start))
  return t * t * (3 - 2 * t)
}

let builds: SnowmanBuild[] = []
let bounds: DOMRect | null = null
let scheduleGrowth: (() => void) | null = null

/** A falling flake contributes snow only when it reaches one of the growing snowmen. */
export function catchFlake(x: number, fromY: number, toY: number, size = 0) {
  if (!bounds || !scheduleGrowth) return false

  for (const build of builds) {
    const edge = bounds.top + build.targetY
    const centerX = bounds.left + build.center
    const radius = build.captureRadius + size * 0.45

    if (fromY < edge && toY >= edge && Math.abs(x - centerX) <= radius) {
      build.mass = Math.min(1, build.mass + 1 / 26)
      scheduleGrowth()
      return true
    }
  }

  return false
}

/** Draws a small family of snowmen along the snowy village ground. */
export function mountSnowman(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let raf = 0
  let last = 0
  let visible = false

  const positions = () =>
    width < 640 ? [0.36, 0.5, 0.64] : [0.2, 0.35, 0.5, 0.65, 0.8]

  const configureBuilds = () => {
    const next = positions()
    if (builds.length !== next.length) {
      const previous = builds
      builds = next.map((center, index) => {
        const oldIndex = next.length < 2
          ? 0
          : Math.round((index / (next.length - 1)) * Math.max(0, previous.length - 1))
        const old = previous[oldIndex]
        return {
          center: center * width,
          mass: old?.mass ?? 0,
          shown: old?.shown ?? 0,
          targetY: height - 12,
          captureRadius: 18,
        }
      })
    } else {
      builds.forEach((build, index) => {
        build.center = next[index] * width
      })
    }
  }

  const drawBall = (x: number, y: number, radius: number, dark: boolean) => {
    if (radius < 0.6) return

    const gradient = ctx.createRadialGradient(
      x - radius * 0.34,
      y - radius * 0.42,
      0,
      x,
      y,
      radius * 1.25,
    )
    gradient.addColorStop(0, '#ffffff')
    gradient.addColorStop(0.62, '#f5f9ff')
    gradient.addColorStop(1, dark ? '#9dbbdc' : '#b4cde8')

    ctx.save()
    ctx.shadowColor = 'rgba(18, 45, 75, 0.2)'
    ctx.shadowBlur = 4
    ctx.shadowOffsetY = 2
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const draw = () => {
    if (!width || !height) return

    ctx.clearRect(0, 0, width, height)
    const dark = document.documentElement.dataset.theme === 'dark'
    const radius = Math.min(26, height * 0.16, width / (builds.length * 2.6))
    const groundY = height - 10

    for (const build of builds) {
      const m = build.shown
      const x = build.center
      const baseRadius = radius * progress(0, 0.34, m)
      const middleRadius = radius * 0.72 * progress(0.3, 0.62, m)
      const headRadius = radius * 0.5 * progress(0.58, 0.82, m)

      const baseY = groundY - baseRadius * 0.82
      const middleY = baseY - baseRadius * 0.92 - middleRadius * 0.86
      const headY = middleY - middleRadius * 0.9 - headRadius * 0.86

      // Keep the impact zone on the topmost ball as the snowman grows.
      build.targetY = m < 0.34
        ? baseY - baseRadius
        : m < 0.62
          ? middleY - middleRadius
          : headY - headRadius
      build.captureRadius = Math.max(15, radius * 1.08)

      // A shallow snow mound makes each snowman feel grounded in the existing snowbank.
      ctx.fillStyle = dark ? 'rgba(225, 239, 255, 0.72)' : 'rgba(255, 255, 255, 0.92)'
      ctx.beginPath()
      ctx.ellipse(x, groundY + 1, radius * 1.25, radius * 0.25, 0, 0, Math.PI * 2)
      ctx.fill()

      drawBall(x, baseY, baseRadius, dark)
      drawBall(x, middleY, middleRadius, dark)
      drawBall(x, headY, headRadius, dark)

      if (m > 0.82 && headRadius > 2) {
        const feature = progress(0.82, 0.87, m)
        ctx.fillStyle = '#263343'
        ctx.beginPath()
        ctx.arc(x - headRadius * 0.32, headY - headRadius * 0.18, headRadius * 0.09 * feature, 0, Math.PI * 2)
        ctx.arc(x + headRadius * 0.32, headY - headRadius * 0.18, headRadius * 0.09 * feature, 0, Math.PI * 2)
        ctx.fill()

        const nose = progress(0.86, 0.91, m)
        if (nose > 0) {
          ctx.fillStyle = '#ef8a2f'
          ctx.beginPath()
          ctx.moveTo(x, headY)
          ctx.lineTo(x + headRadius * 0.9 * nose, headY + headRadius * 0.16)
          ctx.lineTo(x, headY + headRadius * 0.22)
          ctx.closePath()
          ctx.fill()
        }
      }

      if (m > 0.88 && middleRadius > 2) {
        const scarf = progress(0.88, 0.94, m)
        ctx.strokeStyle = '#c93645'
        ctx.lineWidth = Math.max(2, radius * 0.13) * scarf
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x - middleRadius * 0.72, middleY - middleRadius * 0.35)
        ctx.lineTo(x + middleRadius * 0.72, middleY - middleRadius * 0.35)
        ctx.stroke()

        const buttons = progress(0.9, 0.96, m)
        ctx.fillStyle = '#263343'
        for (let index = 0; index < 3; index++) {
          ctx.beginPath()
          ctx.arc(
            x,
            middleY + (index - 0.6) * middleRadius * 0.42,
            Math.max(0.7, middleRadius * 0.075 * buttons),
            0,
            Math.PI * 2,
          )
          ctx.fill()
        }
      }

      if (m > 0.94 && middleRadius > 2) {
        const arms = progress(0.94, 1, m)
        ctx.strokeStyle = '#76502f'
        ctx.lineWidth = Math.max(1.5, radius * 0.075)
        ctx.lineCap = 'round'
        for (const side of [-1, 1]) {
          ctx.beginPath()
          ctx.moveTo(x + side * middleRadius * 0.8, middleY)
          ctx.lineTo(x + side * radius * 1.22 * arms, middleY - radius * 0.52 * arms)
          ctx.lineTo(x + side * radius * 1.42 * arms, middleY - radius * 0.7 * arms)
          ctx.stroke()
        }
      }

      if (m > 0.975 && headRadius > 2 && builds.indexOf(build) % 2 === 0) {
        ctx.fillStyle = '#b42336'
        ctx.beginPath()
        ctx.roundRect(x - headRadius * 0.58, headY - headRadius * 0.92, headRadius * 1.16, headRadius * 0.2, 2)
        ctx.fill()
        ctx.beginPath()
        ctx.roundRect(x - headRadius * 0.42, headY - headRadius * 1.48, headRadius * 0.84, headRadius * 0.62, 3)
        ctx.fill()
      }
    }
  }

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    let moving = false

    for (const build of builds) {
      const difference = build.mass - build.shown
      if (Math.abs(difference) > 0.001) {
        build.shown += difference * Math.min(1, dt * 9)
        moving = true
      } else {
        build.shown = build.mass
      }
    }

    draw()
    if (moving) raf = requestAnimationFrame(frame)
  }

  const schedule = () => {
    if (!visible || reduced.matches || document.hidden || raf) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  scheduleGrowth = schedule

  const measure = () => {
    bounds = visible ? canvas.getBoundingClientRect() : null
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    configureBuilds()
    measure()
    if (reduced.matches) {
      builds.forEach((build) => { build.mass = 1; build.shown = 1 })
    }
    draw()
    schedule()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    measure()
    if (visible) draw()
    schedule()
  }, { threshold: 0.05 })
  const sizes = new ResizeObserver(resize)
  observer.observe(canvas)
  sizes.observe(canvas)

  const onScroll = () => measure()
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf)
      raf = 0
    } else {
      schedule()
    }
  }
  const onMotionChange = () => {
    if (reduced.matches) {
      cancelAnimationFrame(raf)
      raf = 0
      builds.forEach((build) => { build.mass = 1; build.shown = 1 })
      draw()
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibility)
  reduced.addEventListener('change', onMotionChange)

  resize()

  const themeObserver = new MutationObserver(draw)
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  return () => {
    cancelAnimationFrame(raf)
    observer.disconnect()
    sizes.disconnect()
    themeObserver.disconnect()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', onVisibility)
    reduced.removeEventListener('change', onMotionChange)
    bounds = null
    scheduleGrowth = null
  }
}
