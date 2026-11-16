import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import atlas from './data/index'
import { useHistoryState } from './app/useHistoryState'
import { useResource } from './app/useResource'
import { encodeView } from './app/state'
import { decodeChapter, decodeRegions } from './domain/decode'
import { formatRange, formatYear } from './domain/time'
import type { SearchEntry } from './domain/types'
import { messages } from './locales/messages'
import Search from './features/search/Search'
import Timeline from './features/timeline/Timeline'
import FeatureBoundary from './components/FeatureBoundary'

const Globe = lazy(() => import('./features/globe/Globe'))
export default function App() {
  const { state, send } = useHistoryState()
  const t = messages[state.locale]
  const snapshot = atlas.snapshots.find((item) => item.id === state.snapshotId)!
  const civilization = atlas.civilizations.find(
    (item) => item.id === state.civilizationId,
  )
  const presence = snapshot.presences.find(
    (item) => item.civilizationId === state.civilizationId,
  )
  const [attempt, setAttempt] = useState(0)
  const [textOnly, setTextOnly] = useState(false)
  const [candidates, setCandidates] = useState<{
    snapshotId: string
    ids: string[]
  }>()
  const heading = useRef<HTMLHeadingElement>(null)
  const candidateDialog = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const focusDetail = useRef(false)
  const decodeContent = useCallback(
    (value: unknown) => decodeChapter(value, state.snapshotId, atlas),
    [state.snapshotId],
  )
  const decodeGeometry = useCallback(
    (value: unknown) => decodeRegions(value, state.snapshotId, atlas),
    [state.snapshotId],
  )
  const chapter = useResource(
    `${import.meta.env.BASE_URL}data/${state.snapshotId}.json`,
    decodeContent,
    attempt,
  )
  const regions = useResource(
    `${import.meta.env.BASE_URL}data/${state.snapshotId}.geo.json`,
    decodeGeometry,
    attempt,
  )
  const events =
    chapter.data?.events.filter(
      (event) => event.civilizationId === state.civilizationId,
    ) ?? []
  const choose = (
    civilizationId: string,
    eventId?: string,
    snapshotId?: string,
  ) => {
    if (
      document.activeElement instanceof HTMLElement &&
      !document.activeElement.closest('.detail-panel')
    )
      previousFocus.current = document.activeElement
    focusDetail.current = true
    send({ type: 'select', civilizationId, eventId, snapshotId })
    setCandidates(undefined)
  }
  useEffect(() => {
    if (focusDetail.current) {
      heading.current?.focus()
      focusDetail.current = false
    }
  }, [state.civilizationId, state.eventId, state.snapshotId])
  useEffect(() => {
    if (state.eventId && chapter.data)
      document
        .getElementById(`event-${state.eventId}`)
        ?.scrollIntoView?.({ block: 'nearest' })
  }, [state.eventId, chapter.data])
  const close = () => {
    send({ type: 'close' })
    if (
      previousFocus.current?.isConnected &&
      !previousFocus.current.closest('.detail-panel')
    )
      previousFocus.current.focus()
    else document.getElementById('civilizations')?.focus()
  }
  const shareUrl = `${window.location.origin}${window.location.pathname}${encodeView(state)}`
  const share = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(shareUrl)
      send({ type: 'notice', notice: 'copied' })
    } catch {
      send({ type: 'notice', notice: 'copyFailed' })
    }
  }
  const visibleCandidates =
    candidates?.snapshotId === state.snapshotId ? candidates.ids : []
  useEffect(() => {
    if (candidates?.snapshotId === state.snapshotId)
      candidateDialog.current?.focus()
  }, [candidates, state.snapshotId])
  const cancelCandidates = () => {
    setCandidates(undefined)
    document.getElementById('civilizations')?.focus()
  }
  const onSearch = (entry: SearchEntry) =>
    choose(entry.civilizationId, entry.eventId, entry.snapshotId)
  const sourced = (ids: string[]) =>
    ids
      .map((id) => atlas.sources.find((source) => source.id === id)!)
      .map((source) => (
        <a
          key={source.id}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.source} ↗ <span>{source.publisher}</span>
        </a>
      ))
  return (
    <>
      <a
        className="skip-link"
        href="#civilizations"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('civilizations')?.focus()
        }}
      >
        {t.civilizations}
      </a>
      <header className="app-header">
        <div className="brand">
          <span>{t.brand}</span>
          <small>HISTORY ATLAS · {t.tagline}</small>
        </div>
        <div className="header-tools">
          <Search locale={state.locale} onSelect={onSearch} />
          <button
            aria-label={t.language}
            onClick={() =>
              send({
                type: 'locale',
                locale: state.locale === 'zh' ? 'en' : 'zh',
              })
            }
          >
            {state.locale === 'zh' ? 'EN' : '中文'}
          </button>
          <button onClick={() => void share()}>{t.share} ↗</button>
        </div>
      </header>
      {state.notice && (
        <div className="notice" role="status">
          {t[state.notice]}
          {state.notice === 'copyFailed' && (
            <label>
              {t.manualLink}
              <input
                value={shareUrl}
                readOnly
                onFocus={(event) => event.target.select()}
              />
            </label>
          )}
        </div>
      )}
      {atlas.snapshots.length < 24 && (
        <p className="prototype-notice">{t.prototype}</p>
      )}
      <main className="atlas-layout">
        <section className="intro">
          <span className="eyebrow">{t.slice}</span>
          <h1>{snapshot.name[state.locale]}</h1>
          <p className="anchor-year">
            <span>{Math.abs(snapshot.year)}</span>
            <small>{snapshot.year < 0 ? 'BCE' : 'CE'}</small>
          </p>
          <p className="period">{formatRange(snapshot.period, state.locale)}</p>
          <p className="muted">{t.sliceNote}</p>
        </section>
        <section className="world" aria-label={t.globeLabel}>
          <div className="globe-stage">
            {textOnly ? (
              <div className="globe-error">
                <h2>{t.no3d}</h2>
                <p>{t.selectNote}</p>
              </div>
            ) : (
              <FeatureBoundary
                name="Globe module"
                fallback={
                  <div className="globe-error" role="status">
                    <h2>{t.no3d}</h2>
                    <p>{t.regionError}</p>
                    <button onClick={() => window.location.reload()}>
                      {t.retry}
                    </button>
                  </div>
                }
              >
                <Suspense fallback={<p role="status">{t.loading}</p>}>
                  <Globe
                    regions={regions.data}
                    civilizations={atlas.civilizations}
                    selected={state.civilizationId}
                    locale={state.locale}
                    onSelect={(ids) => {
                      if (ids.length === 1) choose(ids[0])
                      else {
                        send({ type: 'pause' })
                        setCandidates({ snapshotId: state.snapshotId, ids })
                      }
                    }}
                  />
                </Suspense>
              </FeatureBoundary>
            )}
            {visibleCandidates.length > 0 && (
              <div
                ref={candidateDialog}
                tabIndex={-1}
                className="candidate-dialog"
                role="dialog"
                aria-label={t.overlap}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') cancelCandidates()
                }}
              >
                <h2>{t.overlap}</h2>
                <p>{t.choose}</p>
                {visibleCandidates.map((id) => (
                  <button key={id} onClick={() => choose(id)}>
                    {
                      atlas.civilizations.find((item) => item.id === id)?.name[
                        state.locale
                      ]
                    }
                  </button>
                ))}
                <button onClick={cancelCandidates}>{t.cancel}</button>
              </div>
            )}
          </div>
          <p className="globe-help muted">{t.globeHelp}</p>
          <p className="map-disclaimer">{t.schematic}</p>
          {regions.loading && (
            <p className="muted" role="status">
              {t.loadingRegions}
            </p>
          )}
          {regions.error && (
            <p className="error" role="alert">
              {t.regionError}{' '}
              <button onClick={() => setAttempt((value) => value + 1)}>
                {t.retry}
              </button>
            </p>
          )}
          <button
            className="text-mode"
            aria-pressed={textOnly}
            onClick={() => setTextOnly(!textOnly)}
          >
            {textOnly ? t.backToGlobe : t.no3d}
          </button>
        </section>
        <section
          className="civilization-rail"
          id="civilizations"
          tabIndex={-1}
          aria-label={t.civilizations}
        >
          <h2 className="eyebrow">{t.civilizations}</h2>
          {snapshot.presences.map((item) => {
            const current = atlas.civilizations.find(
              (value) => value.id === item.civilizationId,
            )!
            return (
              <button
                key={current.id}
                className="civilization-button"
                aria-pressed={current.id === state.civilizationId}
                onClick={() => choose(current.id)}
              >
                <svg
                  className="civilization-dot"
                  viewBox="0 0 8 8"
                  aria-hidden="true"
                >
                  <circle cx="4" cy="4" r="4" fill={current.color} />
                </svg>
                <span>
                  {current.name[state.locale]}
                  <small>{t[current.kind]}</small>
                </span>
                <span aria-hidden="true">↗</span>
              </button>
            )
          })}
        </section>
        <aside
          className="detail-panel"
          aria-label={t.details}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && civilization) close()
          }}
        >
          {civilization && presence ? (
            <>
              <button
                className="close-detail"
                aria-label={t.close}
                onClick={close}
              >
                ×
              </button>
              <span className="eyebrow">{t[civilization.kind]}</span>
              <h2 ref={heading} tabIndex={-1}>
                {civilization.name[state.locale]}
              </h2>
              <p>{presence.summary[state.locale]}</p>
              <p className="muted">{t.sourcesNote}</p>
              <div className="sources">{sourced(presence.sourceIds)}</div>
              <div className="event-heading">
                <h3>{t.events}</h3>
                <span>{formatYear(snapshot.year, state.locale)}</span>
              </div>
              {chapter.loading && <p role="status">{t.loading}</p>}
              {chapter.error && (
                <p className="error" role="alert">
                  {t.contentError}{' '}
                  <button onClick={() => setAttempt((value) => value + 1)}>
                    {t.retry}
                  </button>
                </p>
              )}
              {chapter.data && !events.length && (
                <p className="empty-state">{t.noEvents}</p>
              )}
              {events.map((event) => (
                <article
                  id={`event-${event.id}`}
                  key={event.id}
                  className={`event ${state.eventId === event.id ? 'event-selected' : ''}`}
                >
                  <small>{formatRange(event.date, state.locale)}</small>
                  <h3>
                    <button onClick={() => choose(civilization.id, event.id)}>
                      {event.title[state.locale]}
                    </button>
                  </h3>
                  <p>{event.summary[state.locale]}</p>
                  <div className="sources">{sourced(event.sourceIds)}</div>
                </article>
              ))}
            </>
          ) : (
            <div className="detail-empty">
              <span className="empty-orbit" aria-hidden="true">
                ◎
              </span>
              <h2>{t.select}</h2>
              <p>{t.selectNote}</p>
              <span className="eyebrow">HISTORY ATLAS</span>
            </div>
          )}
        </aside>
      </main>
      <Timeline state={state} send={send} />
      <div className="credits">
        <a
          href="https://www.naturalearthdata.com/about/terms-of-use/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.credits}
        </a>
      </div>
    </>
  )
}
