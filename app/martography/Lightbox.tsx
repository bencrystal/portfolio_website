'use client'

import { useCallback, useEffect } from 'react'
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
      onClick={onClose}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src}
        alt={p.title}
        className="max-h-[86vh] max-w-full object-contain"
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
