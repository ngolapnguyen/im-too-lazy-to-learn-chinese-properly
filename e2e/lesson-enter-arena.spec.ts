import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'
import { completeConceptDeckAndEnterArena } from './lesson-complete-helpers'

test.describe('lesson last slide → vào ải', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  test('ch1 slide Ngữ pháp: Enter starts chapter after concept deck', async ({ page }) => {
    test.setTimeout(60_000)
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 8)
    await expect(page.getByTestId('lesson-dock-next')).toHaveText(/Vào ải/)
    await completeConceptDeckAndEnterArena(page)
    await expect(page.getByTestId('lesson-dock-enter-arena-hint')).toBeVisible()
    await expect(page.getByTestId('content-column')).toBeVisible({ timeout: 15_000 })
  })
})