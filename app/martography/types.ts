import type { MartoPhoto } from '@/data/martography'

export type Photo = MartoPhoto & { src: string }

export interface DesignProps {
  photos: Photo[]
  onOpen: (index: number) => void
  /** True while the lightbox is open, so designs can ignore keyboard input. */
  locked: boolean
}
