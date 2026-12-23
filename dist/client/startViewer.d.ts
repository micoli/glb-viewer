import type { ViewerLook } from '../look.ts';
import type { LoadModels } from './loadModels.ts';
export interface ViewerOptions {
    look: ViewerLook;
    loadModels: LoadModels;
}
export interface Viewer {
    refresh(): Promise<void>;
}
export declare function startViewer({ look, loadModels }: ViewerOptions): Viewer;
