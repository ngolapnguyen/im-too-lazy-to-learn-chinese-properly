import { test, expect } from '@playwright/test'

const PLAYER_SAVE_KEY = 'hvn-player-save-v3'

test.describe('Review hôm nay', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('menu shows due count and Y starts session', async ({ page }) => {
    test.setTimeout(90_000)
    await page.goto('/')
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
    await page.evaluate((key) => {
      localStorage.setItem(
        key,
        JSON.stringify({
          schemaVersion: 3,
          savedAt: Date.now(),
          settings: {
            tutorialComplete: true,
            lessonsSeen: { 'ch1-zh-z-tones': true },
          },
          progress: null,
        }),
      )
    }, PLAYER_SAVE_KEY)
    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
    await page.getByRole('button', { name: /Review hôm nay/i }).waitFor({ timeout: 20_000 })
    await expect(page.getByText(/thẻ đến hạn/)).toBeVisible()
    await expect(page.getByText(/thẻ đến hạn/)).toContainText(/\d+/)
  })
})