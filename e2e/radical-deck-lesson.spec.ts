import { test, expect } from '@playwright/test'

test.describe('interactive radical deck @1280', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('ch1 radical slide shows one card at a time', async ({ page }) => {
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

    await page.keyboard.press('Enter')
    await page.keyboard.press('3')
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Enter')
    }

    await expect(page.locator('.stepper .step.cur')).toContainText('bộ thủ')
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