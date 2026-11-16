import { describe, expect, it } from 'vitest'
import { makeAtlas } from '../../scripts/catalog'
import { decodeView, encodeView, reduceView } from './state'

const all = makeAtlas()
const atlas = {
  ...all,
  snapshots: all.snapshots.filter((s) =>
    ['bce-3500', 'bce-2500', 'ce-0800'].includes(s.id),
  ),
}
const initial = () => decodeView('', atlas, 'zh')
describe('historical view state', () => {
  it('keeps an existing civilization and clears one absent at the new node', () => {
    const selected = reduceView(
      initial(),
      { type: 'select', civilizationId: 'egypt' },
      atlas,
    )
    const next = reduceView(selected, { type: 'node', id: 'bce-2500' }, atlas)
    expect(next.civilizationId).toBe('egypt')
    expect(
      reduceView(next, { type: 'node', id: 'ce-0800' }, atlas).civilizationId,
    ).toBeUndefined()
  })
  it('advances only while playing, stops at the end, and pauses on detail navigation', () => {
    expect(reduceView(initial(), { type: 'tick' }, atlas).snapshotId).toBe(
      'bce-3500',
    )
    const play = reduceView(initial(), { type: 'play' }, atlas)
    const second = reduceView(play, { type: 'tick' }, atlas)
    const last = reduceView(second, { type: 'tick' }, atlas)
    expect(last).toMatchObject({ snapshotId: 'ce-0800', playing: false })
    expect(reduceView(last, { type: 'play' }, atlas)).toMatchObject({
      snapshotId: 'bce-3500',
      playing: true,
    })
    expect(
      reduceView(play, { type: 'select', civilizationId: 'egypt' }, atlas)
        .playing,
    ).toBe(false)
  })
  it('round-trips share state and rejects an event from a different node', () => {
    const view = decodeView(
      '#node=ce-0800&civilization=carolingian&event=charlemagne-crowned&lang=en',
      atlas,
      'zh',
    )
    expect(decodeView(encodeView(view), atlas, 'zh')).toEqual(view)
    expect(
      decodeView(
        '#node=bce-3500&civilization=egypt&event=charlemagne-crowned',
        atlas,
        'zh',
      ),
    ).toMatchObject({ eventId: undefined, notice: 'invalidLink' })
    expect(decodeView('#node=missing&lang=bad', atlas, 'en')).toMatchObject({
      snapshotId: 'bce-3500',
      locale: 'en',
      notice: 'invalidLink',
    })
  })
})
