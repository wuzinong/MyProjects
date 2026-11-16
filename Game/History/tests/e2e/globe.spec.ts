import { expect, test } from '@playwright/test'

test('real WebGL supports region picking, overlap and drag suppression', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/tests/fixtures/globe.html')
  await page.waitForLoadState('networkidle')
  const canvas = page.locator('canvas')
  await expect(canvas).toBeVisible()
  const output = page.getByTestId('selection')
  const x = Number(await output.getAttribute('data-target-x'))
  const y = Number(await output.getAttribute('data-target-y'))
  await page.mouse.move(x, y)
  await expect(canvas).toHaveCSS('cursor', 'pointer')
  await canvas.click({ position: { x, y } })
  await expect(output).toHaveText('sumer')
  await page.getByRole('button', { name: 'Overlap fixture' }).click()
  await canvas.click({ position: { x, y } })
  await expect(output).toContainText('overlap')
  const beforeDrag = await output.textContent()
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 170, y + 40, { steps: 12 })
  await page.mouse.up()
  await expect(output).toHaveText(beforeDrag ?? '')
  await page.screenshot({ path: 'test-results/globe.png' })
  expect(errors).toEqual([])
})
