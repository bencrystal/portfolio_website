'use client'

import { useEffect, useRef } from 'react'

// Dust caught in the dark. Her scenes are lit by headlights, flashlights and
// coloured gels, so the pointer (or a thumb) is a soft light: nearby motes
// brighten and scatter away from it, and the light picks up the colour of the
// photo in focus. Kept faint on purpose.

// Mostly cool dust, with the red / green / pink gel colours as rare accents.
const PALETTE = ['205,215,255', '205,215,255', '205,215,255', '255,59,77', '61,224,176', '255,95,162']

interface Mote {
  x: number
  y: number
  vx: number
  vy: number
  r: number // glow size
  a: number // resting opacity
  ph: number // twinkle / sway phase
  z: number // depth: deeper = slower
  c: number // palette index
}

// Brighten a (usually very dark) average photo colour into a usable light tint.
function tintOf(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  if (d < 0.05) return [200, 212, 255] // near-grey photo: cool white
  let h = 0
  if (max === r) h = ((g - b) / d + 6) % 6
  else if (max === g) h = (b - r) / d + 2
  else h = (r - g) / d + 4
  // hsl(h*60, 85%, 62%) -> rgb
  const s = 0.85
  const l = 0.62
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs((h % 2) - 1))
  const m = l - c / 2
  const [rr, gg, bb] =
    h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x]
  return [(rr + m) * 255, (gg + m) * 255, (bb + m) * 255]
}

export function Motes({ tint }: { tint: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const tintRef = useRef(tint)
  tintRef.current = tint

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const sprites = PALETTE.map((c) => {
      const s = document.createElement('canvas')
      s.width = s.height = 64
      const g = s.getContext('2d')!
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      gr.addColorStop(0, `rgba(${c},1)`)
      gr.addColorStop(0.22, `rgba(${c},0.5)`)
      gr.addColorStop(1, `rgba(${c},0)`)
      g.fillStyle = gr
      g.fillRect(0, 0, 64, 64)
      return s
    })

    let w = 0
    let h = 0
    const motes: Mote[] = []
    const spawn = (anywhere: boolean): Mote => {
      const z = 0.35 + Math.random() * 0.65
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        vx: 0,
        vy: 0,
        r: 3.5 + Math.random() * 8 * z,
        a: 0.18 + Math.random() * 0.42 * z,
        ph: Math.random() * 6.28,
        z,
        c: Math.floor(Math.random() * PALETTE.length),
      }
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(100, Math.max(34, (w * h) / 17000)))
      while (motes.length < n) motes.push(spawn(true))
      motes.length = n
    }

    const ptr = { x: -9999, y: -9999, lit: 0, target: 0 }
    const light = { r: 200, g: 212, b: 255 }

    const place = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
      ptr.target = 1
    }
    const release = () => (ptr.target = 0)
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') ptr.target = 0
    }

    let last = performance.now()
    let raf = 0
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      ptr.lit += (ptr.target - ptr.lit) * Math.min(1, dt * 4)
      const [tr, tg, tb] = tintOf(tintRef.current)
      const k = Math.min(1, dt * 2.5)
      light.r += (tr - light.r) * k
      light.g += (tg - light.g) * k
      light.b += (tb - light.b) * k
      const R = Math.min(260, Math.max(130, w * 0.2))

      if (ptr.lit > 0.01) {
        const gr = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R * 1.7)
        const c = `${light.r | 0},${light.g | 0},${light.b | 0}`
        gr.addColorStop(0, `rgba(${c},${0.22 * ptr.lit})`)
        gr.addColorStop(0.5, `rgba(${c},${0.08 * ptr.lit})`)
        gr.addColorStop(1, `rgba(${c},0)`)
        ctx.fillStyle = gr
        ctx.fillRect(ptr.x - R * 1.7, ptr.y - R * 1.7, R * 3.4, R * 3.4)
      }

      for (const m of motes) {
        // Slow rise with a lazy sideways sway; deeper motes move less.
        const vx0 = Math.sin(t * 0.35 + m.ph) * 7 * m.z
        const vy0 = -(5 + 11 * m.z)
        m.vx += (vx0 - m.vx) * dt * 1.4
        m.vy += (vy0 - m.vy) * dt * 1.4

        let glow = 0
        const dx = m.x - ptr.x
        const dy = m.y - ptr.y
        const d = Math.hypot(dx, dy)
        if (ptr.lit > 0.02 && d < R && d > 0.001) {
          const f = 1 - d / R
          glow = f * f * ptr.lit
          const push = glow * 320
          const swirl = glow * 70
          m.vx += ((dx / d) * push - (dy / d) * swirl) * dt
          m.vy += ((dy / d) * push + (dx / d) * swirl) * dt
        }

        m.x += m.vx * dt
        m.y += m.vy * dt
        if (m.y < -12) Object.assign(m, spawn(false), { x: Math.random() * w })
        if (m.x < -12) m.x = w + 12
        else if (m.x > w + 12) m.x = -12

        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.1 + m.ph * 3)
        const alpha = Math.min(1, m.a * twinkle + glow * 1.1)
        const size = m.r * (1 + glow * 2.2) * 2
        ctx.globalAlpha = alpha
        ctx.drawImage(sprites[m.c], m.x - size / 2, m.y - size / 2, size, size)
      }
      ctx.globalAlpha = 1
      if (!reduce) raf = requestAnimationFrame(frame)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (reduce) {
      // Static dust, no motion and no pointer response.
      frame(performance.now())
    } else {
      window.addEventListener('pointermove', place, { passive: true })
      window.addEventListener('pointerdown', place, { passive: true })
      window.addEventListener('pointerup', onUp, { passive: true })
      window.addEventListener('pointercancel', release, { passive: true })
      document.addEventListener('mouseleave', release)
      raf = requestAnimationFrame(frame)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', place)
      window.removeEventListener('pointerdown', place)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', release)
      document.removeEventListener('mouseleave', release)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
