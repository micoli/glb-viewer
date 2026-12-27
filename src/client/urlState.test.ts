import { describe, expect, it } from 'vitest'
import { readUrlState, writeUrlState } from './urlState.ts'

describe('urlState', () => {
  it('reads back the filter and the selection it wrote', () => {
    const state = { filter: '^(spy|diver)-\\d+&#', selected: new Set(['props/lamp', 'a,b']) }
    expect(readUrlState(writeUrlState('http://localhost:5190/', state))).toEqual(state)
  })

  it('drops an empty filter', () => {
    expect(writeUrlState('http://localhost:5190/?filter=spy', { filter: '', selected: new Set(['spy']) })).toBe('http://localhost:5190/#spy')
  })
})
