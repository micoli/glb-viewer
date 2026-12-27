import type { CatalogModel } from '../catalog.ts';
import type { ModelFilter } from './modelFilter.ts';
export declare function listedModels(catalog: CatalogModel[], filter: ModelFilter, selected: ReadonlySet<string>): CatalogModel[];
