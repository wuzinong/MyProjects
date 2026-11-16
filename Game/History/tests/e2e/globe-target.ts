import { PerspectiveCamera, Vector3 } from 'three'

export function globeTarget(
  box: { x: number; y: number; width: number; height: number },
  longitude: number,
  latitude: number,
) {
  const camera = new PerspectiveCamera(39, box.width / box.height, 0.1, 100)
  camera.position.set(2.1, 1.4, 2.8)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const lng = (longitude * Math.PI) / 180
  const lat = (latitude * Math.PI) / 180
  const point = new Vector3(
    Math.cos(lat) * Math.sin(lng),
    Math.sin(lat),
    Math.cos(lat) * Math.cos(lng),
  )
    .multiplyScalar(1.008)
    .project(camera)
  return {
    x: box.x + ((point.x + 1) * box.width) / 2,
    y: box.y + ((1 - point.y) * box.height) / 2,
  }
}
