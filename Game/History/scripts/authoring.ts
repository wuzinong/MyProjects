import type { Civilization, HistoryEvent, Text } from '../src/domain/types.ts'

export const text = (zh: string, en: string): Text => ({ zh, en })
export function event(
  id: string,
  civilizationId: string,
  year: number,
  end: number,
  title: Text,
  summary: Text,
  sourceIds: string[],
  approximate = false,
): HistoryEvent {
  return {
    id,
    civilizationId,
    date: { start: year, end, approximate },
    title,
    summary,
    sourceIds,
  }
}
export type EntityDefinition = [
  id: string,
  zh: string,
  en: string,
  kind: Civilization['kind'],
  region: string,
  start: number,
  end: number,
  polygon: number[][],
  article: string,
]
export type EventDefinition = [
  id: string,
  civilization: string,
  start: number,
  end: number,
  zh: string,
  en: string,
  summaryZh: string,
  summaryEn: string,
  article: string,
  approximate?: boolean,
]
export type ChapterDefinition = [
  year: number,
  id: string,
  zh: string,
  en: string,
  start: number,
  end: number,
  civilizations: string[],
  events: EventDefinition[],
]
