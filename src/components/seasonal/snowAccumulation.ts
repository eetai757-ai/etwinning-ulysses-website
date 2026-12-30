/**
 * Kar birikimi: yalnızca `data-snow-surface` taşıyan öğelerin üst kenarında kar toplanır.
 * Her yüzeyin kendi küçük canvas'ı, belgeyle birlikte kayan bir katmanda durur; böylece
 * kaydırmada kar karta yapışık kalır ve her karede yeniden çizim gerekmez.
 */
const STEP = 4 // yükseklik örnekleri arasındaki mesafe (CSS px)
const ABOVE = 24 // canvas'ta kenarın üstünde bırakılan pay
const BELOW = 12 // alt taşma ve gölge payı
const SIDE = 6

type Surface = {
  el: HTMLElement
  canvas: HTMLCanvasElement
  x: number // belge koordinatları
  y: number
  w: number
  radius: number
  heights: Float32Array
  dirty: boolean
  visible: boolean
}

/** Tekrarlamayan, kararlı gürültü (0..1). */
const noise = (i: number, seed: number) => {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
  return v - Math.floor(v)
}
const smoothNoise = (x: number, seed: number) => {
  const i = Math.floor(x)
  const t = (x - i) * (x - i) * (3 - 2 * (x - i))
  return noise(i, seed) * (1 - t) + noise(i + 1, seed) * t
}

export function createAccumulation() {
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  // z-40: içeriğin üstünde; sabit üst menünün (z-50) ve pencerelerin altında.
  layer.style.cssText = 'position:absolute;top:0;left:0;width:0;height:0;z-index:40;pointer-events:none'
  document.body.appendChild(layer)

  const surfaces = new Map<HTMLElement, Surface>()
  const seedOf = (s: Surface) => (s.w % 97) + (s.x % 31)

  /** Yuvarlatılmış köşede üst kenarın ne kadar aşağı indiği. */
  const cornerDrop = (s: Surface, px: number) => {
    const d = Math.min(px, s.w - px)
    if (d >= s.radius) return 0
    return s.radius - Math.sqrt(s.radius ** 2 - (s.radius - d) ** 2)
  }
  /** Bir noktadaki en büyük kar kalınlığı: düzensiz ve köşelere doğru incelir. */
  const maxDepth = (s: Surface, px: number) => {
    const inset = s.radius * 0.2
    const end = Math.max(0, Math.min(1, (Math.min(px, s.w - px) - inset) / (s.radius * 0.8 + 8)))
    const base = window.innerWidth < 640 ? 11 : 13
    return base * Math.sqrt(end) * (0.55 + 0.6 * smoothNoise(px / 34, seedOf(s)))
  }

  /** `px` noktasına yuvarlak bir küme ekler, sonra komşulara doğru yumuşatır. */
  const deposit = (s: Surface, px: number, amount: number) => {
    const reach = 2 + Math.floor(Math.random() * 4)
    const c = Math.round(px / STEP)
    const h = s.heights
    const from = Math.max(1, c - reach - 2)
    const to = Math.min(h.length - 2, c + reach + 2)
    for (let i = from; i <= to; i++) {
      const d = Math.abs(i - c) / (reach + 1)
      if (d < 1) h[i] = Math.min(maxDepth(s, i * STEP), h[i] + amount * (1 - d * d))
    }
    for (let i = from; i <= to; i++) h[i] = h[i] * 0.88 + (h[i - 1] + h[i + 1]) * 0.06
    s.dirty = true
  }

  const measure = (s: Surface) => {
    const r = s.el.getBoundingClientRect()
    // Reveal animasyonu sırasında görünmeyen kartın karı da görünmemeli.
    let opacity = 1
    for (let n: HTMLElement | null = s.el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n)
      opacity *= cs.visibility === 'hidden' ? 0 : Number(cs.opacity)
    }
    s.visible = r.width > 40 && opacity > 0.05
    s.canvas.style.display = s.visible ? '' : 'none'
    s.canvas.style.opacity = String(opacity)
    s.x = r.left + window.scrollX
    s.y = r.top + window.scrollY
    s.canvas.style.transform = `translate(${s.x - SIDE}px, ${s.y - ABOVE}px)`
    if (r.width < 1) return
    s.radius = Math.min(parseFloat(getComputedStyle(s.el).borderTopLeftRadius) || 0, r.width / 2)
    if (Math.abs(r.width - s.w) < 1) return

    // Genişlik değiştiyse birikmiş karı sıfırlamadan yeni genişliğe örnekle.
    const old = s.heights
    s.w = r.width
    s.heights = new Float32Array(Math.ceil(r.width / STEP) + 1)
    if (old.length > 1) {
      for (let i = 1; i < s.heights.length - 1; i++) {
        s.heights[i] = old[Math.round((i / (s.heights.length - 1)) * (old.length - 1))]
      }
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cw = s.w + SIDE * 2
    s.canvas.width = Math.ceil(cw * dpr)
    s.canvas.height = (ABOVE + BELOW) * dpr
    s.canvas.style.width = `${cw}px`
    s.canvas.style.height = `${ABOVE + BELOW}px`
    s.canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0)
    s.dirty = true
  }

  const render = (s: Surface, dark: boolean) => {
    const ctx = s.canvas.getContext('2d')
    if (!ctx) return
    s.dirty = false
    ctx.clearRect(0, 0, s.w + SIDE * 2, ABOVE + BELOW)
    const seed = seedOf(s)
    const top: [number, number, number][] = []
    const bottom: [number, number][] = []
    s.heights.forEach((h, i) => {
      const px = Math.min(s.w, i * STEP)
      const x = SIDE + px
      const edge = ABOVE + cornerDrop(s, px)
      const body = Math.min(1, h / 4)
      const bumps = body * (smoothNoise(px / 9, seed + 3) - 0.3) * 3.2
      // Alt kenar karta hafifçe sarkar; yer yer küçük saçaklar oluşur.
      const lip = Math.min(1, h / 6) * (0.8 + Math.pow(smoothNoise(px / 15, seed + 7), 3) * 4.5)
      top.push([x, edge - h - bumps, h])
      bottom.push([x, edge + lip])
    })
    if (!top.some((p) => p[2] > 0.5)) return

    const curve = (pts: (readonly number[])[]) => {
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1]
        const [bx, by] = pts[i]
        ctx.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2)
      }
      ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1])
    }
    const fill = ctx.createLinearGradient(0, ABOVE - 14, 0, ABOVE + 5)
    fill.addColorStop(0, '#ffffff')
    fill.addColorStop(0.6, dark ? '#e8f2fd' : '#f3f8fe')
    fill.addColorStop(1, dark ? '#adc8e6' : '#bdd5ee')

    ctx.beginPath()
    ctx.moveTo(top[0][0], top[0][1])
    curve(top)
    const back = [...bottom].reverse()
    ctx.lineTo(back[0][0], back[0][1])
    curve(back)
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.shadowColor = dark ? 'rgba(1,8,20,0.55)' : 'rgba(36,76,122,0.38)'
    ctx.shadowBlur = 5
    ctx.shadowOffsetY = 3
    ctx.fill()
    ctx.shadowColor = 'transparent'

    // Yuvarlak topaklar, buz mavisi gölgeler ve ışık noktaları dokuyu oluşturur.
    for (let i = 2; i < top.length - 2; i += 2) {
      const [x, y, h] = top[i]
      if (h < 3.5) continue
      const r = 1.6 + noise(i, seed) * Math.min(3.2, h * 0.3)
      const cy = y + r * 0.8
      const g = ctx.createRadialGradient(x - r * 0.3, cy - r * 0.5, 0, x, cy, r)
      g.addColorStop(0, '#ffffff')
      g.addColorStop(0.7, 'rgba(250,253,255,0.9)')
      g.addColorStop(1, 'rgba(196,219,244,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = noise(i, seed + 1) > 0.5 ? 'rgba(143,181,222,0.45)' : '#ffffff'
      ctx.fillRect(x + noise(i, seed + 2) * 6 - 3, y + h * (0.35 + noise(i, seed + 4) * 0.5), 1.2, 1.2)
    }
  }

  /** Yüzey listesini DOM ile eşitler ve konumları ölçer. */
  const sync = () => {
    for (const [el, s] of surfaces) {
      if (!el.isConnected) {
        s.canvas.remove()
        surfaces.delete(el)
      }
    }
    document.querySelectorAll<HTMLElement>('[data-snow-surface]').forEach((el) => {
      let s = surfaces.get(el)
      if (!s) {
        const canvas = document.createElement('canvas')
        canvas.style.cssText = 'position:absolute;top:0;left:0;max-width:none'
        layer.appendChild(canvas)
        s = { el, canvas, x: 0, y: 0, w: 0, radius: 0, heights: new Float32Array(0), dirty: true, visible: false }
        surfaces.set(el, s)
      }
      measure(s)
    })
  }

  const onScreen = (s: Surface) => s.visible && s.y - window.scrollY > -40 && s.y - window.scrollY < window.innerHeight + 40

  return {
    sync,
    /** Tane bu karede bir üst kenarı yukarıdan aşağı geçtiyse kara katılır. */
    collide(x: number, fromY: number, toY: number, size: number) {
      const docX = x + window.scrollX
      for (const s of surfaces.values()) {
        if (!s.visible) continue
        const px = docX - s.x
        if (px < s.radius * 0.25 || px > s.w - s.radius * 0.25) continue
        const h = s.heights[Math.round(px / STEP)] ?? 0
        const edge = s.y - window.scrollY + cornerDrop(s, px) - h
        // Derinlik yanılsaması: tanelerin yarısı yüzeyin önünden geçip düşmeye devam eder.
        if (fromY < edge && toY >= edge && Math.random() < 0.5) {
          deposit(s, px, 0.5 + size * 0.13)
          return true
        }
      }
      return false
    },
    /** Gözle seçilmeyen ince taneler: alttaki kartlar da yavaşça kar toplar. */
    drizzle(dt: number) {
      for (const s of surfaces.values()) {
        if (!onScreen(s)) continue
        let n = (s.w / 170) * dt
        n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0)
        while (n-- > 0) deposit(s, Math.random() * s.w, 1.2)
      }
    },
    /** Hareket azaltma tercihinde: animasyonsuz, sabit ve ince bir kar tabakası. */
    prefill() {
      for (const s of surfaces.values()) {
        s.heights.forEach((h, i) => {
          if (i > 0 && i < s.heights.length - 1) s.heights[i] = Math.max(h, maxDepth(s, i * STEP) * 0.55)
        })
        s.dirty = true
      }
    },
    paint(dark: boolean, force = false) {
      for (const s of surfaces.values()) if (s.visible && (force || s.dirty)) render(s, dark)
    },
    destroy() {
      layer.remove()
      surfaces.clear()
    },
  }
}