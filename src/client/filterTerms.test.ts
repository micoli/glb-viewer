import { describe, expect, it } from 'vitest'
import { addTerms, removeTerms, selectedKeys } from './filterTerms.ts'

const keys = ['armoured', 'armoured-2020s', 'bamboo', 'llama', 'v1.5']

describe('filterTerms', () => {
  it('selects the models named exactly, not those only matched', () => {
    expect([...selectedKeys('lla|armoured|bamboo', keys)]).toEqual(['armoured', 'bamboo'])
  })

  it('ignores names inside a group or a class', () => {
    expect(selectedKeys('^(bamboo|llama)$|[|llama|]', keys).size).toBe(0)
  })

  it('adds a name once, escaped', () => {
    const query = addTerms('lla|bamboo', ['bamboo', 'v1.5'])
    expect(query).toBe('lla|bamboo|v1\\.5')
    expect([...selectedKeys(query, keys)]).toEqual(['bamboo', 'v1.5'])
  })

  it('removes a name and keeps the other terms', () => {
    expect(removeTerms('lla|armoured|^(a|b)$', ['armoured'])).toBe('lla|^(a|b)$')
  })
})
