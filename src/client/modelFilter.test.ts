import { describe, expect, it } from 'vitest'
import { modelFilter } from './modelFilter.ts'

describe('modelFilter', () => {
  it('reads the query as a regular expression, ignoring case', () => {
    const filter = modelFilter('^SPY|er$')
    expect(['spy', 'diver', 'llama'].filter(filter.matches)).toEqual(['spy', 'diver'])
    expect(filter.valid).toBe(true)
  })

  it('reads an invalid expression as plain text', () => {
    const filter = modelFilter('(1')
    expect(filter.valid).toBe(false)
    expect(filter.matches('car(1)')).toBe(true)
  })

  it('matches everything when empty', () => {
    expect(modelFilter('').matches('spy')).toBe(true)
  })
})
