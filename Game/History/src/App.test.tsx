import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { chapters, makeRegions, snapshots } from '../scripts/catalog'
import App from './App'

vi.mock('./features/globe/Globe', () => ({
  default: () => <div>Globe test fixture</div>,
}))
beforeEach(() => {
  window.history.replaceState(null, '', '/')
  localStorage.clear()
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>(async (input) => {
      const path = String(input)
      const snapshot = snapshots.find((item) => path.includes(item.id))!
      const value = path.endsWith('.geo.json')
        ? makeRegions(snapshot)
        : chapters.find((chapter) => chapter.snapshotId === snapshot.id)
      return new Response(JSON.stringify(value), { status: 200 })
    }),
  )
})
it('opens sourced details and preserves selection when switching language', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /苏美尔及乌鲁克文化/ }))
  expect(
    await screen.findByRole('button', { name: '早期书写的出现' }),
  ).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: '切换为英文' }))
  const panel = screen.getByRole('complementary', {
    name: 'Civilization details',
  })
  expect(
    within(panel).getByRole('heading', { name: 'Sumer and Uruk culture' }),
  ).toBeInTheDocument()
  expect(
    within(panel).getAllByRole('link', { name: /View source/ }).length,
  ).toBeGreaterThan(0)
  expect(window.location.hash).toContain('lang=en')
})
it('searches both languages and exposes share recovery when copying is unavailable', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByRole('searchbox'), 'Charlemagne')
  await user.click(screen.getByRole('button', { name: /查理曼加冕/ }))
  expect(
    await screen.findByRole('heading', { name: '加洛林王朝' }),
  ).toBeInTheDocument()
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: undefined,
  })
  await user.click(screen.getByRole('button', { name: /分享/ }))
  expect(
    (await screen.findByLabelText<HTMLInputElement>('可手动复制的分享链接'))
      .value,
  ).toContain('event=charlemagne-crowned')
})
