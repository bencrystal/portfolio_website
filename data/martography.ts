export interface MartoPhoto {
  /** File name inside /public/martography (e.g. 'sunset.jpg'). */
  file: string
  alt: string
  /** Optional short caption shown in the lightbox. */
  caption?: string
}

export const martography = {
  name: 'Martina',
  tagline: 'Photography',
  instagram: 'https://www.instagram.com/marto.graphy/',
  instagramHandle: '@marto.graphy',
  // Add an email here to show a "Get in touch" link.
  email: '',
}

// Drop images into public/martography/ and list them here, in display order.
// TODO: swap these Instagram pulls (1440px) for her HQ originals.
export const martoPhotos: MartoPhoto[] = [
  { file: 'marto-01.jpg', alt: 'Photograph by Martina (1)' },
  { file: 'marto-02.jpg', alt: 'Photograph by Martina (2)' },
  { file: 'marto-03.jpg', alt: 'Photograph by Martina (3)' },
  { file: 'marto-04.jpg', alt: 'Photograph by Martina (4)' },
  { file: 'marto-05.jpg', alt: 'Photograph by Martina (5)' },
  { file: 'marto-06.jpg', alt: 'Photograph by Martina (6)' },
  { file: 'marto-07.jpg', alt: 'Photograph by Martina (7)' },
  { file: 'marto-08.jpg', alt: 'Photograph by Martina (8)' },
  { file: 'marto-09.jpg', alt: 'Photograph by Martina (9)' },
  { file: 'marto-10.jpg', alt: 'Photograph by Martina (10)' },
  { file: 'marto-11.jpg', alt: 'Photograph by Martina (11)' },
  { file: 'marto-12.jpg', alt: 'Photograph by Martina (12)' },
  { file: 'marto-13.jpg', alt: 'Photograph by Martina (13)' },
  { file: 'marto-14.jpg', alt: 'Photograph by Martina (14)' },
  { file: 'marto-15.jpg', alt: 'Photograph by Martina (15)' },
  { file: 'marto-16.jpg', alt: 'Photograph by Martina (16)' },
  { file: 'marto-17.jpg', alt: 'Photograph by Martina (17)' },
  { file: 'marto-18.jpg', alt: 'Photograph by Martina (18)' },
  { file: 'marto-19.jpg', alt: 'Photograph by Martina (19)' },
  { file: 'marto-20.jpg', alt: 'Photograph by Martina (20)' },
  { file: 'marto-21.jpg', alt: 'Photograph by Martina (21)' },
  { file: 'marto-22.jpg', alt: 'Photograph by Martina (22)' },
  { file: 'marto-23.jpg', alt: 'Photograph by Martina (23)' },
  { file: 'marto-24.jpg', alt: 'Photograph by Martina (24)' },
]
