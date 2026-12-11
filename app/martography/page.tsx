import type { Metadata } from 'next'
import { martography, martoPhotos } from '@/data/martography'
import { Gallery } from './Gallery'

const TITLE = 'Martography · Photography by Martina'
const DESCRIPTION = 'Photo portfolio of Martina (@marto.graphy).'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    images: martoPhotos[0] ? [{ url: `/martography/${martoPhotos[0].file}` }] : undefined,
  },
}

export default function MartographyPage() {
  const photos = martoPhotos.map((p) => ({ ...p, src: `/martography/${p.file}` }))

  return (
    // The root layout pads for Ben's header, which is hidden on this page.
    <main className="-mt-16 min-h-screen bg-[#f6f3ee] text-[#1c1b19]">
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#8a8478]">
          {martography.tagline}
        </p>
        <h1 className="mt-3 text-5xl font-light tracking-tight sm:text-7xl">
          {martography.name}
        </h1>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5d584f]">
          <a
            href={martography.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            {martography.instagramHandle}
          </a>
          {martography.email && (
            <a
              href={`mailto:${martography.email}`}
              className="underline-offset-4 hover:underline"
            >
              {martography.email}
            </a>
          )}
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-3 pb-24 sm:px-8">
        {photos.length > 0 ? (
          <Gallery photos={photos} />
        ) : (
          <p className="px-2 py-24 text-center text-sm uppercase tracking-[0.3em] text-[#8a8478]">
            New work coming soon
          </p>
        )}
      </section>

      <footer className="border-t border-black/10 px-5 py-8 text-center text-xs text-[#8a8478]">
        © {new Date().getFullYear()} {martography.name}. All photographs are her own.
      </footer>
    </main>
  )
}
