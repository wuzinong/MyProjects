import { expect, test } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { globeTarget } from './globe-target'

declare global {
  interface Window {
    historyMetrics: {
      buffers: Set<WebGLBuffer>
      textures: Set<WebGLTexture>
      draws: number
    }
  }
}

test('complete-node traversal releases GPU resources and stops drawing while idle', async ({
  page,
}, testInfo) => {
  test.setTimeout(120000)
  await page.addInitScript(() => {
    window.historyMetrics = {
      buffers: new Set(),
      textures: new Set(),
      draws: 0,
    }
    const prototype = WebGL2RenderingContext.prototype
    const createBuffer = prototype.createBuffer
    const deleteBuffer = prototype.deleteBuffer
    const createTexture = prototype.createTexture
    const deleteTexture = prototype.deleteTexture
    const drawElements = prototype.drawElements
    prototype.createBuffer = function () {
      const buffer = createBuffer.call(this)
      if (buffer) window.historyMetrics.buffers.add(buffer)
      return buffer
    }
    prototype.deleteBuffer = function (buffer) {
      if (buffer) window.historyMetrics.buffers.delete(buffer)
      return deleteBuffer.call(this, buffer)
    }
    prototype.createTexture = function () {
      const texture = createTexture.call(this)
      if (texture) window.historyMetrics.textures.add(texture)
      return texture
    }
    prototype.deleteTexture = function (texture) {
      if (texture) window.historyMetrics.textures.delete(texture)
      return deleteTexture.call(this, texture)
    }
    prototype.drawElements = function (mode, count, type, offset) {
      window.historyMetrics.draws++
      return drawElements.call(this, mode, count, type, offset)
    }
  })
  await page.goto('/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  await expect
    .poll(() => page.evaluate(() => window.historyMetrics.draws))
    .toBeGreaterThan(0)
  await expect(page.getByText('Loading civilization regions…')).toHaveCount(0)
  // Warm up again after StrictMode's mount-time effect cleanup.
  await page.getByRole('button', { name: /Ancient Egypt/ }).click()
  await page.getByRole('button', { name: 'Close details' }).click()
  await expect
    .poll(() => page.evaluate(() => window.historyMetrics.buffers.size))
    .toBeGreaterThan(4)
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(null))),
      ),
  )
  const sample = () =>
    page.evaluate(() => ({
      buffers: window.historyMetrics.buffers.size,
      textures: window.historyMetrics.textures.size,
      draws: window.historyMetrics.draws,
    }))
  const baseline = await sample()
  const slider = page.getByRole('slider')
  for (let pass = 0; pass < 2; pass++) {
    await slider.focus()
    await slider.press('Home')
    for (let index = 1; index < 24; index++) {
      await slider.press('ArrowRight')
      await expect(slider).toHaveValue(String(index))
      await expect(page.getByText('Loading civilization regions…')).toHaveCount(
        0,
      )
    }
  }
  await slider.press('Home')
  await expect(page.getByText('Loading civilization regions…')).toHaveCount(0)
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(null))),
      ),
  )
  const afterTraversal = await sample()
  await page.waitForTimeout(300)
  const afterIdle = await sample()
  const renderer = await page
    .locator('canvas')
    .evaluate((canvas: HTMLCanvasElement) => {
      const gl = canvas.getContext('webgl2')!
      const extension = gl.getExtension('WEBGL_debug_renderer_info')
      return extension
        ? String(gl.getParameter(extension.UNMASKED_RENDERER_WEBGL))
        : 'Not exposed'
    })
  await writeFile(
    testInfo.outputPath('gpu-metrics.json'),
    JSON.stringify(
      {
        baseline,
        afterTraversal,
        afterIdle,
        renderer,
        viewport: page.viewportSize(),
        traversals: 2,
      },
      null,
      2,
    ),
  )
  expect(afterIdle.buffers).toBeLessThanOrEqual(baseline.buffers + 12)
  expect(afterIdle.textures).toBeLessThanOrEqual(baseline.textures + 2)
  expect(afterIdle.draws - afterTraversal.draws).toBeLessThanOrEqual(2)
})

test('mobile touch selects an actual region and two-finger zoom changes the globe', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4173/#node=bce-3500&lang=en')
  await page.waitForLoadState('networkidle')
  const canvas = page.locator('canvas')
  await expect(canvas).toBeVisible()
  let box = (await canvas.boundingBox())!
  const point = globeTarget(box, 45, 32)
  await page.touchscreen.tap(point.x, point.y)
  await expect(
    page.getByRole('heading', { name: 'Sumer and Uruk culture' }),
  ).toBeVisible()
  await canvas.scrollIntoViewIfNeeded()
  box = (await canvas.boundingBox())!
  const before = await canvas.screenshot()
  const cdp = await context.newCDPSession(page)
  const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [
      { x: center.x - 25, y: center.y, id: 0 },
      { x: center.x + 25, y: center.y, id: 1 },
    ],
  })
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [
      { x: center.x - 70, y: center.y, id: 0 },
      { x: center.x + 70, y: center.y, id: 1 },
    ],
  })
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  })
  await expect
    .poll(async () => (await canvas.screenshot()).equals(before))
    .toBe(false)
  await context.close()
})

test('storage denial and clipboard failure are explicit, not false success', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage denied', 'SecurityError')
      },
    })
    Object.defineProperty(navigator, 'clipboard', { value: undefined })
  })
  await page.goto('/#node=bce-3500&lang=en')
  await expect(
    page.getByText(/Language preference could not be saved/),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Share ↗' }).click()
  await expect(page.getByLabel('Share link for manual copying')).toHaveValue(
    /node=bce-3500/,
  )
})
