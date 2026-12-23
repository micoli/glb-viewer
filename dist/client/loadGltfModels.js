import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
export const modelUrl = (key, modified) => `/glb/${key.split('/').map(encodeURIComponent).join('/')}.glb?v=${modified}`;
export const loadGltfModels = (models) => {
    const loader = new GLTFLoader();
    return Promise.all(models.map(async ({ key, modified }) => {
        const { scene, animations } = await loader.loadAsync(modelUrl(key, modified));
        return { object: scene, clips: animations };
    }));
};
