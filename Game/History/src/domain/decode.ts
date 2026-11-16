import type {
  Atlas,
  Chapter,
  HistoricalRange,
  HistoryEvent,
  RegionProperties,
  Regions,
  Text,
} from './types'
import type { Feature, MultiPolygon, Polygon } from 'geojson'
import { intersects, validRange } from './time'

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Expected an object')
  return value as Record<string, unknown>
}
function string(value: unknown): string {
  if (typeof value !== 'string' || !value.trim())
    throw new Error('Expected nonempty text')
  return value
}
function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new Error('Expected an array')
  return value
}
function text(value: unknown): Text {
  const raw = record(value)
  return { zh: string(raw.zh), en: string(raw.en) }
}
function date(value: unknown): HistoricalRange {
  const raw = record(value)
  if (typeof raw.start !== 'number' || typeof raw.end !== 'number')
    throw new Error('Invalid dates')
  const range = {
    start: raw.start,
    end: raw.end,
    approximate: raw.approximate === true,
  }
  if (!validRange(range)) throw new Error('Invalid historical range')
  return range
}
export function decodeChapter(
  value: unknown,
  snapshotId: string,
  atlas: Atlas,
): Chapter {
  const raw = record(value)
  if (raw.snapshotId !== snapshotId) throw new Error('Unexpected chapter')
  const events: HistoryEvent[] = list(raw.events).map((item) => {
    const event = record(item)
    return {
      id: string(event.id),
      civilizationId: string(event.civilizationId),
      date: date(event.date),
      title: text(event.title),
      summary: text(event.summary),
      sourceIds: list(event.sourceIds).map(string),
    }
  })
  const snapshot = atlas.snapshots.find((item) => item.id === snapshotId)
  if (!snapshot) throw new Error('Unknown snapshot')
  const expected = new Map(
    atlas.search
      .filter((item) => item.snapshotId === snapshotId && item.eventId)
      .map((item) => [item.eventId, item.civilizationId]),
  )
  if (
    new Set(events.map((item) => item.id)).size !== events.length ||
    events.length !== expected.size
  )
    throw new Error('Mismatched event index')
  for (const event of events) {
    if (
      expected.get(event.id) !== event.civilizationId ||
      !snapshot.presences.some(
        (item) => item.civilizationId === event.civilizationId,
      ) ||
      !intersects(event.date, snapshot.period)
    )
      throw new Error('Event does not belong to this slice')
    if (
      !event.sourceIds.length ||
      event.sourceIds.some(
        (id) => !atlas.sources.some((source) => source.id === id),
      )
    )
      throw new Error('Unknown event source')
  }
  return { snapshotId, events }
}
function polygon(value: unknown): number[][][] {
  const rings = list(value).map((ring) =>
    list(ring).map((point) => {
      const coordinates = list(point)
      const [longitude, latitude] = coordinates
      if (
        typeof longitude !== 'number' ||
        typeof latitude !== 'number' ||
        !Number.isFinite(longitude) ||
        !Number.isFinite(latitude) ||
        Math.abs(longitude) > 180 ||
        Math.abs(latitude) > 90
      )
        throw new Error('Invalid coordinates')
      return [longitude, latitude]
    }),
  )
  if (
    !rings.length ||
    rings.some(
      (ring) =>
        ring.length < 4 ||
        ring[0][0] !== ring.at(-1)![0] ||
        ring[0][1] !== ring.at(-1)![1],
    )
  )
    throw new Error('Unclosed polygon')
  for (const ring of rings) {
    if (
      ring.some(
        (point, index) =>
          index > 0 && Math.abs(point[0] - ring[index - 1][0]) > 180,
      )
    )
      throw new Error('Region must be split at the antimeridian')
  }
  return rings
}
export function decodeRegions(
  value: unknown,
  snapshotId: string,
  atlas: Atlas,
): Regions {
  const raw = record(value)
  if (raw.type !== 'FeatureCollection')
    throw new Error('Expected GeoJSON features')
  const features: Feature<Polygon | MultiPolygon, RegionProperties>[] = list(
    raw.features,
  ).map((item) => {
    const feature = record(item)
    const geometry = record(feature.geometry)
    const properties = record(feature.properties)
    if (
      feature.type !== 'Feature' ||
      properties.snapshotId !== snapshotId ||
      properties.approximate !== true
    )
      throw new Error('Unexpected region')
    let decoded: Polygon | MultiPolygon
    if (geometry.type === 'Polygon')
      decoded = { type: 'Polygon', coordinates: polygon(geometry.coordinates) }
    else if (geometry.type === 'MultiPolygon')
      decoded = {
        type: 'MultiPolygon',
        coordinates: list(geometry.coordinates).map(polygon),
      }
    else throw new Error('Unsupported region geometry')
    return {
      type: 'Feature',
      geometry: decoded,
      properties: {
        snapshotId,
        civilizationId: string(properties.civilizationId),
        sourceIds: list(properties.sourceIds).map(string),
        approximate: true,
        note: text(properties.note),
      },
    }
  })
  const snapshot = atlas.snapshots.find((item) => item.id === snapshotId)
  if (!snapshot) throw new Error('Unknown snapshot')
  for (const feature of features) {
    if (
      !snapshot.presences.some(
        (item) => item.civilizationId === feature.properties.civilizationId,
      )
    )
      throw new Error('Unknown region civilization')
    if (
      !feature.properties.sourceIds.length ||
      feature.properties.sourceIds.some(
        (id) => !atlas.sources.some((source) => source.id === id),
      )
    )
      throw new Error('Unknown region source')
  }
  if (
    snapshot.presences.some(
      (presence) =>
        !features.some(
          (feature) =>
            feature.properties.civilizationId === presence.civilizationId,
        ),
    )
  )
    throw new Error('Missing civilization region')
  return { type: 'FeatureCollection', features }
}
