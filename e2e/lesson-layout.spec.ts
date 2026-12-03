import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson, finishConceptDeckOnSlide } from './game-fixtures'

test.describe('lesson layout regression', () => {
  test('tone lesson chart + table spacing @1280', async ({ page }) => {
    test.setTimeout(180_000)
    await page.setViewportSize({ width: 1280, height: 800 })
    await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
    await e2eGoLesson(page, 'ch1-zh-z-tones', 1)
    await finishConceptDeckOnSlide(page)
    await expect(page.getByTestId('lesson-dock-next')).toBeEnabled()
    await page.keyboard.press('3')
    await expect(page.getByTestId('tone-chart-panel')).toBeVisible()
    await expect(page.getByTestId('tone-vocab-table')).toBeVisible()

    const axis = await page.locator('.tonechart text').first().evaluate((el) => {
      const fill = window.getComputedStyle(el).fill
      const rgb = fill.match(/\d+/g)?.map(Number) ?? [0, 0, 0]
      const lum = (rgb[0]! * 0.299 + rgb[1]! * 0.587 + rgb[2]! * 0.114) / 255
      return { fill, lum }
    })
    expect(axis.lum).toBeGreaterThan(0.35)

    const rows = page.locator('[data-testid="tone-vocab-table"] tbody tr')
    const count = await rows.count()
    expect(count).toBeGreaterThanOrEqual(4)
    const boxes: { top: number; bottom: number }[] = []
    for (let i = 0; i < count; i++) {
      const box = await rows.nth(i).boundingBox()
      if (box) boxes.push({ top: box.y, bottom: box.y + box.height })
    }
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i]!.top - boxes[i - 1]!.bottom).toBeGreaterThanOrEqual(2)
    }

    const spk = page.locator('[data-testid="tone-vocab-table"] .spk').first()
    const hanzi = page.locator('[data-testid="tone-vocab-table"] .hanzi').first()
    const hb = await hanzi.boundingBox()
    const sb = await spk.boundingBox()
    expect(hb && sb).toBeTruthy()
    if (hb && sb) {
      expect(sb.x - (hb.x + hb.width)).toBeGreaterThan(8)
    }

    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/lesson-tone-1280x800.png',
      fullPage: true,
    })
  })

  test('tone lesson @390 mobile', async ({ page }) => {
    test.setTimeout(180_000)
    await page.setViewportSize({ width: 390, height: 844 })
    await bootToMenu(page, { tutorialComplete: true, lessonsSeen: {} })
    await e2eGoLesson(page, 'ch1-zh-z-tones', 1)
    await finishConceptDeckOnSlide(page)
    await expect(page.getByTestId('lesson-dock-next')).toBeEnabled()
    await page.keyboard.press('3')
    await expect(page.getByTestId('tone-chart-panel')).toBeVisible()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/lesson-tone-390x844.png',
      fullPage: true,
    })
  })
})