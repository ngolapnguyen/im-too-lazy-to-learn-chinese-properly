import { test, expect } from '@playwright/test'
import { bootToMenu, prepareLessonSlide } from './game-fixtures'

test.describe('interactive radical deck @1280', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('ch1 radical slide shows one card at a time', async ({ page }) => {
    await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
    await prepareLessonSlide(page, 6)
    await expect(page.locator('.stepper .step.cur')).toContainText(/bộ thủ|thủ đầu/i)
    await expect(page.getByTestId('lesson-concept-deck')).toHaveCount(0)
    await expect(page.getByTestId('lesson-radical-deck')).toBeVisible()
    await expect(page.getByTestId('slide-deck-counter')).toContainText('Bộ 1/20')
    await expect(page.getByTestId('radical-card')).toBeVisible()
    await expect(page.getByTestId('radical-card').locator('.t-hanzi-xl')).toContainText('人')
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/radical-deck-card1-1280.png',
      fullPage: true,
    })

    await page.keyboard.press('ArrowRight')
    await expect(page.getByTestId('radical-card').locator('.t-hanzi-xl')).toContainText('木')
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/radical-deck-card2-1280.png',
      fullPage: false,
    })
  })
})