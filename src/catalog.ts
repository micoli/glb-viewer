export interface CatalogModel {
  key: string
  modified: number
  // Texture variants of the model; the first one is the default.
  tones?: string[]
}
