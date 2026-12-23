import { Box3, Vector3 } from 'three'
import { expect, test } from 'vitest'
import { gridLayout } from './gridLayout.ts'

const box = (minX: number, maxX: number) => new Box3(new Vector3(minX, 0, -1), new Vector3(maxX, 1, 1))

test('centres a single model whose origin is off centre', () => {
  expect(gridLayout([box(0, 4)], 1)).toEqual([{ x: -2, z: 0 }])
})

test('spaces the models by the widest one plus the gap', () => {
  expect(gridLayout([box(-1, 1), box(-2, 2)], 1)).toEqual([
    { x: -2.5, z: 0 },
    { x: 2.5, z: 0 },
  ])
})

test('places nothing without models', () => {
  expect(gridLayout([], 1)).toEqual([])
})
