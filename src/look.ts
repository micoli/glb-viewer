export interface Lighting {
  background: number
  sun: { color: number; intensity: number }
  ambient?: { color: number; intensity: number }
  hemisphere?: { sky: number; ground: number; intensity: number }
  // Intensity of the neutral room the models reflect.
  environment?: number
}

export interface LightingSet {
  shadowed: Lighting
  // Used when shadows are off; `shadowed` when absent.
  flat?: Lighting
}

// Plain data only: the look travels from the Vite config to the page as JSON.
export interface ViewerLook {
  camera: 'isometric' | 'perspective'
  // Exposure of the neutral tone mapping; no tone mapping when absent.
  exposure?: number
  ground: number
  grid: [centre: number, lines: number]
  sunPosition: [x: number, y: number, z: number]
  // Distance between two models, and between the models and the edge of the ground, in metres.
  gap: number
  margin: number
  lighting: LightingSet
  // A second lighting behind its own checkbox.
  alternate?: LightingSet & { label: string }
}

const studio: ViewerLook = {
  camera: 'perspective',
  exposure: 1,
  ground: 0x7d9a62,
  grid: [0x4d5d3c, 0x6a8350],
  sunPosition: [-4, 8, 3],
  gap: 1.2,
  margin: 4,
  lighting: { shadowed: { background: 0x9fb4c8, sun: { color: 0xffffff, intensity: 2.2 }, environment: 0.4 } },
}

const indoor: ViewerLook = {
  camera: 'isometric',
  ground: 0x7a4e33,
  grid: [0x3a2416, 0x5a3a26],
  sunPosition: [-20, 40, 10],
  gap: 1.5,
  margin: 6,
  lighting: {
    shadowed: { background: 0x0b0714, sun: { color: 0xfff1d6, intensity: 1.6 }, ambient: { color: 0xffffff, intensity: 1.1 } },
  },
  alternate: {
    label: 'Shadowed',
    shadowed: { background: 0x050309, sun: { color: 0xfff1d6, intensity: 0.3 }, ambient: { color: 0xffffff, intensity: 0.2 } },
  },
}

export const LOOKS = { studio, indoor }

export type LookName = keyof typeof LOOKS
