import { expect, test } from '@playwright/test'

test('playback advances every five seconds, pauses on details and restarts at the end', async ({
  page,
}) => {
  await page.goto('/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  await page.clock.install()
  const slider = page.getByRole('slider')
  await page.getByRole('button', { name: '▷ Play', exact: true }).click()
  await page.clock.fastForward(5000)
  await expect(slider).toHaveValue('1')
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await expect(
    page.getByRole('button', { name: '▷ Play', exact: true }),
  ).toBeVisible()
  await page.clock.fastForward(10000)
  await expect(slider).toHaveValue('1')
  await slider.focus()
  await slider.press('End')
  await expect(slider).toHaveValue('23')
  await page.getByRole('button', { name: '▷ Play', exact: true }).click()
  await expect(slider).toHaveValue('0')
  await page.clock.fastForward(5000)
  await expect(slider).toHaveValue('1')
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: true,
    })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect(
    page.getByRole('button', { name: '▷ Play', exact: true }),
  ).toBeVisible()
  await page.clock.fastForward(5000)
  await expect(slider).toHaveValue('1')
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: false,
    })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.clock.fastForward(5000)
  await expect(slider).toHaveValue('1')
})

test('missing region and content files have separate visible recovery paths', async ({
  page,
}) => {
  let fail = true
  await page.route('**/data/bce-3500*', async (route) => {
    if (fail) await route.fulfill({ status: 503, body: 'Unavailable' })
    else await route.continue()
  })
  await page.goto('/#node=bce-3500&lang=en')
  await expect(
    page.getByText(/Civilization regions could not be loaded/),
  ).toBeVisible()
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await expect(
    page.getByText(/Historical content could not be loaded/),
  ).toBeVisible()
  fail = false
  await page.getByRole('button', { name: 'Retry', exact: true }).first().click()
  await expect(
    page.getByRole('button', { name: 'Egyptian dynastic unification' }),
  ).toBeVisible()
  await expect(
    page.getByText(/Civilization regions could not be loaded/),
  ).toHaveCount(0)
})

test('a missing lazy 3D module never takes down the historical interface', async ({
  page,
}) => {
  await page.route('**/src/features/globe/Globe.tsx*', (route) => route.abort())
  await page.goto('/#node=bce-3500&lang=en')
  await expect(
    page.getByRole('heading', { name: 'Text exploration mode' }),
  ).toBeVisible()
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await expect(
    page.getByRole('button', { name: 'Egyptian dynastic unification' }),
  ).toBeVisible()
})

test('WebGL context loss falls back without losing the selected historical node', async ({
  page,
}) => {
  await page.goto('/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  await expect(page.locator('canvas')).toBeVisible()
  const supported = await page
    .locator('canvas')
    .evaluate((canvas: HTMLCanvasElement) => {
      const gl = canvas.getContext('webgl2')
      const extension = gl?.getExtension('WEBGL_lose_context')
      extension?.loseContext()
      return Boolean(extension)
    })
  expect(supported).toBe(true)
  await expect(
    page.getByRole('heading', { name: 'The globe is unavailable' }),
  ).toBeVisible()
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await expect(
    page.getByRole('button', { name: 'Egyptian dynastic unification' }),
  ).toBeVisible()
})
