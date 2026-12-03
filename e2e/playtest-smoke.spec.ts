import { test, expect } from '@playwright/test'

const PLAYER_SAVE_KEY = 'hvn-player-save-v3'

test.describe('playtest sweep', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test.beforeEach(async ({ page }) => {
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
  })

  test('menu → settings → menu', async ({ page }) => {
    await page.getByRole('button', { name: /Cài đặt/ }).waitFor({ timeout: 20_000 })
    await page.keyboard.press('s')
    await expect(page.getByText(/Âm thanh/i)).toBeVisible()
    await page.getByRole('button', { name: /Quay lại|Xong/i }).first().click()
    await expect(page.getByRole('navigation', { name: 'Menu chính' })).toBeVisible()
  })

  test('chapter select loads map', async ({ page }) => {
    await page.getByText('Chơi từ đầu').waitFor({ timeout: 20_000 })
    await page.getByText('Chơi từ đầu').click()
    await expect(page.getByText(/HSK|Phát âm|Bản đồ/i).first()).toBeVisible({ timeout: 20_000 })
  })
})