import type { HistoricalRange, Locale } from './types'

export function validYear(year: number): boolean {
  return Number.isSafeInteger(year) && year !== 0
}

export function validRange(range: HistoricalRange): boolean {
  return (
    validYear(range.start) && validYear(range.end) && range.start <= range.end
  )
}

export function intersects(a: HistoricalRange, b: HistoricalRange): boolean {
  return a.start <= b.end && b.start <= a.end
}

export function formatYear(year: number, locale: Locale): string {
  if (!validYear(year)) throw new Error(`Invalid historical year: ${year}`)
  return locale === 'zh'
    ? `${year < 0 ? '公元前' : '公元'}${Math.abs(year)}年`
    : `${Math.abs(year)} ${year < 0 ? 'BCE' : 'CE'}`
}

export function formatRange(range: HistoricalRange, locale: Locale): string {
  const prefix = range.approximate ? (locale === 'zh' ? '约 ' : 'c. ') : ''
  return (
    prefix +
    formatYear(range.start, locale) +
    (range.end === range.start ? '' : ` — ${formatYear(range.end, locale)}`)
  )
}
