import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Instrument_Serif, JetBrains_Mono, Inter_Tight } from 'next/font/google'
import { martoPhotos } from '@/data/martography'
import { Portfolio } from './Portfolio'

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
const tight = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-tight' })

const TITLE = 'Martography · Photography by Martina'
const DESCRIPTION = 'Photo portfolio of Martina (@marto.graphy).'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    images: [{ url: `/martography/${martoPhotos[2].file}` }],
  },
}

export default function MartographyPage() {
  const photos = martoPhotos.map((p) => ({ ...p, src: `/martography/${p.file}` }))
  return (
    <div className={`${serif.variable} ${mono.variable} ${tight.variable}`}>
      <Suspense fallback={<div className="-mt-16 min-h-screen bg-[#f6f3ee]" />}>
        <Portfolio photos={photos} />
      </Suspense>
    </div>
  )
}
