import type { MartoPhoto } from '@/data/martography'

export type Photo = MartoPhoto & { src: string }

export interface DesignProps {
  photos: Photo[]
  onOpen: (index: number) => void
}
