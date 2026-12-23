import * as THREE from 'three'

const trianglesOf = (object: THREE.Object3D): number => {
  let triangles = 0
  object.traverse((node) => {
    const mesh = node as THREE.Mesh
    if (!mesh.isMesh) return
    triangles += (mesh.geometry.index?.count ?? mesh.geometry.attributes.position!.count) / 3
  })
  return triangles
}

export const describeModel = (key: string, object: THREE.Object3D): string => {
  const size = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3())
  return `${key}: ${trianglesOf(object)} tris, ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}`
}
