import { expect, it } from 'vitest'
import {
  chapters,
  makeAtlas,
  makeRegions,
  snapshots,
} from '../../scripts/catalog'
import { decodeChapter, decodeRegions } from './decode'

it('rejects stale or corrupt event references before they reach the details panel', () => {
  const atlas = makeAtlas()
  const chapter = structuredClone(chapters[0])
  chapter.events[0].sourceIds = ['not-in-this-build']
  expect(() => decodeChapter(chapter, chapter.snapshotId, atlas)).toThrow(
    'Unknown event source',
  )
  chapter.events = []
  expect(() => decodeChapter(chapter, chapter.snapshotId, atlas)).toThrow(
    'Mismatched event index',
  )
})
it('rejects unknown region references while accepting the generated collection', () => {
  const atlas = makeAtlas()
  const regions = makeRegions(snapshots[0])
  expect(
    decodeRegions(regions, snapshots[0].id, atlas).features.length,
  ).toBeGreaterThan(0)
  regions.features[0].properties.civilizationId = 'missing'
  expect(() => decodeRegions(regions, snapshots[0].id, atlas)).toThrow(
    'Unknown region civilization',
  )
})
