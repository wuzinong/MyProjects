import { describe, expect, it } from 'vitest'
import { formatRange, formatYear, intersects, validRange } from './time'

describe('historical time', () => {
  it('formats BCE and CE without a year zero', () => {
    expect(formatYear(-1, 'en')).toBe('1 BCE')
    expect(formatYear(1, 'zh')).toBe('公元1年')
    expect(() => formatYear(0, 'en')).toThrow()
    expect(validRange({ start: -1, end: 1 })).toBe(true)
    expect(validRange({ start: 1, end: -1 })).toBe(false)
  })
  it('retains approximate periods and handles slice intersections', () => {
    expect(
      formatRange({ start: -3500, end: -3000, approximate: true }, 'en'),
    ).toBe('c. 3500 BCE — 3000 BCE')
    expect(
      intersects({ start: -4000, end: -3000 }, { start: -3100, end: -3100 }),
    ).toBe(true)
    expect(intersects({ start: 750, end: 850 }, { start: 900, end: 900 })).toBe(
      false,
    )
  })
})
