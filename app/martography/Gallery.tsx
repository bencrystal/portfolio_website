'use client'

import { useCallback, useEffect, useState } from 'react'

interface Photo {
  src: string
  alt: string
  caption?: string
}

export function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null)

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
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
  }, [open, step])

  const current = open === null ? null : photos[open]

  return (
    <>
      <div className="columns-2 gap-2 sm:gap-3 lg:columns-3">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            className="mb-2 block w-full cursor-zoom-in overflow-hidden bg-black/5 sm:mb-3"
            aria-label={`Open photo: ${p.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.alt}
              loading={i < 6 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full transition-opacity duration-300 hover:opacity-90"
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0e0d0c]/95 p-4"
          onClick={() => setOpen(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[88vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {current.caption && (
            <p className="absolute bottom-5 left-0 right-0 px-6 text-center text-sm text-white/70">
              {current.caption}
            </p>
          )}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 p-2 text-3xl leading-none text-white/70 hover:text-white"
          >
            ×
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation()
                  step(-1)
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-white"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation()
                  step(1)
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-white"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
