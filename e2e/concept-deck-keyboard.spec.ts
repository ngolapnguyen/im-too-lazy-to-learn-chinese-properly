import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'

test.describe('concept deck keyboard', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  test('Ghép bộ thủ slide: ArrowRight advances 1/2 → 2/2', async ({ page }) => {
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 7)
    await expect(page.getByTestId('lesson-concept-deck')).toBeVisible()
    const counter = page.getByTestId('slide-deck-counter')
    await expect(counter).toHaveText('1/2')
    await page.keyboard.press('ArrowRight')
    await expect(counter).toHaveText('2/2', { timeout: 3000 })
  })

  test('Ghép bộ thủ: compose hidden until deck done', async ({ page }) => {
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 7)
    await expect(page.getByTestId('radical-compose-panel')).toHaveCount(0)
    await expect(page.getByTestId('stroke-order-panel')).toHaveCount(0)
    await page.keyboard.press('ArrowRight')
    await expect(page.getByTestId('slide-deck-counter')).toHaveText('2/2')
    await page.keyboard.press('Enter')
    await expect(page.getByTestId('radical-compose-panel')).toBeVisible()
    await expect(page.getByTestId('stroke-order-panel')).toBeVisible()
  })

  test('Ghép bộ thủ @1024x594 after stepper focus', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 594 })
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 7)
    await page.locator('.stepper .step.cur').focus()
    const counter = page.getByTestId('slide-deck-counter')
    await page.keyboard.press('ArrowRight')
    await expect(counter).toHaveText('2/2', { timeout: 3000 })
  })
})