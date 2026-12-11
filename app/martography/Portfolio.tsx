'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Lightbox } from './Lightbox'
import { DesignA } from './DesignA'
import { DesignB } from './DesignB'
import { DesignC } from './DesignC'
import { DesignD } from './DesignD'
import { DesignE } from './DesignE'
import { DesignF } from './DesignF'
import { DesignG } from './DesignG'
import type { Photo } from './types'

const DESIGNS = [
  { id: 'a', name: 'Gallery' },
  { id: 'b', name: 'Reel' },
  { id: 'c', name: 'Cinema' },
  { id: 'd', name: 'Index' },
  { id: 'e', name: 'Coverflow' },
  { id: 'f', name: 'Peek' },
  { id: 'g', name: 'Arc' },
] as const

type DesignId = (typeof DESIGNS)[number]['id']

export function Portfolio({ photos }: { photos: Photo[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [open, setOpen] = useState<number | null>(null)

  const design: DesignId = DESIGNS.find((d) => d.id === params.get('d'))?.id ?? 'a'
  const full = params.get('full') === '1'
  const light = design === 'a' || design === 'f'

  const setParams = useCallback(
    (next: Record<string, string | null>) => {
      const q = new URLSearchParams(params.toString())
      for (const [k, v] of Object.entries(next)) {
        if (v === null) q.delete(k)
        else q.set(k, v)
      }
      const s = q.toString()
      router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false })
    },
    [params, pathname, router]
  )

  useEffect(() => {
    setOpen(null)
    window.scrollTo(0, 0)
  }, [design])

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  )
  const close = useCallback(() => setOpen(null), [])

  const props = { photos, onOpen: setOpen, locked: open !== null }

  return (
    // The root layout pads for Ben's header, which is hidden on this page.
    <div
      className={cn(
        '-mt-16 min-h-screen transition-colors duration-500',
        design === 'a'
          ? 'bg-[#f6f3ee] text-[#1c1b19]'
          : design === 'f'
            ? 'bg-[#efece6] text-[#1c1b19]'
            : 'bg-[#0a0a0a] text-[#ece9e2]'
      )}
    >
      <nav
        aria-label="Design options"
        className={cn(
          'fixed left-1/2 top-3 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full p-1 text-xs shadow-lg backdrop-blur-md',
          light ? 'bg-white/80 ring-1 ring-black/10' : 'bg-white/10 ring-1 ring-white/15'
        )}
      >
        {DESIGNS.map((d) => {
          const active = d.id === design
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={active}
              onClick={() => setParams({ d: d.id === 'a' ? null : d.id })}
              className={cn(
                'flex items-center gap-2 rounded-full px-3 py-1.5 font-medium transition-colors',
                active
                  ? light
                    ? 'bg-[#1c1b19] text-white'
                    : 'bg-white text-black'
                  : light
                    ? 'text-black/60 hover:text-black'
                    : 'text-white/60 hover:text-white'
              )}
            >
              <span className="font-semibold">{d.id.toUpperCase()}</span>
              <span className="hidden sm:inline">{d.name}</span>
            </button>
          )
        })}
      </nav>

      {design === 'a' && (
        <DesignA {...props} full={full} onFull={(v) => setParams({ full: v ? '1' : null })} />
      )}
      {design === 'b' && <DesignB {...props} />}
      {design === 'c' && <DesignC {...props} />}
      {design === 'd' && <DesignD {...props} />}
      {design === 'e' && <DesignE {...props} />}
      {design === 'f' && <DesignF {...props} />}
      {design === 'g' && <DesignG {...props} />}

      {open !== null && design !== 'c' && (
        <Lightbox photos={photos} index={open} onClose={close} onStep={step} />
      )}
    </div>
  )
}
