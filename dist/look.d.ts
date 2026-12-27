export interface Lighting {
    background: number;
    sun: {
        color: number;
        intensity: number;
    };
    ambient?: {
        color: number;
        intensity: number;
    };
    hemisphere?: {
        sky: number;
        ground: number;
        intensity: number;
    };
    environment?: number;
}
export interface LightingSet {
    shadowed: Lighting;
    flat?: Lighting;
}
export interface ViewerLook {
    camera: 'isometric' | 'perspective';
    exposure?: number;
    ground: number;
    grid: [centre: number, lines: number];
    sunPosition: [x: number, y: number, z: number];
    gap: number;
    margin: number;
    lighting: LightingSet;
    alternate?: LightingSet & {
        label: string;
    };
}
export declare const LOOKS: {
    studio: ViewerLook;
    indoor: ViewerLook;
};
export type LookName = keyof typeof LOOKS;
