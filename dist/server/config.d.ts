import type { PluginOption, UserConfig } from 'vite';
import type { CatalogModel } from '../catalog.ts';
import { type LookName, type ViewerLook } from '../look.ts';
export interface GlbViewerOptions {
    root: string;
    modelsDir?: string;
    title?: string;
    port?: number;
    look?: LookName | ViewerLook;
    loader?: string;
    listModels?: () => CatalogModel[];
    resolvePath?: (path: string) => string | undefined;
    plugins?: PluginOption[];
}
export declare const findProjectDir: (from: string) => string;
export declare const glbViewer: (options: GlbViewerOptions) => UserConfig;
