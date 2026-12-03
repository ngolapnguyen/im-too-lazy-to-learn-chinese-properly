import { test, expect } from '@playwright/test'
import { bootToMenu, prepareLessonSlide } from './game-fixtures'

test.describe('intro foundation lessons @1280', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('stepper list + initial-pairs drills with audio', async ({ page }) => {
    test.setTimeout(120_000)
    await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
    await prepareLessonSlide(page, 0)

    const stepper = page.locator('.stepper .step')
    await expect(stepper).toHaveCount(9)
    await expect(stepper.nth(5)).toContainText('Âm đầu hay lẫn')

    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-stepper-list-1280.png',
      fullPage: true,
    })

    await prepareLessonSlide(page, 5)
    await expect(page.locator('.stepper .step.cur')).toContainText('Âm đầu')
    await expect(page.getByTestId('lesson-minimal-pairs')).toBeVisible()
    const drills = page.getByTestId('lesson-minimal-pairs').locator('.panel.inset')
    await expect(drills).toHaveCount(4)

    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-initial-pairs-slide-1280.png',
      fullPage: true,
    })

    await drills.nth(1).scrollIntoViewIfNeeded()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-slide7-ch-c-sh-s-1280.png',
      fullPage: false,
    })
    await drills.nth(3).scrollIntoViewIfNeeded()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-slide8-b-p-1280.png',
      fullPage: false,
    })

    await page.evaluate(() => {
      ;(window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game
        .getState()
        .setScreen('chapter-select')
    })
    await expect(page.getByTestId('skip-intro-foundation')).toBeVisible()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-map-skip-banner-1280.png',
      fullPage: true,
    })
  })
})