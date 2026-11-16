import { useEffect, useState } from 'react'

const cache = new Map<string, unknown>()
export function useResource<T>(
  url: string,
  decode: (raw: unknown) => T,
  attempt: number,
) {
  const key = `${url}:${attempt}`
  const [result, setResult] = useState<{
    key: string
    data?: T
    error?: Error
  }>({ key: '' })
  useEffect(() => {
    let active = true
    const controller = new AbortController()
    async function load() {
      try {
        let raw = attempt === 0 ? cache.get(url) : undefined
        if (raw === undefined) {
          const response = await fetch(url, {
            signal: controller.signal,
            cache: attempt > 0 ? 'reload' : 'default',
          })
          if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`)
          raw = await response.json()
        }
        const data = decode(raw)
        cache.set(url, raw)
        if (active) setResult({ key, data })
      } catch (error) {
        if (!active) return
        const failure =
          error instanceof Error ? error : new Error(String(error))
        console.error('History resource failed:', failure)
        setResult({ key, error: failure })
      }
    }
    void load()
    return () => {
      active = false
      controller.abort()
    }
  }, [url, key, decode, attempt])
  return result.key === key
    ? { ...result, loading: false }
    : { key, loading: true, data: undefined, error: undefined }
}
