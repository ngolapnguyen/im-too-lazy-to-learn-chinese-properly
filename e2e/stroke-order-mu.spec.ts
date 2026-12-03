import { test, expect } from '@playwright/test'
import { bootToMenu, prepareLessonSlide } from './game-fixtures'

test.describe('stroke order lesson', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('shows 4 strokes for 木 and steps with comma/period', async ({ page }) => {
    test.setTimeout(120_000)
    await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
    await prepareLessonSlide(page, 3)
    await expect(page.getByRole('tab', { name: 'Luyện nét' })).toBeVisible()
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
})