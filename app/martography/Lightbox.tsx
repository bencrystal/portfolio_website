'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useWheelStep } from './input'
import type { Photo } from './types'

export function Lightbox({
  photos,
  index,
  onClose,
  onStep,
}: {
  photos: Photo[]
  index: number
  onClose: () => void
  onStep: (dir: 1 | -1) => void
}) {
  const step = useCallback((d: 1 | -1) => onStep(d), [onStep])
  const gesture = useRef<{ x: number; y: number } | null>(null)
  const suppressClick = useRef(0)
  const onWheel = useWheelStep(step)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, step])

  const p = photos[index]
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#070706]/95 p-4 backdrop-blur-sm"
      style={{ touchAction: 'none' }}
      onPointerDown={(e) => {
        if (e.button === 0) gesture.current = { x: e.clientX, y: e.clientY }
      }}
      onPointerUp={(e) => {
        const g = gesture.current
        gesture.current = null
        if (!g) return
        const dx = e.clientX - g.x
        const dy = e.clientY - g.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          suppressClick.current = performance.now() + 300
          step(dx < 0 ? 1 : -1)
        } else if (dy > 90 && dy > Math.abs(dx)) {
          suppressClick.current = performance.now() + 300
          onClose()
        }
      }}
      onPointerCancel={() => (gesture.current = null)}
      onWheel={onWheel}
      onClick={() => {
        if (performance.now() >= suppressClick.current) onClose()
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src}
        alt={p.title}
        draggable={false}
        className="max-h-[86vh] max-w-full select-none object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="pointer-events-none absolute bottom-5 left-0 right-0 text-center text-xs uppercase tracking-[0.3em] text-white/60">
        {p.title} · {String(index + 1).padStart(2, '0')} / {photos.length}
      </p>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 p-2 text-3xl leading-none text-white/70 hover:text-white"
      >
        ×
      </button>
      {(['prev', 'next'] as const).map((k) => (
        <button
          key={k}
          type="button"
          aria-label={k === 'prev' ? 'Previous photo' : 'Next photo'}
          onClick={(e) => {
            e.stopPropagation()
            step(k === 'prev' ? -1 : 1)
          }}
          className={`absolute top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-white ${
            k === 'prev' ? 'left-2' : 'right-2'
          }`}
        >
          {k === 'prev' ? '‹' : '›'}
        </button>
      ))}
    </div>
  )
}
