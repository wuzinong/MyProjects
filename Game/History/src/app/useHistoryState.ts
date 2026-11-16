import { useCallback, useEffect, useReducer, useRef } from 'react'
import atlas from '../data/index'
import { decodeView, encodeView, reduceView } from './state'
import type { Action, ViewState } from './state'

function initialState(): ViewState {
  let locale: 'zh' | 'en' = 'zh'
  let failed = false
  try {
    if (localStorage.getItem('history-locale') === 'en') locale = 'en'
  } catch {
    failed = true
  }
  const state = decodeView(window.location.hash, atlas, locale)
  return failed ? { ...state, notice: state.notice ?? 'storageFailed' } : state
}
export function useHistoryState() {
  const [state, dispatch] = useReducer(
    (value: ViewState, action: Action) => reduceView(value, action, atlas),
    undefined,
    initialState,
  )
  const historyMode = useRef<'pushState' | 'replaceState'>('replaceState')
  const send = useCallback((action: Action) => {
    historyMode.current =
      action.type === 'tick' ||
      action.type === 'restore' ||
      action.type === 'notice'
        ? 'replaceState'
        : 'pushState'
    dispatch(action)
  }, [])
  const hash = encodeView(state)
  useEffect(() => {
    if (window.location.hash !== hash)
      window.history[historyMode.current](null, '', hash)
  }, [hash])
  useEffect(() => {
    const restore = () =>
      send({
        type: 'restore',
        state: decodeView(window.location.hash, atlas, state.locale),
      })
    window.addEventListener('popstate', restore)
    window.addEventListener('hashchange', restore)
    return () => {
      window.removeEventListener('popstate', restore)
      window.removeEventListener('hashchange', restore)
    }
  }, [send, state.locale])
  useEffect(() => {
    document.documentElement.lang = state.locale === 'zh' ? 'zh-CN' : 'en'
    document.title =
      state.locale === 'zh' ? '历史经纬 · History Atlas' : 'History Atlas'
    try {
      localStorage.setItem('history-locale', state.locale)
    } catch {
      send({ type: 'notice', notice: 'storageFailed' })
    }
  }, [state.locale, send])
  useEffect(() => {
    if (!state.playing) return
    const timer = window.setInterval(() => send({ type: 'tick' }), 5000)
    return () => window.clearInterval(timer)
  }, [state.playing, send])
  useEffect(() => {
    const pause = () => {
      if (document.hidden) send({ type: 'pause' })
    }
    document.addEventListener('visibilitychange', pause)
    return () => document.removeEventListener('visibilitychange', pause)
  }, [send])
  return { state, send }
}
