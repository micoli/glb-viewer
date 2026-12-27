import type { AnimationClip, Object3D } from 'three';
import type { CatalogModel } from '../catalog.ts';
export interface LoadedModel {
    object: Object3D;
    clips: readonly AnimationClip[];
}
export type LoadModels = (models: CatalogModel[], tone: string | undefined) => Promise<LoadedModel[]>;
