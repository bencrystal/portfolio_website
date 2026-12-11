'use client'

import { martography } from '@/data/martography'
import { Stage, type StageCfg } from './Stage'
import type { DesignProps } from './types'

// Peek: flat, near-equal neighbours with a hairline gap, so the work either
// side of the focus stays almost as present as the focus itself.
const CFG: StageCfg = {
  scales: [1, 0.84, 0.7],
  fade: [1, 0.9, 0.45],
  bright: [1, 1, 1],
  rot: 0,
  overlap: 0,
  gap: 14,
  depth: 0,
  reach: 2,
  heightVh: 0.5,
}

export function DesignF({ photos, onOpen, locked }: DesignProps) {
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
          className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-black/50 hover:text-black"
        >
          {martography.instagramHandle} ↗
        </a>
      </header>
      <Stage photos={photos} onOpen={onOpen} locked={locked} cfg={CFG} dark={false} minimap />
    </main>
  )
}
