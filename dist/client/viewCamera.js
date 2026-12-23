import * as THREE from 'three';
const ISO_PITCH = Math.atan(1 / Math.SQRT2);
const ISO_YAW = Math.PI / 4;
const ISO_DISTANCE = 100;
const isometricCamera = () => {
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -500, 500);
    return {
        camera,
        minRadius: 2,
        pivotsOnGround: true,
        frame(controls, centre, radius) {
            controls.target.set(centre.x, Math.min(1, radius / 4), centre.z);
            camera.position.set(Math.sin(ISO_YAW) * Math.cos(ISO_PITCH) * ISO_DISTANCE + centre.x, Math.sin(ISO_PITCH) * ISO_DISTANCE + controls.target.y, Math.cos(ISO_YAW) * Math.cos(ISO_PITCH) * ISO_DISTANCE + centre.z);
            camera.zoom = 1;
        },
        resize(width, height, radius) {
            const half = radius * 1.4;
            const aspect = width / height;
            camera.left = -half * Math.max(1, aspect);
            camera.right = half * Math.max(1, aspect);
            camera.top = half / Math.min(1, aspect);
            camera.bottom = -half / Math.min(1, aspect);
            camera.updateProjectionMatrix();
        },
    };
};
const perspectiveCamera = () => {
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 500);
    return {
        camera,
        minRadius: 1,
        pivotsOnGround: false,
        frame(controls, centre, radius) {
            const distance = (radius * 1.3) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            controls.target.copy(centre);
            camera.position.set(centre.x, centre.y + distance * 0.25, centre.z + distance);
        },
        resize(width, height) {
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        },
    };
};
export const createViewCamera = (kind) => kind === 'isometric' ? isometricCamera() : perspectiveCamera();
