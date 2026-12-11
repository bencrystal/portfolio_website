'use client'

import { useState } from 'react'
import { martography } from '@/data/martography'
import { Motes } from './Motes'
import { Stage, type StageCfg } from './Stage'
import type { DesignProps } from './types'

// Arc: coverflow bent into a wide U. Neighbours rise and lean in toward the
// focused photo.
const CFG: StageCfg = {
  scales: [1, 0.8, 0.64, 0.52],
  fade: [1, 1, 0.92, 0.7],
  bright: [1, 0.66, 0.5, 0.4],
  rot: 18,
  overlap: 0.26,
  gap: 20,
  depth: 60,
  reach: 3,
  heightVh: 0.4,
  lift: 20,
  roll: 8,
}

export function DesignG({ photos, onOpen, locked }: DesignProps) {
  const [focus, setFocus] = useState(0)
  return (
    <main className="relative flex h-[100svh] flex-col overflow-hidden pt-16">
      <Motes tint={photos[focus].color} />
      <header className="relative flex items-baseline justify-between px-5 pt-4 sm:px-10">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl">
          {martography.name}
        </h1>
        <a
          href={martography.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-white/50 hover:text-white"
        >
          {martography.instagramHandle} ↗
        </a>
      </header>
      <Stage
        photos={photos}
        onOpen={onOpen}
        locked={locked}
        cfg={CFG}
        dark
        glow
        onFocus={setFocus}
      />
    </main>
  )
}
