import { readFileSync } from 'node:fs'
import { extname } from 'node:path'
import type { Plugin } from 'vite'
import type { CatalogModel } from '../catalog.ts'
import type { ViewerLook } from '../look.ts'
import { isInside, listModels, servedFile } from './modelFiles.ts'
import { renderPage } from './page.ts'

const ENTRY = 'virtual:glb-viewer'
const RESOLVED_ENTRY = `\0${ENTRY}`
const MODELS_CHANGED = 'glb-viewer:models-changed'
const RELOAD_DELAY_MS = 200
const CONTENT_TYPES: Record<string, string> = {
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

export interface ViewerPluginOptions {
  title: string
  modelsDir: string
  look: ViewerLook
  loader?: string
  listModels?: () => CatalogModel[]
  resolvePath?: (path: string) => string | undefined
}

const entryModule = ({ look, loader }: ViewerPluginOptions): string => `
import '@micoli/glb-viewer/styles.css'
import { loadGltfModels, startViewer } from '@micoli/glb-viewer/client'
${loader ? `import loadModels from ${JSON.stringify(loader)}` : 'const loadModels = loadGltfModels'}
const viewer = startViewer({ look: ${JSON.stringify(look)}, loadModels })
import.meta.hot?.on(${JSON.stringify(MODELS_CHANGED)}, () => viewer.refresh())
`

// Serves the page and the models, and tells the page when a model or a texture is written, so an export shows up at once.
export const viewerPlugin = (options: ViewerPluginOptions): Plugin => ({
  name: 'glb-viewer',
  resolveId: (id) => (id === ENTRY ? RESOLVED_ENTRY : undefined),
  load: (id) => (id === RESOLVED_ENTRY ? entryModule(options) : undefined),
  configureServer(server) {
    const { modelsDir, title } = options
    server.middlewares.use('/api/models', (_req, res) => {
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(options.listModels?.() ?? listModels(modelsDir)))
    })
    server.middlewares.use('/glb/', (req, res, next) => {
      const path = decodeURIComponent((req.url ?? '').split('?')[0]!).replace(/^\//, '')
      const file = servedFile(modelsDir, path, options.resolvePath)
      if (!file) {
        res.statusCode = 404
        res.end()
        return
      }
      try {
        const content = readFileSync(file)
        res.setHeader('Content-Type', CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream')
        res.setHeader('Cache-Control', 'no-store')
        res.end(content)
      } catch (error) {
        next(error)
      }
    })
    server.middlewares.use((req, res, next) => {
      const path = (req.url ?? '').split('?')[0]
      if (path !== '/' && path !== '/index.html') return next()
      server
        .transformIndexHtml('/', renderPage(title, `/@id/${ENTRY}`))
        .then((html) => {
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        })
        .catch(next)
    })
    server.watcher.add(modelsDir)
    let timer: ReturnType<typeof setTimeout> | undefined
    const announce = (file: string) => {
      if (!isInside(modelsDir, file) || !(extname(file).toLowerCase() in CONTENT_TYPES)) return
      clearTimeout(timer)
      timer = setTimeout(() => server.ws.send({ type: 'custom', event: MODELS_CHANGED }), RELOAD_DELAY_MS)
    }
    for (const event of ['add', 'change', 'unlink'] as const) server.watcher.on(event, announce)
  },
})
