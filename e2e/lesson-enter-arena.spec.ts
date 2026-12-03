import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'

test.describe('lesson last slide → vào ải', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  test('ch1 slide Ngữ pháp: Enter starts chapter after concept deck', async ({ page }) => {
    test.setTimeout(60_000)
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 8)
    await expect(page.getByTestId('lesson-dock-next')).toHaveText(/Vào ải/)
    await page.keyboard.press('ArrowRight')
    await expect(page.getByTestId('slide-deck-counter')).toHaveText('2/2')
    await page.keyboard.press('Enter')
    await expect(page.getByTestId('lesson-dock-next')).toBeEnabled({ timeout: 10_000 })
    await expect(page.getByTestId('lesson-dock-enter-arena-hint')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect
      .poll(
        async () =>
          page.evaluate(
            () => (window as unknown as { __game: { getState: () => { screen: string } } }).__game.getState().screen,
          ),
        { timeout: 15_000 },
      )
      .toBe('playing')
    await expect(page.getByTestId('content-column')).toBeVisible({ timeout: 15_000 })
  })
})