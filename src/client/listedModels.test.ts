import { describe, expect, it } from 'vitest'
import { listedModels } from './listedModels.ts'

const catalog = ['diver', 'llama', 'spy'].map((key) => ({ key, modified: 0 }))
const keys = (query: string, selected: string[] = []) => listedModels(catalog, query, new Set(selected)).map(({ key }) => key)

describe('listedModels', () => {
  it('keeps the models matching the filter, ignoring case and spaces', () => {
    expect(keys(' LLA ')).toEqual(['llama'])
  })

  it('always keeps the selected models, in catalog order', () => {
    expect(keys('spy', ['diver'])).toEqual(['diver', 'spy'])
  })
})
