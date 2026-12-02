import { test, expect } from '@playwright/test'

test('arrow review shows read-only panel', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': true },
        timerOn: false,
      }),
    )
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 4,
      nodeResolved: false,
      paused: false,
      hp: 8,
      nodeAttempts: { 'ch1-n01': { success: true, detail: 'Đúng' } },
    })
  })
  await page.waitForSelector('[data-testid="quiz-body"]')
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('[data-testid="node-review-panel"]')).toBeVisible()
  await page.screenshot({ path: '/opt/cursor/artifacts/hvq-screens/review-mode-1280x800.png', fullPage: true })
  await page.keyboard.press('ArrowRight')
  await expect
    .poll(async () => page.evaluate(() => (window as unknown as { __game: { getState: () => { viewNodeIndex: number | null } } }).__game.getState().viewNodeIndex))
    .toBeNull()
  await expect(page.locator('[data-testid="node-review-panel"]')).toHaveCount(0)
})