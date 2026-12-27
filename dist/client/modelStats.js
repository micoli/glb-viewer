import * as THREE from 'three';
const trianglesOf = (object) => {
    let triangles = 0;
    object.traverse((node) => {
        const mesh = node;
        if (!mesh.isMesh)
            return;
        triangles += (mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count) / 3;
    });
    return triangles;
};
export const describeModel = (key, object) => {
    const size = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3());
    return `${key}: ${trianglesOf(object)} tris, ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}`;
};
