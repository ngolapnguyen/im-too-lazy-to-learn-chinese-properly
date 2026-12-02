import { test, expect } from '@playwright/test'

test('fresh save lands on chapter 1 lesson, not quiz', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    localStorage.clear()
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: {},
        difficulty: 'easy',
        fontSize: 'm',
        reducedMotion: true,
        timerOn: false,
      }),
    )
  })
  await page.reload()
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
  await expect(page.locator('header b').filter({ hasText: 'Bài học · Chương 1' })).toBeVisible({ timeout: 15000 })
  await expect(page.getByText('Sư phụ Lý')).toBeVisible()
  await expect(page.locator('[data-testid="answer-area"]')).toHaveCount(0)
})