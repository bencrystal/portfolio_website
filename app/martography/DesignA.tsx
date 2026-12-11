'use client'

import { martography } from '@/data/martography'
import type { DesignProps } from './types'

const SERIF = 'font-[family-name:var(--font-serif)]'

// Placeholder copy for the "full site" preview; Martina should rewrite it.
const ABOUT =
  'Martina is a photographer working between New York City and North Carolina. Her pictures are made after dark: gelled light, quiet houses, empty roads, and the people who wander through them.'
const PRINT_PICKS = [2, 15, 12] // indexes into the photo list

export function DesignA({
  photos,
  onOpen,
  full,
  onFull,
}: DesignProps & { full: boolean; onFull: (v: boolean) => void }) {
  const contactHref = martography.email
    ? `mailto:${martography.email}`
    : martography.instagram

  return (
    <main>
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#8a8478]">
          {martography.tagline}
        </p>
        <h1 className={`${SERIF} mt-3 text-6xl tracking-tight sm:text-8xl`}>
          {martography.name}
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#5d584f]">
          <a
            href={martography.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            {martography.instagramHandle}
          </a>
          {full && (
            <>
              <a href="#about" className="underline-offset-4 hover:underline">About</a>
              <a href="#prints" className="underline-offset-4 hover:underline">Prints</a>
              <a href="#contact" className="underline-offset-4 hover:underline">Contact</a>
            </>
          )}
          <button
            type="button"
            role="switch"
            aria-checked={full}
            onClick={() => onFull(!full)}
            className="ml-auto flex items-center gap-2 text-xs text-[#8a8478] hover:text-[#1c1b19]"
          >
            <span>About · Prints · Contact</span>
            <span
              className={`relative h-5 w-9 rounded-full transition-colors ${full ? 'bg-[#1c1b19]' : 'bg-black/20'}`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${full ? 'left-[18px]' : 'left-0.5'}`}
              />
            </span>
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-3 sm:px-8">
        <div className="columns-2 gap-2 sm:gap-3 lg:columns-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => onOpen(i)}
              className="mb-2 block w-full cursor-zoom-in overflow-hidden bg-black/5 sm:mb-3"
              aria-label={`Open photo: ${p.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.title}
                width={p.w}
                height={p.h}
                loading={i < 6 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-auto w-full transition-opacity duration-300 hover:opacity-90"
              />
            </button>
          ))}
        </div>
      </section>

      {full && (
        <div className="mx-auto max-w-6xl space-y-24 px-5 pb-8 pt-28 sm:px-8">
          <section id="about" className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
            <h2 className="text-[11px] uppercase tracking-[0.4em] text-[#8a8478]">About</h2>
            <p className={`${SERIF} text-3xl leading-snug sm:text-4xl`}>{ABOUT}</p>
          </section>

          <section id="prints">
            <h2 className="text-[11px] uppercase tracking-[0.4em] text-[#8a8478]">Prints</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {PRINT_PICKS.map((i) => (
                <figure key={i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photos[i].src}
                    alt={photos[i].title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <figcaption className="mt-3 flex items-baseline justify-between text-sm">
                    <span className={`${SERIF} text-xl`}>{photos[i].title}</span>
                    <a
                      href={contactHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-[0.2em] text-[#5d584f] underline-offset-4 hover:underline"
                    >
                      Inquire
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#8a8478]">Sizes and pricing to come.</p>
          </section>

          <section id="contact" className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
            <h2 className="text-[11px] uppercase tracking-[0.4em] text-[#8a8478]">Contact</h2>
            <div className={`${SERIF} text-3xl sm:text-4xl`}>
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-black/20 underline-offset-8 hover:decoration-black"
              >
                {martography.email || martography.instagramHandle}
              </a>
              <p className="mt-3 text-base text-[#8a8478]">
                Commissions, collaborations, prints.
              </p>
            </div>
          </section>
        </div>
      )}

      <footer className="mt-24 border-t border-black/10 px-5 py-8 text-center text-xs text-[#8a8478]">
        © {new Date().getFullYear()} {martography.name}. All photographs are her own.
      </footer>
    </main>
  )
}
