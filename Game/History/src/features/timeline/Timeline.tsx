import { useEffect, useRef } from 'react'
import atlas from '../../data/index'
import type { ViewState, Action } from '../../app/state'
import { formatYear } from '../../domain/time'
import { messages } from '../../locales/messages'

export default function Timeline({
  state,
  send,
}: {
  state: ViewState
  send: (action: Action) => void
}) {
  const t = messages[state.locale]
  const index = atlas.snapshots.findIndex(
    (snapshot) => snapshot.id === state.snapshotId,
  )
  const selected = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  useEffect(() => {
    const button = selected.current
    const nav = navigation.current
    if (button && nav)
      nav.scrollTo?.({
        left: button.offsetLeft - (nav.clientWidth - button.clientWidth) / 2,
      })
  }, [index])
  return (
    <footer className="timeline" aria-label={t.timeline}>
      <div className="timeline-heading">
        <div>
          <span className="eyebrow">{t.timeline}</span>
          <p className="muted">
            {atlas.snapshots.length} {t.nodes}
          </p>
        </div>
        <div className="play-controls">
          <button
            aria-label={t.prev}
            disabled={index === 0}
            onClick={() =>
              send({ type: 'node', id: atlas.snapshots[index - 1].id })
            }
          >
            ←
          </button>
          <button
            className="play"
            aria-pressed={state.playing}
            onClick={() => send({ type: state.playing ? 'pause' : 'play' })}
          >
            {state.playing ? `Ⅱ ${t.pause}` : `▷ ${t.play}`}
          </button>
          <button
            aria-label={t.next}
            disabled={index === atlas.snapshots.length - 1}
            onClick={() =>
              send({ type: 'node', id: atlas.snapshots[index + 1].id })
            }
          >
            →
          </button>
        </div>
      </div>
      <label className="sr-only" htmlFor="time-slider">
        {t.timeline}
      </label>
      <input
        id="time-slider"
        type="range"
        min={0}
        max={atlas.snapshots.length - 1}
        step={1}
        value={index}
        aria-valuetext={formatYear(atlas.snapshots[index].year, state.locale)}
        onChange={(event) =>
          send({
            type: 'node',
            id: atlas.snapshots[Number(event.target.value)].id,
          })
        }
      />
      <nav ref={navigation} className="timeline-nodes" aria-label={t.timeline}>
        {atlas.snapshots.map((snapshot, position) => (
          <button
            key={snapshot.id}
            ref={position === index ? selected : undefined}
            aria-current={position === index ? 'step' : undefined}
            onClick={() => send({ type: 'node', id: snapshot.id })}
          >
            {snapshot.year < 0
              ? `${Math.abs(snapshot.year)} BCE`
              : snapshot.year}
          </button>
        ))}
      </nav>
      <p className="timeline-help muted">{t.playback}</p>
    </footer>
  )
}
