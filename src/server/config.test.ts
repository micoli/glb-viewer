import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer, type ViteDevServer } from 'vite'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { findProjectDir, glbViewer } from './config.ts'

let project: string
let server: ViteDevServer
let url: string

beforeAll(async () => {
  project = realpathSync(mkdtempSync(join(tmpdir(), 'glb-viewer-')))
  const root = join(project, 'tools/glb-viewer')
  mkdirSync(root, { recursive: true })
  mkdirSync(join(project, 'public/models'), { recursive: true })
  writeFileSync(join(project, 'package.json'), '{}')
  writeFileSync(join(project, 'public/models/tree.glb'), 'glb content')
  const config = glbViewer({ root, title: 'My models' })
  server = await createServer({
    ...config,
    configFile: false,
    logLevel: 'silent',
    optimizeDeps: { noDiscovery: true },
    server: { ...config.server, port: 0, strictPort: false },
  })
  await server.listen()
  url = server.resolvedUrls!.local[0]!
})

afterAll(async () => {
  await server.close()
  rmSync(project, { recursive: true })
})

test('finds the project above the viewer folder', () => {
  expect(findProjectDir(join(project, 'tools/glb-viewer'))).toBe(project)
})

test('serves the page', async () => {
  const page = await (await fetch(url)).text()
  expect(page).toContain('<title>My models</title>')
  expect(page).toContain('/@id/virtual:glb-viewer')
})

test('serves the catalog and the models', async () => {
  const catalog = await (await fetch(`${url}api/models`)).json()
  expect(catalog).toEqual([{ key: 'tree', modified: expect.any(Number) }])
  const model = await fetch(`${url}glb/tree.glb?v=1`)
  expect(model.headers.get('content-type')).toBe('model/gltf-binary')
  expect(await model.text()).toBe('glb content')
  expect((await fetch(`${url}glb/missing.glb`)).status).toBe(404)
})
