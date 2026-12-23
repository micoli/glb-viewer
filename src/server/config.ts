import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import type { PluginOption, UserConfig } from 'vite'
import type { CatalogModel } from '../catalog.ts'
import { LOOKS, type LookName, type ViewerLook } from '../look.ts'
import { viewerPlugin } from './viewerPlugin.ts'

export interface GlbViewerOptions {
  // Folder of the Vite config, usually `import.meta.dirname`. The other paths start from the closest package.json above it.
  root: string
  modelsDir?: string
  title?: string
  port?: number
  look?: LookName | ViewerLook
  // Browser module whose default export is a `LoadModels`, for a project that prepares its models itself.
  loader?: string
  // Lists the models, when they are not simply every GLB of `modelsDir`.
  listModels?: () => CatalogModel[]
  // Turns a path requested under /glb/ into a file, relative to `modelsDir` or absolute.
  resolvePath?: (path: string) => string | undefined
  plugins?: PluginOption[]
}

export const findProjectDir = (from: string): string => {
  if (existsSync(resolve(from, 'package.json'))) return from
  const parent = dirname(from)
  if (parent === from) throw new Error('glb-viewer: no package.json above the viewer folder')
  return findProjectDir(parent)
}

export const glbViewer = (options: GlbViewerOptions): UserConfig => {
  const { root, modelsDir = 'public/models', title = 'GLB viewer', port = 5190, look = 'studio', loader, plugins = [] } = options
  const projectDir = findProjectDir(root)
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
  }
}
