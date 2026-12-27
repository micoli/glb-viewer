import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
export interface ViewCamera {
    readonly camera: THREE.Camera;
    readonly minRadius: number;
    readonly pivotsOnGround: boolean;
    frame(controls: OrbitControls, centre: THREE.Vector3, radius: number): void;
    resize(width: number, height: number, radius: number): void;
}
export declare const createViewCamera: (kind: 'isometric' | 'perspective') => ViewCamera;
