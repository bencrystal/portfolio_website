'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useWheelStep } from './input'
import type { Photo } from './types'

export interface StageCfg {
  /** Visual scale by distance from center (index 0 = center). */
  scales: number[]
  /** Opacity by distance. */
  fade: number[]
  /** Brightness by distance (1 = unchanged). */
  bright: number[]
  /** Tilt of the side items, degrees (0 = flat). */
  rot: number
  /** Fraction of a side item's width that tucks under its inner neighbour. */
  overlap: number
  /** Extra px between items. */
  gap: number
  /** translateZ push-back per step, px. */
  depth: number
  /** How many items per side are visible. */
  reach: number
  /** Center-photo height as a share of the viewport height. */
  heightVh: number
  /** Arc: px each step rises above the last, squared (0 = straight row). */
  lift?: number
  /** Arc: in-plane lean of side items toward the center, degrees per step. */
  roll?: number
}

// One carousel engine behind both Coverflow (E) and Peek (F): the focused
// photo is centered and big, neighbours trail off either side at a smaller
// scale. Positions are computed from real aspect ratios so mixed portrait /
// landscape photos tuck together evenly.
export function Stage({
  photos,
  onOpen,
  locked,
  cfg,
  dark,
  glow,
  minimap,
  onFocus,
}: {
  photos: Photo[]
  onOpen: (i: number) => void
  locked: boolean
  cfg: StageCfg
  dark: boolean
  glow?: boolean
  minimap?: boolean
  /** Called with the focused photo's index whenever it changes. */
  onFocus?: (i: number) => void
}) {
  const n = photos.length
  const [cur, setCur] = useState(0)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const drag = useRef<{ x: number; moved: boolean } | null>(null)
  const suppressClick = useRef(0)
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const measure = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const go = useCallback((to: number) => setCur(((to % n) + n) % n), [n])
  const onWheel = useWheelStep((d) => go(cur + d))

  useEffect(() => {
    if (locked) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(cur + 1)
      else if (e.key === 'ArrowLeft') go(cur - 1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [cur, go, locked])

  useEffect(() => onFocus?.(cur), [cur, onFocus])

  useEffect(() => {
    const el = strip.current?.children[cur] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [cur])

  const vw = size?.w ?? 1200
  const H = Math.min((size?.h ?? 800) * cfg.heightVh, 760)
  const narrow = vw < 640
  const widths = photos.map((p) =>
    Math.min((H * p.w) / p.h, vw * (narrow ? 0.7 : 0.48))
  )

  // Signed shortest distance from the focused photo, wrapping around.
  const offsetOf = (i: number) => {
    let o = (((i - cur) % n) + n) % n
    if (o > n / 2) o -= n
    return o
  }

  // Cumulative x for each visible offset on one side.
  const xs: Record<number, number> = { 0: 0 }
  for (const dir of [1, -1]) {
    let edge = widths[cur] / 2
    for (let k = 1; k <= cfg.reach + 1; k++) {
      const idx = (((cur + dir * k) % n) + n) % n
      const s = cfg.scales[Math.min(k, cfg.scales.length - 1)]
      const w = widths[idx] * s
      const left = edge + cfg.gap - cfg.overlap * w
      xs[dir * k] = dir * (left + w / 2)
      edge = left + w
    }
  }

  // Arc layout: sides rise along a parabola, so the stage needs headroom and
  // the centre photo sits lower to keep the whole curve on screen.
  const lift = cfg.lift ?? 0
  const rise = lift * cfg.reach * cfg.reach
  const drop = rise * 0.45

  const p = photos[cur]

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        className="relative flex-1 select-none overflow-hidden"
        style={{
          minHeight: H + 48 + rise * 0.8,
          opacity: size ? 1 : 0,
          transition: 'opacity 400ms',
          touchAction: 'pan-y',
        }}
        onPointerDown={(e) => {
          if (e.button === 0) drag.current = { x: e.clientX, moved: false }
        }}
        onPointerMove={(e) => {
          if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true
        }}
        onPointerUp={(e) => {
          const d = drag.current
          drag.current = null
          if (!d) return
          const dx = e.clientX - d.x
          // Swallow the click that follows a drag so it doesn't open / refocus a photo.
          if (d.moved) suppressClick.current = performance.now() + 300
          // A longer drag travels further: roughly one photo per ~half a photo-width.
          if (Math.abs(dx) > 50) {
            const steps = Math.max(1, Math.min(4, Math.floor(Math.abs(dx) / (widths[cur] * 0.55))))
            go(cur + (dx < 0 ? steps : -steps))
          }
        }}
        onPointerCancel={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
        onWheel={onWheel}
      >
        {glow && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p.src}
            src={p.src}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 blur-[90px] saturate-150 transition-opacity duration-700 [-webkit-mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          />
        )}

        <div className="absolute inset-0" style={{ perspective: 1700 }}>
          {photos.map((ph, i) => {
            const o = offsetOf(i)
            const a = Math.abs(o)
            const visible = a <= cfg.reach
            const k = Math.min(a, cfg.scales.length - 1)
            const x = xs[o] ?? (o > 0 ? xs[cfg.reach + 1] : xs[-(cfg.reach + 1)]) ?? 0
            const dir = Math.sign(o)
            return (
              <button
                key={ph.src}
                type="button"
                tabIndex={visible ? 0 : -1}
                aria-label={o === 0 ? `Open ${ph.title}` : `Show ${ph.title}`}
                onClick={() => {
                  if (performance.now() < suppressClick.current) return
                  if (o === 0) onOpen(i)
                  else go(i)
                }}
                className="absolute left-1/2 top-1/2 block overflow-hidden"
                style={{
                  width: widths[i],
                  height: H,
                  marginLeft: -widths[i] / 2,
                  marginTop: -H / 2,
                  zIndex: 100 - a,
                  opacity: visible ? cfg.fade[k] : 0,
                  filter: `brightness(${cfg.bright[k]})`,
                  pointerEvents: visible ? 'auto' : 'none',
                  cursor: o === 0 ? 'zoom-in' : 'pointer',
                  backgroundColor: ph.color,
                  transform: `translate3d(${x}px,${drop - lift * a * a}px,${-a * cfg.depth}px) rotateZ(${-dir * (cfg.roll ?? 0) * a}deg) rotateY(${-dir * cfg.rot}deg) scale(${cfg.scales[k]})`,
                  transition:
                    'transform 750ms cubic-bezier(.2,.8,.2,1), opacity 500ms, filter 500ms',
                  boxShadow: dark
                    ? '0 30px 80px rgba(0,0,0,0.6)'
                    : '0 24px 50px rgba(40,30,20,0.25)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ph.src}
                  alt={ph.title}
                  draggable={false}
                  loading={a <= cfg.reach + 1 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-5 pb-6 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p
              className={`truncate font-[family-name:var(--font-serif)] text-3xl italic sm:text-4xl ${
                dark ? 'text-white' : 'text-[#1c1b19]'
              }`}
            >
              {p.title}
            </p>
            <p
              className={`mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] tabular-nums ${
                dark ? 'text-white/50' : 'text-black/45'
              }`}
            >
              {String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            {(['prev', 'next'] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-label={k === 'prev' ? 'Previous photo' : 'Next photo'}
                onClick={() => go(cur + (k === 'prev' ? -1 : 1))}
                className={`flex h-11 w-11 items-center justify-center rounded-full text-2xl transition ${
                  dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'
                }`}
              >
                {k === 'prev' ? '‹' : '›'}
              </button>
            ))}
          </div>
        </div>

        {minimap && (
          <div
            ref={strip}
            className="mt-4 flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {photos.map((t, i) => (
              <button
                key={t.src}
                type="button"
                aria-label={`Show ${t.title}`}
                onClick={() => go(i)}
                className={`h-10 shrink-0 overflow-hidden transition ${
                  i === cur
                    ? 'opacity-100 ring-2 ring-[#1c1b19] ring-offset-2 ring-offset-[#efece6]'
                    : 'opacity-50 hover:opacity-90'
                }`}
                style={{ aspectRatio: `${t.w} / ${t.h}`, backgroundColor: t.color }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
