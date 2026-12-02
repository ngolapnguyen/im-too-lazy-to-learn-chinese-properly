import { test, expect } from '@playwright/test'

async function openStrokeLesson(page: import('@playwright/test').Page) {
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined', {
    timeout: 45_000,
  })
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({ tutorialComplete: true, lessonsSeen: {}, lessonSlideProgress: {} }),
    )
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'lesson',
      selectedChapterId: 'ch1-zh-z-tones',
    })
  })
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('3')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
}

test('stroke order shows 4 strokes for 木 and steps with comma/period', async ({ page }) => {
  test.setTimeout(60_000)
  await openStrokeLesson(page)
  const main = page.getByTestId('stroke-order-primary')
  await expect(main).toBeVisible({ timeout: 10_000 })
  await expect(main).toHaveAttribute('data-strokes', '4')
  await expect(main).toHaveAttribute('data-step', '0')
  await page.keyboard.press('.')
  await expect(main).toHaveAttribute('data-step', '1')
  await page.waitForTimeout(350)
  await page.screenshot({
    path: '/opt/cursor/artifacts/hvq-screens/stroke-lesson-mu-mid-1280.png',
    fullPage: true,
  })
})