import { describe, expect, it } from 'vitest'
import { panelSize } from './panelSize.ts'

describe('panelSize', () => {
  it('keeps the size within its limits', () => {
    expect(panelSize('models', 100, 1000)).toBe(180)
    expect(panelSize('models', 300, 1000)).toBe(300)
    expect(panelSize('models', 900, 1000)).toBe(600)
  })

  it('closes a panel dragged to the border', () => {
    expect(panelSize('models', 50, 1000)).toBeUndefined()
    expect(panelSize('controls', 10, 800)).toBeUndefined()
  })
})
