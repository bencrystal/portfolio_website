'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { martography } from '@/data/martography'
import { useWheelStep } from './input'
import type { DesignProps, Photo } from './types'

const MONO = 'font-[family-name:var(--font-mono)]'
const SERIF = 'font-[family-name:var(--font-serif)]'
const SLIDE_MS = 6500
const FADE_MS = 1100

// Each frame is the photo plus a heavily blurred copy of itself behind it, so
// the red / green gel light spills out into the room like a projector.
function Frame({ p, fade }: { p: Photo; fade?: boolean }) {
  return (
    <div
      className="absolute inset-0"
      style={fade ? { animation: `marto-fade ${FADE_MS}ms ease both` } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src}
        alt=""
        aria-hidden
        draggable={false}
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-[70px] saturate-150"
      />
      <div className="absolute inset-0 flex items-center justify-center px-4 pb-3 pt-16 sm:px-24 sm:pb-6 sm:pt-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt={p.title}
          draggable={false}
          className="max-h-full max-w-full object-contain shadow-[0_30px_120px_rgba(0,0,0,0.7)]"
        />
      </div>
    </div>
  )
}

export function DesignC({ photos }: DesignProps) {
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [playing, setPlaying] = useState(true)
  const strip = useRef<HTMLDivElement>(null)
  const dragX = useRef<number | null>(null)
  const n = photos.length

  const go = useCallback(
    (to: number) => {
      const next = (to + n) % n
      setCur((c) => {
        if (next === c) return c
        setPrev(c)
        return next
      })
    },
    [n]
  )

  const onWheel = useWheelStep((d) => go(cur + d))

  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setPrev(null), FADE_MS)
    return () => clearTimeout(t)
  }, [prev])

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go(cur + 1), SLIDE_MS)
    return () => clearTimeout(t)
  }, [playing, cur, go])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(cur + 1)
      else if (e.key === 'ArrowLeft') go(cur - 1)
      else if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [cur, go])

  useEffect(() => {
    const el = strip.current?.children[cur] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [cur])

  const p = photos[cur]

  return (
    <main
      className="relative flex h-[100svh] select-none flex-col overflow-hidden bg-black"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={(e) => {
        // The film strip scrolls on its own; don't also change slide.
        const ignore = (e.target as HTMLElement).closest('[data-nodrag]')
        dragX.current = e.button === 0 && !ignore ? e.clientX : null
      }}
      onPointerUp={(e) => {
        const x = dragX.current
        dragX.current = null
        if (x === null) return
        const dx = e.clientX - x
        if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1))
      }}
      onPointerCancel={() => (dragX.current = null)}
      onWheel={onWheel}
    >
      <style>{`
        @keyframes marto-fade { from { opacity: 0; transform: scale(1.03) } to { opacity: 1; transform: scale(1) } }
        @keyframes marto-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } }
      `}</style>

      <div className="relative flex-1 overflow-hidden">
        {prev !== null && <Frame key={`p${prev}`} p={photos[prev]} />}
        <Frame key={`c${cur}`} p={p} fade={prev !== null} />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.6))]" />

        <div
          className={`${MONO} pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 pb-8 pt-16 text-[11px] uppercase tracking-[0.3em] text-white/70 sm:px-8 sm:pt-[4.5rem]`}
        >
          <span className="hidden sm:inline">{martography.name}</span>
          <span className="tabular-nums">
            {String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </div>

        {(['prev', 'next'] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-label={k === 'prev' ? 'Previous photo' : 'Next photo'}
            data-nodrag
            onClick={() => go(cur + (k === 'prev' ? -1 : 1))}
            className={`absolute top-0 hidden h-full w-20 items-center text-4xl text-white/0 transition-colors hover:text-white/80 sm:flex ${
              k === 'prev' ? 'left-0 justify-start pl-5' : 'right-0 justify-end pr-5'
            }`}
          >
            {k === 'prev' ? '‹' : '›'}
          </button>
        ))}
      </div>

      <div data-nodrag className="relative z-10 bg-black/80 backdrop-blur-md">
        {playing && (
          <div
            key={cur}
            className="absolute inset-x-0 top-0 h-px origin-left bg-white/70"
            style={{ animation: `marto-bar ${SLIDE_MS}ms linear both` }}
          />
        )}
        <div className="flex items-center justify-between gap-4 px-5 pt-3 sm:px-8">
          <p className={`${SERIF} truncate text-2xl italic sm:text-3xl`}>{p.title}</p>
          <div className={`${MONO} flex shrink-0 items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-white/60`}>
            <button type="button" onClick={() => setPlaying((v) => !v)} className="hover:text-white">
              {playing ? 'Pause' : 'Play'}
            </button>
            <a
              href={martography.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden hover:text-white sm:inline"
            >
              {martography.instagramHandle}
            </a>
          </div>
        </div>
        <div
          ref={strip}
          className="flex gap-1.5 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((t, i) => (
            <button
              key={t.src}
              type="button"
              aria-label={`Show ${t.title}`}
              onClick={() => go(i)}
              className={`h-12 shrink-0 overflow-hidden transition-opacity ${
                i === cur ? 'opacity-100 ring-1 ring-white' : 'opacity-40 hover:opacity-80'
              }`}
              style={{ aspectRatio: `${t.w} / ${t.h}`, backgroundColor: t.color }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
