import { test, expect } from '@playwright/test'
import { SETTINGS_KEY, bootToMenu, openIntroLesson, prepareLessonSlide, waitForGame } from './game-fixtures'

test.describe('Lap QA regression', () => {
  test.describe.configure({ mode: 'serial' })
  test.use({ viewport: { width: 1280, height: 900 } })

  test('radical deck last quiz advances lesson with Enter', async ({ page }) => {
    test.setTimeout(120_000)
    await bootToMenu(page)
    await openIntroLesson(page, 6)
    const deadline = Date.now() + 90_000
    while (Date.now() < deadline) {
      const stepTitle = await page.locator('.stepper .step.cur').textContent()
      if (stepTitle && /Ghép bộ|Ngữ pháp/.test(stepTitle)) break
      if (await page.getByTestId('radical-deck-complete').isVisible().catch(() => false)) {
        await page.keyboard.press('Enter')
        break
      }
      if (await page.getByTestId('radical-quiz').isVisible()) {
        for (const key of ['1', '2', '3', '4']) {
          await page.keyboard.press(key)
          if (await page.getByText(/Đúng — Enter/).isVisible().catch(() => false)) break
        }
      }
      await page.keyboard.press('Enter')
      await page.waitForTimeout(60)
    }
    await expect(page.locator('.stepper .step.cur')).toContainText(/Ghép bộ|Ngữ pháp/, { timeout: 15_000 })
  })

  test('Esc opens chapter map from lesson', async ({ page }) => {
    await bootToMenu(page)
    await openIntroLesson(page, 0)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible({ timeout: 10_000 })
  })

  test('HSK chapter tab updates side panel', async ({ page }) => {
    await bootToMenu(page, {
      tutorialComplete: true,
      introFoundationSkipped: true,
      lessonsSeen: { 'ch1-zh-z-tones': true },
    })
    await page.evaluate(() => {
      ;(window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game
        .getState()
        .setScreen('chapter-select')
    })
    await page.waitForFunction(
      () => {
        const ch = (window as unknown as { __game: { getState: () => { chapters: { id: string; title: string }[] } } }).__game
          .getState().chapters
        return ch.some((c) => c.id === 'hsk1-u01-numbers')
      },
      null,
      { timeout: 60_000 },
    )
    await page.getByRole('button', { name: /HSK 1 · Đơn 1|Numbers/i }).first().click()
    await expect(page.locator('.hud-meta b')).not.toHaveText(/Rừng trúc|Phát âm/)
  })

  test('review with zero due shows menu message', async ({ page }) => {
    await bootToMenu(page)
    await page.getByRole('button', { name: /Review hôm nay/i }).click()
    await expect(page.getByText(/chưa có thẻ đến hạn/i)).toBeVisible({ timeout: 10_000 })
  })

  test('grammar slide shows single 我喝水 vocab row', async ({ page }) => {
    await bootToMenu(page)
    await openIntroLesson(page, 8)
    await expect(page.getByTestId('lesson-concept-deck')).toBeVisible()
    await expect(page.locator('.vocab-hanzi', { hasText: '我喝水' })).toHaveCount(1)
    await expect(page.getByTestId('vocab-row')).toHaveCount(1)
  })

  test('stepper slide jump is clickable', async ({ page }) => {
    await bootToMenu(page)
    await openIntroLesson(page, 0)
    await page.locator('.stepper .step').filter({ hasText: 'Ngữ pháp' }).click()
    await expect(page.getByTestId('lesson-concept-deck')).toBeVisible()
  })

  test('wrong radical quiz shows feedback', async ({ page }) => {
    await bootToMenu(page)
    await openIntroLesson(page, 6)
    for (let i = 0; i < 40; i++) {
      if (await page.getByTestId('radical-quiz').isVisible()) break
      await page.keyboard.press('Enter')
    }
    await page.keyboard.press('1')
    await expect(page.getByText(/Sai — thử lại/i)).toBeVisible({ timeout: 5000 })
  })
})