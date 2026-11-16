import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson'

export type Locale = 'zh' | 'en'
export type Text = Record<Locale, string>
export interface HistoricalRange {
  start: number
  end: number
  approximate?: boolean
}
export interface Source {
  id: string
  title: string
  publisher: string
  url: string
}
export interface Civilization {
  id: string
  name: Text
  kind: 'civilization' | 'state' | 'polity'
  region: string
  color: string
  // Ongoing entities are clipped to the atlas's coverage horizon.
  active: HistoricalRange
}
export interface HistoryEvent {
  id: string
  civilizationId: string
  date: HistoricalRange
  title: Text
  summary: Text
  sourceIds: string[]
}
export interface Presence {
  civilizationId: string
  summary: Text
  sourceIds: string[]
}
export interface Snapshot {
  id: string
  year: number
  period: HistoricalRange
  name: Text
  presences: Presence[]
}
export interface Chapter {
  snapshotId: string
  events: HistoryEvent[]
}
export interface RegionProperties {
  civilizationId: string
  snapshotId: string
  sourceIds: string[]
  approximate: true
  note: Text
}
export type Regions = FeatureCollection<
  Polygon | MultiPolygon,
  RegionProperties
>
export interface SearchEntry {
  snapshotId: string
  civilizationId: string
  eventId?: string
  title: Text
}
export interface Atlas {
  civilizations: Civilization[]
  snapshots: Snapshot[]
  sources: Source[]
  search: SearchEntry[]
}
