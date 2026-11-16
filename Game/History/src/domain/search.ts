import atlas from '../data/index'
import type { SearchEntry } from './types'

export function searchAtlas(query: string): SearchEntry[] {
  const normalized = normalizeSearch(query)
  if (!normalized) return []
  return atlas.search.filter((entry) =>
    normalizeSearch(`${entry.title.zh} ${entry.title.en}`).includes(normalized),
  )
}

function normalizeSearch(value: string) {
  return value
    .trim()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .toLowerCase()
}
