'use client'

import { useEffect, useRef, useState } from 'react'
import { martography } from '@/data/martography'
import type { DesignProps } from './types'

const MONO = 'font-[family-name:var(--font-mono)]'
const TIGHT = 'font-[family-name:var(--font-tight)]'

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function DesignD({ photos, onOpen }: DesignProps) {
  const [hover, setHover] = useState<number | null>(null)
  const preview = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  // Cursor-following preview, eased so it trails the pointer slightly.
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const p = pos.current
      p.x += (p.tx - p.x) * 0.16
      p.y += (p.ty - p.y) * 0.16
      if (preview.current) preview.current.style.transform = `translate3d(${p.x}px,${p.y}px,0)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  const ticker = photos.map((p) => p.title.toUpperCase()).join('  ✦  ')
  const hp = hover === null ? null : photos[hover]

  return (
    <main className={`${TIGHT} relative overflow-hidden`}>
      <style>{`@keyframes marto-marquee { to { transform: translateX(-50%) } }`}</style>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.07] mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />

      <header className="px-5 pt-28 sm:px-8 sm:pt-32">
        <div className={`${MONO} flex flex-wrap justify-between gap-x-8 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-white/50`}>
          <span>Photography</span>
          <span>NYC / NC</span>
          <span>({photos.length}) selected works</span>
          <a
            href={martography.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-white"
          >
            {martography.instagramHandle} ↗
          </a>
        </div>
        <h1 className="mt-6 select-none whitespace-nowrap text-[clamp(3rem,17vw,19rem)] font-bold uppercase leading-[0.8] tracking-[-0.055em]">
          Martina<span className="text-[#ff2d3d]">.</span>
        </h1>
      </header>

      <div
        aria-hidden
        className={`${MONO} mt-10 overflow-hidden border-y border-white/15 py-3 text-xs tracking-[0.25em] text-white/60`}
      >
        <div className="flex w-max" style={{ animation: 'marto-marquee 70s linear infinite' }}>
          <span className="whitespace-pre pr-8">{ticker}  ✦  </span>
          <span className="whitespace-pre pr-8">{ticker}  ✦  </span>
        </div>
      </div>

      <ul
        className="px-5 pb-24 pt-6 sm:px-8"
        onMouseMove={(e) => {
          pos.current.tx = e.clientX + 28
          pos.current.ty = e.clientY - 120
        }}
        onMouseLeave={() => setHover(null)}
      >
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => onOpen(i)}
              onMouseEnter={() => setHover(i)}
              className={`group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 border-b border-white/10 py-4 text-left transition-colors hover:bg-[#ece9e2] hover:text-black md:grid-cols-[4rem_1fr_10rem_9rem_5rem] md:py-5`}
            >
              <span className={`${MONO} text-xs text-white/40 group-hover:text-black/50`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-2xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {p.title}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt=""
                loading="lazy"
                className="h-12 w-12 object-cover md:hidden"
              />
              <span className={`${MONO} hidden text-xs uppercase text-white/40 group-hover:text-black/60 md:block`}>
                {p.w}×{p.h}
              </span>
              <span className={`${MONO} hidden items-center gap-2 text-xs uppercase text-white/40 group-hover:text-black/60 md:flex`}>
                <i className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-white/30" style={{ backgroundColor: p.color }} />
                {p.color}
              </span>
              <span className={`${MONO} hidden text-right text-xs uppercase text-white/40 group-hover:text-black/60 md:block`}>
                {p.w === p.h ? 'Square' : p.w > p.h ? 'Land.' : 'Port.'}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        {hp && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={hp.src}
            src={hp.src}
            alt=""
            className="max-h-[260px] max-w-[340px] object-contain shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
          />
        )}
      </div>

      <footer className={`${MONO} flex justify-between border-t border-white/15 px-5 py-6 text-[11px] uppercase tracking-[0.2em] text-white/40 sm:px-8`}>
        <span>© {new Date().getFullYear()} {martography.name}</span>
        <a href={martography.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
          Follow ↗
        </a>
      </footer>
    </main>
  )
}
