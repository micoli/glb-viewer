import { existsSync, readdirSync, statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import type { CatalogModel } from '../catalog.ts'

export const isInside = (directory: string, file: string): boolean => file.startsWith(directory + sep)

export const listModels = (modelsDir: string): CatalogModel[] => {
  if (!existsSync(modelsDir)) return []
  return readdirSync(modelsDir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.glb'))
    .sort()
    .map((file) => ({
      key: file.slice(0, -'.glb'.length).replaceAll(sep, '/'),
      modified: statSync(resolve(modelsDir, file)).mtimeMs,
    }))
}

// The file behind a path under /glb/, unless it is missing or outside the models.
export const servedFile = (modelsDir: string, path: string, resolvePath?: (path: string) => string | undefined): string | undefined => {
  const target = resolvePath ? resolvePath(path) : path
  if (!target) return undefined
  const file = resolve(modelsDir, target)
  if (!isInside(modelsDir, file) || !statSync(file, { throwIfNoEntry: false })?.isFile()) return undefined
  return file
}
