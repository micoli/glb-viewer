import type { Box3 } from 'three'

// Models sit on a square-ish grid of equal cells, each as wide as the biggest model. Gives the position of each one.
export const gridLayout = (boxes: readonly Box3[], gap: number): { x: number; z: number }[] => {
  const cell = Math.max(1, ...boxes.map(({ min, max }) => Math.max(max.x - min.x, max.z - min.z))) + gap
  const columns = Math.ceil(Math.sqrt(boxes.length))
  const rows = Math.ceil(boxes.length / columns)
  return boxes.map(({ min, max }, index) => ({
    x: ((index % columns) - (columns - 1) / 2) * cell - (min.x + max.x) / 2,
    z: (Math.floor(index / columns) - (rows - 1) / 2) * cell - (min.z + max.z) / 2,
  }))
}
