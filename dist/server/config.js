import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { LOOKS } from '../look.js';
import { viewerPlugin } from './viewerPlugin.js';
export const findProjectDir = (from) => {
    if (existsSync(resolve(from, 'package.json')))
        return from;
    const parent = dirname(from);
    if (parent === from)
        throw new Error('glb-viewer: no package.json above the viewer folder');
    return findProjectDir(parent);
};
export const glbViewer = (options) => {
    const { root, modelsDir = 'public/models', title = 'GLB viewer', port = 5190, look = 'studio', loader, plugins = [] } = options;
    const projectDir = findProjectDir(root);
    return {
        root,
        publicDir: false,
        cacheDir: resolve(projectDir, 'node_modules/.vite-glb-viewer'),
        plugins: [
            viewerPlugin({
                title,
                modelsDir: resolve(projectDir, modelsDir),
                look: typeof look === 'string' ? LOOKS[look] : look,
                loader: loader && resolve(projectDir, loader),
                listModels: options.listModels,
                resolvePath: options.resolvePath,
            }),
            ...plugins,
        ],
        resolve: { dedupe: ['three'] },
        optimizeDeps: {
            entries: loader ? [resolve(projectDir, loader)] : [],
            exclude: ['@micoli/glb-viewer'],
            include: [
                'three',
                'three/examples/jsm/controls/OrbitControls.js',
                'three/examples/jsm/environments/RoomEnvironment.js',
                'three/examples/jsm/loaders/GLTFLoader.js',
            ],
        },
        server: { host: 'localhost', port, strictPort: true, fs: { allow: [projectDir] } },
    };
};
