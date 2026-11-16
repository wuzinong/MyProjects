import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chapters, makeAtlas, makeRegions, snapshots } from './catalog.ts'
import { validateAtlas } from '../src/domain/validate.ts'

const atlas = makeAtlas()
const regions = snapshots.map(makeRegions)
console.log(validateAtlas(atlas, chapters, regions, true))
await mkdir(join('src', 'data'), { recursive: true })
await mkdir(join('public', 'data'), { recursive: true })
await writeFile(
  join('src', 'data', 'index.ts'),
  `import type { Atlas } from '../domain/types'\nconst atlas = ${JSON.stringify(atlas, null, 2)} satisfies Atlas\nexport default atlas\n`,
)
for (const chapter of chapters) {
  await writeFile(
    join('public', 'data', `${chapter.snapshotId}.json`),
    JSON.stringify(chapter, null, 2) + '\n',
  )
}
for (let index = 0; index < snapshots.length; index++) {
  await writeFile(
    join('public', 'data', `${snapshots[index].id}.geo.json`),
    JSON.stringify(regions[index], null, 2) + '\n',
  )
}
