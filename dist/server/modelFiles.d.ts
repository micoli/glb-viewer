import type { CatalogModel } from '../catalog.ts';
export declare const isInside: (directory: string, file: string) => boolean;
export declare const listModels: (modelsDir: string) => CatalogModel[];
export declare const servedFile: (modelsDir: string, path: string, resolvePath?: (path: string) => string | undefined) => string | undefined;
