import type { Atlas, Chapter, Regions, Text } from './types'
import { intersects, validRange, validYear } from './time'
import { signedRingArea } from './ring-winding'

function requireValid(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function checkText(text: Text, context: string) {
  requireValid(
    text.zh?.trim() && text.en?.trim(),
    `Missing translation: ${context}`,
  )
}

export function validateAtlas(
  atlas: Atlas,
  chapters: Chapter[],
  regions: Regions[],
  complete = false,
) {
  const snapshots = new Map(atlas.snapshots.map((item) => [item.id, item]))
  const civilizations = new Map(
    atlas.civilizations.map((item) => [item.id, item]),
  )
  const sources = new Set(atlas.sources.map((item) => item.id))
  requireValid(
    snapshots.size === atlas.snapshots.length,
    'Duplicate snapshot ID',
  )
  requireValid(
    civilizations.size === atlas.civilizations.length,
    'Duplicate civilization ID',
  )
  requireValid(sources.size === atlas.sources.length, 'Duplicate source ID')
  function refs(ids: string[]) {
    requireValid(
      ids.length > 0 && ids.every((id) => sources.has(id)),
      `Invalid source references: ${ids}`,
    )
  }
  for (const source of atlas.sources) {
    requireValid(
      /^https?:\/\//.test(source.url) && source.title && source.publisher,
      `Invalid source: ${source.id}`,
    )
  }
  for (const civilization of atlas.civilizations) {
    checkText(civilization.name, civilization.id)
    requireValid(
      validRange(civilization.active),
      `Invalid civilization dates: ${civilization.id}`,
    )
  }
  atlas.snapshots.forEach((snapshot, index) => {
    checkText(snapshot.name, snapshot.id)
    requireValid(
      validYear(snapshot.year) && validRange(snapshot.period),
      `Invalid snapshot dates: ${snapshot.id}`,
    )
    requireValid(
      snapshot.period.start <= snapshot.year &&
        snapshot.year <= snapshot.period.end,
      `Anchor outside period: ${snapshot.id}`,
    )
    requireValid(
      !index || atlas.snapshots[index - 1].year < snapshot.year,
      'Snapshots must be chronological',
    )
    requireValid(
      new Set(snapshot.presences.map((item) => item.civilizationId)).size ===
        snapshot.presences.length,
      'Duplicate presence',
    )
    requireValid(
      snapshot.presences.length >= 3,
      `Not enough civilizations: ${snapshot.id}`,
    )
    for (const presence of snapshot.presences) {
      const civilization = civilizations.get(presence.civilizationId)
      requireValid(
        civilization,
        `Unknown civilization: ${presence.civilizationId}`,
      )
      requireValid(
        civilization.active.start <= snapshot.year &&
          snapshot.year <= civilization.active.end,
        `Inactive civilization: ${snapshot.id}/${civilization.id}`,
      )
      refs(presence.sourceIds)
      checkText(presence.summary, presence.civilizationId)
    }
  })
  const events = new Map<string, string>()
  requireValid(
    chapters.length === snapshots.size &&
      new Set(chapters.map((chapter) => chapter.snapshotId)).size ===
        snapshots.size,
    'Missing or duplicate chapters',
  )
  for (const chapter of chapters) {
    const snapshot = snapshots.get(chapter.snapshotId)
    requireValid(snapshot, `Unknown chapter: ${chapter.snapshotId}`)
    const localIds = new Set<string>()
    for (const event of chapter.events) {
      requireValid(
        !localIds.has(event.id),
        `Duplicate event in chapter: ${event.id}`,
      )
      localIds.add(event.id)
      requireValid(
        snapshot.presences.some(
          (presence) => presence.civilizationId === event.civilizationId,
        ),
        `Event civilization absent: ${event.id}`,
      )
      requireValid(
        validRange(event.date) && intersects(event.date, snapshot.period),
        `Event outside slice: ${event.id}`,
      )
      requireValid(
        intersects(event.date, civilizations.get(event.civilizationId)!.active),
        `Event outside civilization dates: ${event.id}`,
      )
      checkText(event.title, event.id)
      checkText(event.summary, event.id)
      refs(event.sourceIds)
      const signature = JSON.stringify(event)
      requireValid(
        !events.has(event.id) || events.get(event.id) === signature,
        `Inconsistent shared event: ${event.id}`,
      )
      events.set(event.id, signature)
    }
  }
  const covered = new Set<string>()
  for (const collection of regions) {
    for (const feature of collection.features) {
      const properties = feature.properties
      const snapshot = snapshots.get(properties.snapshotId)
      requireValid(
        snapshot?.presences.some(
          (p) => p.civilizationId === properties.civilizationId,
        ),
        'Region has no matching presence',
      )
      requireValid(
        properties.approximate === true,
        'Region must be marked schematic',
      )
      checkText(properties.note, 'region note')
      refs(properties.sourceIds)
      const polygons =
        feature.geometry.type === 'Polygon'
          ? [feature.geometry.coordinates]
          : feature.geometry.coordinates
      requireValid(polygons.length > 0, 'Empty region')
      for (const polygon of polygons) {
        requireValid(polygon.length > 0, 'Empty polygon')
        for (const [ringIndex, ring] of polygon.entries()) {
          requireValid(
            ring.length >= 4 &&
              JSON.stringify(ring[0]) === JSON.stringify(ring.at(-1)),
            'Unclosed polygon ring',
          )
          const area = signedRingArea(ring)
          requireValid(
            ringIndex === 0 ? area > 0 : area < 0,
            'Exported GeoJSON must use RFC 7946 ring winding',
          )
          for (let index = 0; index < ring.length; index++) {
            const [longitude, latitude] = ring[index]
            requireValid(
              Number.isFinite(longitude) &&
                Math.abs(longitude) <= 180 &&
                Number.isFinite(latitude) &&
                Math.abs(latitude) <= 90,
              'Invalid coordinate',
            )
            if (index)
              requireValid(
                Math.abs(longitude - ring[index - 1][0]) <= 180,
                'Split antimeridian-crossing regions before rendering',
              )
          }
        }
      }
      covered.add(`${properties.snapshotId}/${properties.civilizationId}`)
    }
  }
  for (const snapshot of atlas.snapshots) {
    for (const presence of snapshot.presences) {
      requireValid(
        covered.has(`${snapshot.id}/${presence.civilizationId}`),
        `Missing region: ${snapshot.id}/${presence.civilizationId}`,
      )
    }
  }
  if (complete) {
    requireValid(
      atlas.snapshots.length >= 24,
      'At least 24 snapshots are required',
    )
    requireValid(events.size >= 120, 'At least 120 unique events are required')
    const coveredRegions = new Set(
      atlas.civilizations
        .filter((civilization) =>
          atlas.snapshots.some((s) =>
            s.presences.some((p) => p.civilizationId === civilization.id),
          ),
        )
        .map((item) => item.region),
    )
    requireValid(
      [
        'africa',
        'europe',
        'west-asia',
        'south-asia',
        'east-asia',
        'americas',
        'oceania',
      ].every((region) => coveredRegions.has(region)),
      'Missing geographic coverage',
    )
  }
  return {
    snapshots: snapshots.size,
    uniqueEvents: events.size,
    civilizations: civilizations.size,
  }
}
