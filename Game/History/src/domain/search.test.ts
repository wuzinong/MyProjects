import { expect, it } from 'vitest'
import { searchAtlas } from './search'

it('matches Chinese, English case, macrons and ordinary keyboard apostrophes', () => {
  expect(
    searchAtlas('良渚').some((result) => result.civilizationId === 'liangzhu'),
  ).toBe(true)
  expect(
    searchAtlas('MAORI').some((result) => result.civilizationId === 'maori'),
  ).toBe(true)
  expect(
    searchAtlas("Chang'e").some((result) => result.eventId === 'change-five'),
  ).toBe(true)
  expect(searchAtlas('   ')).toEqual([])
})
