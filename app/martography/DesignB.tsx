'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { martography } from '@/data/martography'
import type { DesignProps } from './types'

export function DesignB({ photos, onOpen }: DesignProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const imgs = useRef<(HTMLImageElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [pad, setPad] = useState({ l: 24, r: 24 })

  // Drive scale / fade / parallax straight on the DOM nodes so scrolling
  // never re-renders React.
  const update = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let bestD = Infinity
    cards.current.forEach((c, i) => {
      if (!c) return
      const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / el.clientWidth
      const a = Math.min(Math.abs(d), 1)
      c.style.transform = `scale(${1 - a * 0.1})`
      c.style.opacity = String(1 - a * 0.5)
      const im = imgs.current[i]
      if (im) im.style.transform = `translateX(${-d * 48}px) scale(1.14)`
      if (Math.abs(d) < bestD) {
        bestD = Math.abs(d)
        best = i
      }
    })
    setActive(best)
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const measure = () => {
      const first = cards.current[0]
      const last = cards.current[photos.length - 1]
      if (first && last)
        setPad({
          l: Math.max(16, (el.clientWidth - first.offsetWidth) / 2),
          r: Math.max(16, (el.clientWidth - last.offsetWidth) / 2),
        })
      update()
    }
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    measure()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [photos.length, update])

  const goTo = (i: number) => {
    const n = Math.max(0, Math.min(photos.length - 1, i))
    cards.current[n]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  return (
    <main className="flex min-h-screen flex-col justify-center overflow-hidden pb-8 pt-20 font-[family-name:var(--font-tight)]">
      <header className="mx-auto w-full max-w-[1400px] px-6 sm:px-12">
        <p className="text-sm font-semibold text-[#ff453a]">{martography.tagline}</p>
        <h1 className="mt-1 bg-gradient-to-b from-white to-[#86868b] bg-clip-text text-5xl font-semibold tracking-[-0.04em] text-transparent sm:text-7xl">
          Night, photographed.
        </h1>
        <p className="mt-3 max-w-xl text-lg text-[#a1a1a6] sm:text-xl">
          Photographs by {martography.name}.{' '}
          <a
            href={martography.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2997ff] hover:underline"
          >
            {martography.instagramHandle} ›
          </a>
        </p>
      </header>

      <div
        ref={scroller}
        className="relative mt-6 flex snap-x snap-mandatory items-center gap-3 overflow-x-auto py-6 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
        style={{ paddingLeft: pad.l, paddingRight: pad.r }}
      >
        {photos.map((p, i) => (
          <div
            key={p.src}
            ref={(n) => {
              cards.current[i] = n
            }}
            onClick={() => (i === active ? onOpen(i) : goTo(i))}
            className="group relative h-auto w-[min(62vw,calc(52svh*var(--ar)))] shrink-0 snap-center cursor-pointer overflow-hidden rounded-[22px] will-change-transform sm:h-[50svh] sm:w-auto sm:max-w-[88vw] sm:rounded-[28px]"
            style={
              {
                aspectRatio: `${p.w} / ${p.h}`,
                backgroundColor: p.color,
                '--ar': p.w / p.h,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={(n) => {
                imgs.current[i] = n
              }}
              src={p.src}
              alt={p.title}
              draggable={false}
              loading={i < 4 ? 'eager' : 'lazy'}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="text-lg font-semibold">{p.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-4 flex w-full max-w-[1400px] items-center justify-between px-6 sm:px-12">
        <p className="text-sm tabular-nums text-[#86868b]">
          <span className="text-white">{photos[active]?.title}</span>
          <span className="ml-3">
            {active + 1} / {photos.length}
          </span>
        </p>
        <div className="flex gap-3">
          {(['prev', 'next'] as const).map((k) => {
            const disabled = k === 'prev' ? active === 0 : active === photos.length - 1
            return (
              <button
                key={k}
                type="button"
                aria-label={k === 'prev' ? 'Previous photo' : 'Next photo'}
                disabled={disabled}
                onClick={() => goTo(active + (k === 'prev' ? -1 : 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl backdrop-blur transition hover:bg-white/20 disabled:opacity-30"
              >
                {k === 'prev' ? '‹' : '›'}
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}
