import { test, expect } from '@playwright/test'
import { PLAYER_SAVE_KEY, SETTINGS_KEY, e2eGoLesson, openIntroLesson, waitForGame } from './game-fixtures'

test.describe('lesson duplicate hanzi @1280', () => {
  test.describe.configure({ mode: 'serial' })
  test.use({ viewport: { width: 1280, height: 900 } })

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(
      ({ pk, sk }) => {
        localStorage.setItem(pk, JSON.stringify({ schemaVersion: 3, progress: null, savedAt: Date.now() }))
        localStorage.setItem(
          sk,
          JSON.stringify({
            tutorialComplete: true,
            lessonsSeen: { 'ch1-zh-z-tones': false },
            lessonSlideProgress: { 'ch1-zh-z-tones': 0 },
          }),
        )
      },
      { pk: PLAYER_SAVE_KEY, sk: SETTINGS_KEY },
    )
    await page.reload()
    await waitForGame(page)
  })

  test('each intro lesson slide has at most one vocab-row per hanzi', async ({ page }) => {
    await openIntroLesson(page, 0)
    const steps = page.locator('.stepper .step')
    const n = await steps.count()
    for (let i = 0; i < n; i++) {
      await steps.nth(i).click()
      await page.waitForTimeout(60)
      const hanziTexts = await page.locator('[data-testid="vocab-row"] .vocab-hanzi').allTextContents()
      const counts = new Map<string, number>()
      for (const h of hanziTexts.map((t) => t.trim()).filter(Boolean)) {
        counts.set(h, (counts.get(h) ?? 0) + 1)
      }
      for (const [h, c] of counts) {
        expect(c, `slide ${i} duplicate ${h}`).toBeLessThanOrEqual(1)
      }
    }
  })
})