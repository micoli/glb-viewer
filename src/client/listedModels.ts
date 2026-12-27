import type { CatalogModel } from '../catalog.ts'

export function listedModels(catalog: CatalogModel[], query: string, selected: ReadonlySet<string>): CatalogModel[] {
  const needle = query.trim().toLowerCase()
  return catalog.filter(({ key }) => selected.has(key) || key.toLowerCase().includes(needle))
}
