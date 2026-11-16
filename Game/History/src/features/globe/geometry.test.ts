import { describe, expect, it } from 'vitest'
import { Raycaster, Mesh, MeshBasicMaterial, Vector3 } from 'three'
import {
  coordinatesToPoint,
  outlinePoints,
  polygonParts,
  regionGeometry,
  visibleRegionIds,
} from './geometry'

describe('spherical regions', () => {
  it('keeps tessellated vertices on the surface and preserves a hole', () => {
    const geometry = regionGeometry([
      [
        [-10, -10],
        [10, -10],
        [10, 10],
        [-10, 10],
        [-10, -10],
      ],
      [
        [-3, -3],
        [-3, 3],
        [3, 3],
        [3, -3],
        [-3, -3],
      ],
    ])
    const positions = geometry.getAttribute('position')
    for (let i = 0; i < positions.count; i++) {
      expect(
        new Vector3().fromBufferAttribute(positions, i).length(),
      ).toBeCloseTo(1.008, 4)
    }
    const material = new MeshBasicMaterial()
    const mesh = new Mesh(geometry, material)
    mesh.updateMatrixWorld()
    const point = coordinatesToPoint(0, 0)
    const ray = new Raycaster(
      point.clone().multiplyScalar(3),
      point.clone().negate(),
    )
    expect(ray.intersectObject(mesh)).toHaveLength(0)
    const filled = coordinatesToPoint(7, 0)
    ray.set(filled.clone().multiplyScalar(3), filled.clone().negate())
    expect(ray.intersectObject(mesh).length).toBeGreaterThan(0)
    geometry.dispose()
    material.dispose()
  })
  it('densifies high-latitude outlines without entering the sphere', () => {
    const points = outlinePoints([
      [160, 65],
      [179, 65],
      [179, 80],
      [160, 80],
      [160, 65],
    ])
    expect(points.length).toBeGreaterThan(5)
    points.forEach((point) => expect(point.length()).toBeCloseTo(1.011))
  })
  it('deduplicates overlapping regions and excludes occluded and back-facing hits', () => {
    const front = new Vector3(0, 0, 1)
    const hit = (id: string, distance: number, point = front) => ({
      distance,
      point,
      object: { userData: { civilizationId: id } },
    })
    expect(
      visibleRegionIds(
        [
          hit('a', 1.99),
          hit('a', 1.99),
          hit('b', 1.995),
          { distance: 2, point: front, object: { userData: { earth: true } } },
          hit('hidden', 3),
          hit('back', 1.98, front.clone().negate()),
        ],
        new Vector3(0, 0, 3),
      ),
    ).toEqual(['a', 'b'])
  })
  it('renders split antimeridian MultiPolygons on the correct side of the earth', () => {
    const parts = polygonParts({
      type: 'MultiPolygon',
      coordinates: [
        [
          [
            [170, 65],
            [180, 65],
            [180, 80],
            [170, 80],
            [170, 65],
          ],
        ],
        [
          [
            [-180, 65],
            [-170, 65],
            [-170, 80],
            [-180, 80],
            [-180, 65],
          ],
        ],
      ],
    })
    expect(parts).toHaveLength(2)
    for (const part of parts) {
      const geometry = regionGeometry(part)
      const positions = geometry.getAttribute('position')
      expect(positions.count).toBeGreaterThan(3)
      for (let index = 0; index < positions.count; index++) {
        const point = new Vector3().fromBufferAttribute(positions, index)
        expect(point.y).toBeGreaterThan(0.89)
        expect(point.z).toBeLessThan(0)
      }
      geometry.dispose()
    }
  })
})
