import type { AnimationClip, Object3D } from 'three'
import type { CatalogModel } from '../catalog.ts'

export interface LoadedModel {
  object: Object3D
  clips: readonly AnimationClip[]
}

// Returns one new object per model, in the same order. A model without the asked tone keeps its default one.
export type LoadModels = (models: CatalogModel[], tone: string | undefined) => Promise<LoadedModel[]>
