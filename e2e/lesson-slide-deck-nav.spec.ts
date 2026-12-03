import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'

const CH1_SLIDES = 9

for (const width of [1024, 1280, 1440] as const) {
  test.describe(`intro ch1 slide deck navigation @${width}`, () => {
    test.use({ viewport: { width, height: 900 } })

    for (let slideIdx = 0; slideIdx < CH1_SLIDES; slideIdx++) {
      test(`slide ${slideIdx}: at most one deck nav counter`, async ({ page }) => {
        await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
        await e2eGoLesson(page, 'ch1-zh-z-tones', slideIdx)

        const concept = await page.getByTestId('lesson-concept-deck').count()
        const radical = await page.getByTestId('lesson-radical-deck').count()
        expect(concept + radical).toBeLessThanOrEqual(1)
        if (radical > 0) expect(concept).toBe(0)

        const navHints = await page.getByTestId('slide-deck-nav-hint').count()
        expect(navHints).toBeLessThanOrEqual(1)

        if (slideIdx === 6) {
          await expect(page.getByTestId('lesson-radical-deck')).toBeVisible()
          await expect(page.getByTestId('lesson-concept-deck')).toHaveCount(0)
          await expect(page.getByTestId('slide-deck-counter')).toContainText('Bộ 1/20')
          await expect(page.getByTestId('radical-card')).toBeVisible()
        }

        await page.screenshot({
          path: `/opt/cursor/artifacts/hvq-screens/ch1-slide-${slideIdx}-${width}.png`,
          fullPage: true,
        })
      })
    }
  })
}