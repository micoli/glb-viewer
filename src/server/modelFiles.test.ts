import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { listModels, servedFile } from './modelFiles.ts'

let project: string
let modelsDir: string

beforeEach(() => {
  project = mkdtempSync(join(tmpdir(), 'glb-viewer-'))
  modelsDir = join(project, 'models')
  mkdirSync(join(modelsDir, 'props'), { recursive: true })
  mkdirSync(join(project, 'models-private'))
  for (const file of ['models/tree.glb', 'models/props/lamp.glb', 'models/notes.txt', 'models-private/secret.glb']) writeFileSync(join(project, file), 'x')
})

afterEach(() => rmSync(project, { recursive: true }))

test('lists every GLB with its folder', () => {
  expect(listModels(modelsDir).map(({ key }) => key)).toEqual(['props/lamp', 'tree'])
})

test('lists nothing when the folder is missing', () => {
  expect(listModels(join(project, 'missing'))).toEqual([])
})

test('serves a file of the models', () => {
  expect(servedFile(modelsDir, 'props/lamp.glb')).toBe(join(modelsDir, 'props/lamp.glb'))
})

test.each(['missing.glb', 'props', '', '../models-private/secret.glb'])('does not serve %j', (path) => {
  expect(servedFile(modelsDir, path)).toBeUndefined()
})

test('lets the project resolve a path, still inside the models', () => {
  expect(servedFile(modelsDir, 'lamp', (name) => `props/${name}.glb`)).toBe(join(modelsDir, 'props/lamp.glb'))
  expect(servedFile(modelsDir, 'secret', () => join(project, 'models-private/secret.glb'))).toBeUndefined()
})
