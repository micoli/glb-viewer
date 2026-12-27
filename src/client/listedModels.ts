import type { CatalogModel } from '../catalog.ts'
import type { ModelFilter } from './modelFilter.ts'

export function listedModels(catalog: CatalogModel[], filter: ModelFilter, selected: ReadonlySet<string>): CatalogModel[] {
  return catalog.filter(({ key }) => selected.has(key) || filter.matches(key))
}
