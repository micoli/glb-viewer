import { describe, expect, it } from 'vitest'
import { listedModels } from './listedModels.ts'
import { modelFilter } from './modelFilter.ts'

const catalog = ['diver', 'llama', 'spy'].map((key) => ({ key, modified: 0 }))
const keys = (query: string, selected: string[] = []) => listedModels(catalog, modelFilter(query), new Set(selected)).map(({ key }) => key)

describe('listedModels', () => {
  it('keeps the models matching the filter', () => {
    expect(keys('lla')).toEqual(['llama'])
  })

  it('always keeps the selected models, in catalog order', () => {
    expect(keys('spy', ['diver'])).toEqual(['diver', 'spy'])
  })
})
