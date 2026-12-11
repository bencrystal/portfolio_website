'use client'

import { martography } from '@/data/martography'
import { Stage, type StageCfg } from './Stage'
import type { DesignProps } from './types'

// Coverflow: tilted, overlapping, progressively dimmer neighbours.
const CFG: StageCfg = {
  scales: [1, 0.74, 0.58, 0.46],
  fade: [1, 1, 0.9, 0.6],
  bright: [1, 0.5, 0.38, 0.3],
  rot: 42,
  overlap: 0.42,
  gap: 24,
  depth: 90,
  reach: 3,
  heightVh: 0.5,
}

export function DesignE({ photos, onOpen, locked }: DesignProps) {
  return (
    <main className="flex h-[100svh] flex-col overflow-hidden pt-16">
      <header className="flex items-baseline justify-between px-5 pt-4 sm:px-10">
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
      <Stage photos={photos} onOpen={onOpen} locked={locked} cfg={CFG} dark glow />
    </main>
  )
}
