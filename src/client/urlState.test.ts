import { describe, expect, it } from 'vitest'
import { readFilter, writeFilter } from './urlState.ts'

describe('urlState', () => {
  it('reads back the filter it wrote', () => {
    const filter = '^(spy|diver)-\\d+&#%7C'
    expect(readFilter(writeFilter('http://localhost:5190/', filter))).toBe(filter)
  })

  it('keeps the alternatives readable and drops the hash', () => {
    expect(writeFilter('http://localhost:5190/#spy', 'lla|bamboo')).toBe('http://localhost:5190/?filter=lla|bamboo')
  })

  it('drops an empty filter', () => {
    expect(writeFilter('http://localhost:5190/?filter=spy', '')).toBe('http://localhost:5190/')
  })
})
