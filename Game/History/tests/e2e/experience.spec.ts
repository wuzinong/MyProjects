import { expect, test } from '@playwright/test'
import atlas from '../../src/data/index'
import { decodeRegions } from '../../src/domain/decode'
import { globeTarget } from './globe-target'

test('links the globe, timeline, details, search, languages and browser history', async ({
  page,
}) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await expect(page.locator('canvas')).toBeVisible()
  await page.getByRole('button', { name: /苏美尔及乌鲁克文化/ }).click()
  await expect(
    page.getByRole('button', { name: '早期书写的出现' }),
  ).toBeVisible()
  await page.getByRole('button', { name: '切换为英文' }).click()
  await expect(
    page.getByRole('heading', { name: 'Sumer and Uruk culture' }),
  ).toBeVisible()
  await page.getByRole('searchbox').fill('Charlemagne')
  await page
    .getByRole('button', { name: /Charlemagne’s coronation.*800 CE/ })
    .click()
  await expect(
    page.getByRole('heading', { name: 'Carolingian realms' }),
  ).toBeVisible()
  const shared = page.url()
  await page.reload()
  await expect(
    page.getByRole('button', { name: 'Charlemagne’s coronation', exact: true }),
  ).toBeVisible()
  expect(page.url()).toBe(shared)
  await page.getByRole('button', { name: '3500 BCE', exact: true }).click()
  await expect(
    page.getByRole('heading', { name: 'Begin with a civilization' }),
  ).toBeVisible()
  await page.goBack()
  await expect(
    page.getByRole('heading', { name: 'Carolingian realms' }),
  ).toBeVisible()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('Drawing the globe…')).toHaveCount(0)
  await expect(page.locator('canvas')).toBeVisible()
  await page.screenshot({
    path: 'test-results/experience-desktop.png',
    fullPage: true,
  })
})

test('supports mobile navigation without horizontal overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  await expect(page.getByRole('slider')).toBeInViewport()
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await expect(
    page.getByRole('heading', { name: 'Ancient Egypt' }),
  ).toBeVisible()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: 'test-results/experience-mobile.png',
    fullPage: true,
  })
})

test('keeps text exploration usable when WebGL is unavailable', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type.includes('webgl')) return null
      return Reflect.apply(original, this, [type, ...args])
    } as typeof HTMLCanvasElement.prototype.getContext
  })

  await page.goto('/')
  await page.getByRole('button', { name: /苏美尔及乌鲁克文化/ }).click()
  await expect(
    page.getByRole('button', { name: '早期书写的出现' }),
  ).toBeVisible()
  await expect(page.getByRole('slider')).toBeVisible()
})

test('overlapping map regions expose keyboard-accessible civilization choices', async ({
  page,
}) => {
  await page.route('**/data/bce-3500.geo.json', async (route) => {
    const response = await route.fetch()
    const regions = decodeRegions(await response.json(), 'bce-3500', atlas)
    const original = regions.features[0]
    regions.features.push({
      ...original,
      properties: { ...original.properties, civilizationId: 'egypt' },
    })
    await route.fulfill({ json: regions })
  })
  await page.goto('/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  const canvas = page.locator('canvas')
  await expect(canvas).toBeVisible()
  const point = globeTarget((await canvas.boundingBox())!, 45, 32)
  await page.mouse.click(point.x, point.y)
  const dialog = page.getByRole('dialog', {
    name: 'Several civilizations overlap here',
  })
  await expect(dialog).toBeFocused()
  const choice = dialog.getByRole('button', {
    name: 'Ancient Egypt',
    exact: true,
  })
  await choice.focus()
  await page.keyboard.press('Enter')
  await expect(dialog).toHaveCount(0)
  await expect(
    page.getByRole('heading', { name: 'Ancient Egypt' }),
  ).toBeFocused()
})

test('the skip link preserves the historical URL and the timeline stays in view', async ({
  page,
}) => {
  await page.goto('/#node=ce-2020&lang=en')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', {
    name: 'Civilizations in view',
    exact: true,
  })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(
    page.getByRole('region', { name: 'Civilizations in view', exact: true }),
  ).toBeFocused()
  expect(page.url()).toContain('node=ce-2020')
  await expect(page.getByRole('slider')).toBeInViewport()
  await page.getByRole('button', { name: '3500 BCE', exact: true }).click()
  await expect(page.getByRole('slider')).toBeInViewport()
})
