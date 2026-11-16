import ConicPolygonGeometry from 'three-conic-polygon-geometry'
import { Vector3 } from 'three'
import type { Polygon, MultiPolygon } from 'geojson'
import { orientRings } from '../../domain/ring-winding'

export function coordinatesToPoint(
  longitude: number,
  latitude: number,
  radius = 1,
): Vector3 {
  const phi = ((90 - latitude) * Math.PI) / 180
  const theta = ((90 - longitude) * Math.PI) / 180
  return new Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

export function polygonParts(geometry: Polygon | MultiPolygon): number[][][][] {
  return geometry.type === 'Polygon'
    ? [geometry.coordinates]
    : geometry.coordinates
}

export function regionGeometry(coordinates: number[][][]) {
  // d3-geo expects clockwise outer rings, unlike RFC 7946 GeoJSON.
  const oriented = orientRings(coordinates, true)
  return new ConicPolygonGeometry(oriented, 1.006, 1.008, false, true, false, 2)
}

export function outlinePoints(ring: number[][]): Vector3[] {
  const points: Vector3[] = []
  for (let index = 1; index < ring.length; index++) {
    const start = coordinatesToPoint(ring[index - 1][0], ring[index - 1][1])
    const end = coordinatesToPoint(ring[index][0], ring[index][1])
    const steps = Math.max(1, Math.ceil(start.angleTo(end) / (Math.PI / 90)))
    for (let step = 0; step < steps; step++) {
      points.push(
        start
          .clone()
          .lerp(end, step / steps)
          .normalize()
          .multiplyScalar(1.011),
      )
    }
  }
  if (points.length) points.push(points[0].clone())
  return points
}

export function visibleRegionIds(
  hits: {
    distance: number
    point: Vector3
    object: { userData: Record<string, unknown> }
  }[],
  camera: Vector3,
) {
  const earthHit = hits.find((hit) => hit.object.userData.earth === true)
  return [
    ...new Set(
      hits
        .filter(
          (hit) =>
            typeof hit.object.userData.civilizationId === 'string' &&
            (!earthHit || hit.distance < earthHit.distance + 0.00001) &&
            hit.point.dot(camera.clone().sub(hit.point)) > 0,
        )
        .map((hit) => String(hit.object.userData.civilizationId)),
    ),
  ]
}
