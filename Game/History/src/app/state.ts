import type { Atlas, Locale } from '../domain/types'
import type { Notice } from '../locales/messages'

export interface ViewState {
  snapshotId: string
  civilizationId?: string
  eventId?: string
  locale: Locale
  playing: boolean
  notice?: Notice
}
export type Action =
  | { type: 'node'; id: string }
  | {
      type: 'select'
      civilizationId: string
      eventId?: string
      snapshotId?: string
    }
  | { type: 'close' }
  | { type: 'locale'; locale: Locale }
  | { type: 'play' | 'pause' | 'tick' }
  | { type: 'restore'; state: ViewState }
  | { type: 'notice'; notice?: Notice }

export function decodeView(
  hash: string,
  atlas: Atlas,
  locale: Locale,
): ViewState {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const requested = params.get('node')
  const snapshot =
    atlas.snapshots.find((item) => item.id === requested) ?? atlas.snapshots[0]
  const civilizationId = params.get('civilization') ?? undefined
  const eventId = params.get('event') ?? undefined
  const validCivilization = snapshot.presences.some(
    (item) => item.civilizationId === civilizationId,
  )
    ? civilizationId
    : undefined
  const validEvent =
    eventId &&
    atlas.search.some(
      (item) =>
        item.snapshotId === snapshot.id &&
        item.civilizationId === validCivilization &&
        item.eventId === eventId,
    )
      ? eventId
      : undefined
  const requestedLocale = params.get('lang')
  const validLocale = requestedLocale === 'zh' || requestedLocale === 'en'
  const invalid =
    (requested && requested !== snapshot.id) ||
    (civilizationId && !validCivilization) ||
    (eventId && !validEvent) ||
    (requestedLocale && !validLocale)
  return {
    snapshotId: snapshot.id,
    civilizationId: validCivilization,
    eventId: validEvent,
    locale: validLocale ? requestedLocale : locale,
    playing: false,
    notice: invalid ? 'invalidLink' : undefined,
  }
}

export function encodeView(state: ViewState): string {
  const params = new URLSearchParams({
    node: state.snapshotId,
    lang: state.locale,
  })
  if (state.civilizationId) params.set('civilization', state.civilizationId)
  if (state.eventId) params.set('event', state.eventId)
  return `#${params.toString()}`
}

export function reduceView(
  state: ViewState,
  action: Action,
  atlas: Atlas,
): ViewState {
  const index = atlas.snapshots.findIndex(
    (item) => item.id === state.snapshotId,
  )
  const move = (id: string, playing: boolean): ViewState => {
    const snapshot = atlas.snapshots.find((item) => item.id === id)
    if (!snapshot) return { ...state, notice: 'invalidLink', playing: false }
    const civilizationId = snapshot.presences.some(
      (p) => p.civilizationId === state.civilizationId,
    )
      ? state.civilizationId
      : undefined
    return {
      ...state,
      snapshotId: id,
      civilizationId,
      eventId: undefined,
      playing,
      notice: undefined,
    }
  }
  switch (action.type) {
    case 'node':
      return move(action.id, false)
    case 'select': {
      const id = action.snapshotId ?? state.snapshotId
      return decodeView(
        encodeView({
          snapshotId: id,
          civilizationId: action.civilizationId,
          eventId: action.eventId,
          locale: state.locale,
          playing: false,
        }),
        atlas,
        state.locale,
      )
    }
    case 'close':
      return {
        ...state,
        civilizationId: undefined,
        eventId: undefined,
        playing: false,
      }
    case 'locale':
      return { ...state, locale: action.locale }
    case 'pause':
      return { ...state, playing: false }
    case 'play':
      return index === atlas.snapshots.length - 1
        ? move(atlas.snapshots[0].id, true)
        : { ...state, playing: true }
    case 'tick':
      return !state.playing
        ? state
        : index >= atlas.snapshots.length - 1
          ? { ...state, playing: false }
          : move(
              atlas.snapshots[index + 1].id,
              index + 1 < atlas.snapshots.length - 1,
            )
    case 'restore':
      return action.state
    case 'notice':
      return { ...state, notice: action.notice }
  }
}
