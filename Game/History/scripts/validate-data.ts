import { chapters, makeAtlas, makeRegions, snapshots } from './catalog.ts'
import { validateAtlas } from '../src/domain/validate.ts'

console.log(
  validateAtlas(makeAtlas(), chapters, snapshots.map(makeRegions), true),
)
