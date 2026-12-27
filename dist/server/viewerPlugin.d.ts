import type { Plugin } from 'vite';
import type { CatalogModel } from '../catalog.ts';
import type { ViewerLook } from '../look.ts';
export interface ViewerPluginOptions {
    title: string;
    modelsDir: string;
    look: ViewerLook;
    loader?: string;
    listModels?: () => CatalogModel[];
    resolvePath?: (path: string) => string | undefined;
}
export declare const viewerPlugin: (options: ViewerPluginOptions) => Plugin;
