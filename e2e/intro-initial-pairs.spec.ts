import { test, expect } from '@playwright/test'

test.describe('intro foundation lessons @1280', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('stepper list + initial-pairs drills with audio', async ({ page }) => {
    await page.goto('/')
    await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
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

    const stepper = page.locator('.stepper .step')
    await expect(stepper).toHaveCount(9)
    await expect(stepper.nth(5)).toContainText('Âm đầu hay lẫn')

    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-stepper-list-1280.png',
      fullPage: true,
    })

    await page.keyboard.press('Enter')
    await page.keyboard.press('3')
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Enter')
    }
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
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
        screen: 'chapter-select',
      })
    })
    await expect(page.getByTestId('skip-intro-foundation')).toBeVisible()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/intro-map-skip-banner-1280.png',
      fullPage: true,
    })
  })
})