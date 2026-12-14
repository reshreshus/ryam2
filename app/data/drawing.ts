/** Layer positions from docs/ryam-page/manifest.json (canvas 1928×2560). */
export const drawingCanvas = { width: 1928, height: 2560 } as const

export type DrawingLayer = {
  name: string
  file: string
  x: number
  y: number
  width: number
  height: number
  z: number
  /** Subtle ambient motion key; omit for static layers */
  motion?: 'rain' | 'float-slow' | 'float' | 'breathe'
  alt: string
}

/** Layers dropped when blending with the photo portrait. */
export const blendOmitLayers = [
  'background-sketch',
  'green-rain',
  'arm-left-raised',
  'arm-right-raised',
  'ruler-and-hand',
  'id-card',
  'figure-small',
] as const

/** Extra horizontal shift (% of canvas) to fan side layers outward in the blend. */
export const blendSpreadX: Record<string, number> = {
  'title-dawn': -7.5,
  'words-sex-love-power': -6.5,
  'arm-left-lower': -5,
  microphone: -4.5,
  'notes-love-death': 6.5,
}

export const drawingLayers: DrawingLayer[] = [
  {
    name: 'background-sketch',
    file: 'background-sketch.webp',
    x: 35,
    y: 0,
    width: 1870,
    height: 2509,
    z: 5,
    alt: 'Faint pencil sketch of the paper background',
  },
  {
    name: 'green-rain',
    file: 'green-rain.webp',
    x: 299,
    y: 0,
    width: 1118,
    height: 2459,
    z: 10,
    motion: 'rain',
    alt: 'Vertical green dotted rain falling through the drawing',
  },
  {
    name: 'title-dawn',
    file: 'title-dawn.webp',
    x: 75,
    y: 914,
    width: 468,
    height: 816,
    z: 30,
    alt: 'Hand-lettered vertical title reading RYAM',
  },
  {
    name: 'words-sex-love-power',
    file: 'words-sex-love-power.webp',
    x: 150,
    y: 1730,
    width: 467,
    height: 463,
    z: 31,
    alt: 'Handwritten words: sex, love, power',
  },
  {
    name: 'notes-love-death',
    file: 'notes-love-death.webp',
    x: 1266,
    y: 498,
    width: 515,
    height: 1392,
    z: 32,
    motion: 'float-slow',
    alt: 'Side notes with ankh, anima, love, and death',
  },
  {
    name: 'arm-left-lower',
    file: 'arm-left-lower.webp',
    x: 332,
    y: 1111,
    width: 386,
    height: 739,
    z: 40,
    motion: 'float',
    alt: 'Lower left arm holding a microphone',
  },
  {
    name: 'arm-left-raised',
    file: 'arm-left-raised.webp',
    x: 364,
    y: 590,
    width: 381,
    height: 482,
    z: 41,
    motion: 'breathe',
    alt: 'Raised left arm holding an ID card',
  },
  {
    name: 'arm-right-raised',
    file: 'arm-right-raised.webp',
    x: 1140,
    y: 520,
    width: 381,
    height: 523,
    z: 42,
    motion: 'breathe',
    alt: 'Raised right arm reaching toward the ruler',
  },
  {
    name: 'figure-large',
    file: 'figure-large.webp',
    x: 818,
    y: 810,
    width: 1063,
    height: 1030,
    z: 50,
    alt: 'Large multi-armed figure behind the portrait',
  },
  {
    name: 'figure-small',
    file: 'figure-small.webp',
    x: 649,
    y: 619,
    width: 573,
    height: 758,
    z: 60,
    motion: 'float-slow',
    alt: 'Central face with large almond eyes',
  },
  {
    name: 'torso-and-mask',
    file: 'torso-and-mask.webp',
    x: 522,
    y: 1645,
    width: 1297,
    height: 873,
    z: 70,
    alt: 'Lower torso with a nested figure and red mark',
  },
  {
    name: 'ruler-and-hand',
    file: 'ruler-and-hand.webp',
    x: 890,
    y: 0,
    width: 878,
    height: 922,
    z: 80,
    motion: 'float',
    alt: 'Hand holding a marked ruler or tablet',
  },
  {
    name: 'id-card',
    file: 'id-card.webp',
    x: 168,
    y: 312,
    width: 497,
    height: 393,
    z: 90,
    motion: 'float',
    alt: 'ID card sketch held in the raised left hand',
  },
  {
    name: 'microphone',
    file: 'microphone.webp',
    x: 328,
    y: 1742,
    width: 132,
    height: 166,
    z: 95,
    motion: 'breathe',
    alt: 'Microphone held in the lower left hand',
  },
]
