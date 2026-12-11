export interface MartoPhoto {
  /** File name inside /public/martography (e.g. 'sunset.jpg'). */
  file: string
  /** Working title (placeholder until Martina names the work). Also used as alt text. */
  title: string
  /** Pixel size, used for layout before the image loads. */
  w: number
  h: number
  /** Average color, used for placeholders and index swatches. */
  color: string
}

export const martography = {
  name: 'Martina',
  tagline: 'Photography · NYC / NC',
  instagram: 'https://www.instagram.com/marto.graphy/',
  instagramHandle: '@marto.graphy',
  // Add an email here to show a mailto link on the Contact section.
  email: '',
}

// Drop images into public/martography/ and list them here, in display order.
// TODO: swap these Instagram pulls (1440px) for her HQ originals, then run
// `magick identify` for w/h and add real titles.
export const martoPhotos: MartoPhoto[] = [
  { file: 'marto-01.jpg', title: 'Lighter', w: 1440, h: 1440, color: '#291b13' },
  { file: 'marto-02.jpg', title: 'Porch & Bicycle', w: 1440, h: 1440, color: '#221d18' },
  { file: 'marto-03.jpg', title: 'Greenhouse', w: 1440, h: 958, color: '#451820' },
  { file: 'marto-04.jpg', title: 'Chapel, Through the Window', w: 2048, h: 1364, color: '#727271' },
  { file: 'marto-05.jpg', title: 'Violin in the Woods', w: 1364, h: 908, color: '#232630' },
  { file: 'marto-06.jpg', title: 'Fisheye', w: 1506, h: 2008, color: '#4b464c' },
  { file: 'marto-07.jpg', title: 'Hilltop', w: 1080, h: 720, color: '#1a1e25' },
  { file: 'marto-08.jpg', title: 'Streetlight', w: 1440, h: 1919, color: '#12161f' },
  { file: 'marto-09.jpg', title: 'White Church', w: 1440, h: 960, color: '#62605c' },
  { file: 'marto-10.jpg', title: 'Brick Porch', w: 1440, h: 1920, color: '#32332e' },
  { file: 'marto-11.jpg', title: 'Fire Escape', w: 1347, h: 1796, color: '#342120' },
  { file: 'marto-12.jpg', title: 'Hillside', w: 1440, h: 960, color: '#242a2f' },
  { file: 'marto-13.jpg', title: 'Red Shed', w: 1411, h: 1763, color: '#4d0f0c' },
  { file: 'marto-14.jpg', title: 'Blossom House', w: 1440, h: 960, color: '#404a4c' },
  { file: 'marto-15.jpg', title: 'Handshake', w: 1440, h: 1800, color: '#181e1d' },
  { file: 'marto-16.jpg', title: 'Cross', w: 1440, h: 1800, color: '#464a3b' },
  { file: 'marto-17.jpg', title: 'Snow House', w: 1440, h: 1800, color: '#2f4d53' },
  { file: 'marto-18.jpg', title: 'Red Fence', w: 1440, h: 1800, color: '#364640' },
  { file: 'marto-19.jpg', title: 'Parking Lot', w: 1440, h: 960, color: '#252d39' },
  { file: 'marto-20.jpg', title: 'Long Driveway', w: 1440, h: 959, color: '#34342b' },
  { file: 'marto-21.jpg', title: 'Open Door', w: 1440, h: 959, color: '#1f160f' },
  { file: 'marto-22.jpg', title: 'Dashboard', w: 1440, h: 960, color: '#22110d' },
  { file: 'marto-23.jpg', title: 'Field Light', w: 1440, h: 960, color: '#19191c' },
  { file: 'marto-24.jpg', title: 'Loading Dock', w: 1440, h: 1800, color: '#3a3a3b' },
]
