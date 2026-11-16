import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { useResource } from './useResource'

afterEach(() => vi.unstubAllGlobals())
const decode = (raw: unknown) => {
  if (typeof raw !== 'string') throw new Error('Expected text')
  return raw
}
it('does not let an old response replace the current node', async () => {
  const pending = new Map<string, (response: Response) => void>()
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(
      (input) =>
        new Promise((resolve) => {
          pending.set(String(input), resolve)
        }),
    ),
  )
  const { result, rerender } = renderHook(
    ({ url }) => useResource(url, decode, 0),
    { initialProps: { url: '/stale-test-a' } },
  )
  rerender({ url: '/stale-test-b' })
  await act(async () => {
    pending.get('/stale-test-b')!(new Response(JSON.stringify('new')))
  })
  await waitFor(() => expect(result.current.data).toBe('new'))
  await act(async () => {
    pending.get('/stale-test-a')!(new Response(JSON.stringify('old')))
  })
  expect(result.current.data).toBe('new')
})
it('distinguishes a failed load from empty content and permits retry', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => undefined)
  vi.stubGlobal(
    'fetch',
    vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response('', { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify('recovered'))),
  )
  const { result, rerender } = renderHook(
    ({ attempt }) => useResource('/retry-test', decode, attempt),
    { initialProps: { attempt: 0 } },
  )
  await waitFor(() => expect(result.current.error?.message).toContain('503'))
  expect(result.current.data).toBeUndefined()
  rerender({ attempt: 1 })
  await waitFor(() => expect(result.current.data).toBe('recovered'))
  expect(log).toHaveBeenCalledOnce()
  log.mockRestore()
})
