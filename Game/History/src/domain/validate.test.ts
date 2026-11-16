import { describe, expect, it } from 'vitest'
import {
  chapters,
  makeAtlas,
  makeRegions,
  snapshots,
} from '../../scripts/catalog'
import { validateAtlas } from './validate'

const input = () =>
  structuredClone({
    atlas: makeAtlas(),
    chapters,
    regions: snapshots.map(makeRegions),
  })
describe('atlas validation', () => {
  it('accepts sourced bilingual slices and allows an honest empty event list', () => {
    const data = input()
    data.chapters[0].events = []
    data.atlas.search = data.atlas.search.filter(
      (entry) =>
        entry.snapshotId !== data.chapters[0].snapshotId || !entry.eventId,
    )
    expect(() =>
      validateAtlas(data.atlas, data.chapters, data.regions),
    ).not.toThrow()
  })
  it.each([
    'translation',
    'year',
    'reference',
    'ring',
    'antimeridian',
    'event',
  ] as const)('rejects invalid %s data', (failure) => {
    const { atlas, chapters: content, regions } = input()
    if (failure === 'translation') atlas.civilizations[0].name.en = ''
    if (failure === 'year') atlas.snapshots[0].year = 0
    if (failure === 'reference')
      atlas.snapshots[0].presences[0].sourceIds = ['missing']
    if (failure === 'event')
      content[0].events[0].date = { start: 2000, end: 2000 }
    const geometry = regions[0].features[0].geometry
    if (geometry.type === 'Polygon') {
      if (failure === 'ring') geometry.coordinates[0].pop()
      if (failure === 'antimeridian')
        geometry.coordinates[0] = [
          [170, 10],
          [-170, 10],
          [-170, 20],
          [170, 10],
        ]
    }
    expect(() => validateAtlas(atlas, content, regions)).toThrow()
  })
  it('does not report a three-node prototype as a complete dataset', () => {
    const { atlas, chapters: content, regions } = input()
    atlas.snapshots = atlas.snapshots.slice(0, 3)
    const ids = new Set(atlas.snapshots.map((snapshot) => snapshot.id))
    const partialChapters = content.filter((chapter) =>
      ids.has(chapter.snapshotId),
    )
    const partialRegions = regions.filter((collection) =>
      ids.has(collection.features[0].properties.snapshotId),
    )
    expect(() =>
      validateAtlas(atlas, partialChapters, partialRegions, true),
    ).toThrow('24 snapshots')
  })
})
