import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { LoadModels } from './loadModels.ts'

export const modelUrl = (key: string, modified: number): string =>
  `/glb/${key.split('/').map(encodeURIComponent).join('/')}.glb?v=${modified}`

export const loadGltfModels: LoadModels = (models) => {
  const loader = new GLTFLoader()
  return Promise.all(
    models.map(async ({ key, modified }) => {
      const { scene, animations } = await loader.loadAsync(modelUrl(key, modified))
      return { object: scene, clips: animations }
    }),
  )
}
