import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'

test.describe('keymap — one key per context', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('menu: Y is review, footer matches catalog', async ({ page }) => {
    await bootToMenu(page)
    await expect(page.getByTestId('menu-dock-hints')).toContainText('Review hôm nay')
    await expect(page.getByTestId('menu-dock-hints')).toContainText('Y')
  })

  test('lesson slide: ] advances, ArrowRight does not change slide frame', async ({ page }) => {
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 5)
    const curStep = page.locator('.stepper .step.cur')
    await expect(curStep).toBeVisible()
    const before = (await curStep.textContent()) ?? ''
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(120)
    expect((await curStep.textContent()) ?? '').toBe(before)
    await page.keyboard.press(']')
    await expect(curStep).not.toHaveText(before, { timeout: 5000 })
    await expect(page.getByTestId('lesson-dock-hints')).toContainText(']')
    await expect(page.getByTestId('lesson-dock-hints')).not.toContainText('ArrowRight')
  })

  test('settings lists full keymap help', async ({ page }) => {
    await bootToMenu(page)
    await page.keyboard.press('s')
    await page.waitForURL(/\//)
    await expect(page.getByTestId('keymap-help')).toBeVisible()
    await expect(page.getByTestId('keymap-help')).toContainText('Menu chính')
    await expect(page.getByTestId('keymap-help')).toContainText('Bài học (khung trang)')
  })

  test('radical deck: ArrowRight moves card, not lesson slide', async ({ page }) => {
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 6)
    const slideStep = page.locator('.stepper .step.cur')
    await expect(slideStep).toContainText(/bộ thủ|20 bộ/i)
    const radical = page.getByTestId('lesson-radical-deck')
    if (!(await radical.isVisible().catch(() => false))) {
      test.skip(true, 'slide 6 has no radical deck in this build')
    }
    const counter = page.getByTestId('lesson-radical-deck').getByText(/Bộ\s+\d+\/\d+/i)
    const before = await counter.textContent()
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(80)
    const after = await counter.textContent()
    expect(after).not.toBe(before)
    await expect(slideStep).toContainText(/bộ thủ|20 bộ/i)
  })
})