import { test, expect } from '@playwright/test'

test.describe('lesson layout regression', () => {
  test('tone lesson chart + table spacing @1280', async ({ page }) => {
    await page.goto('/')
    await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
    await page.evaluate(() => {
      localStorage.setItem(
        'chinese-puzzle-settings-v2',
        JSON.stringify({ tutorialComplete: true, lessonsSeen: {} }),
      )
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
        screen: 'lesson',
        selectedChapterId: 'ch1-zh-z-tones',
      })
    })
    await page.keyboard.press('ArrowRight')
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
    await page.goto('/')
    await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
    await page.evaluate(() => {
      localStorage.setItem(
        'chinese-puzzle-settings-v2',
        JSON.stringify({ tutorialComplete: true }),
      )
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
        screen: 'lesson',
        selectedChapterId: 'ch1-zh-z-tones',
      })
    })
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('3')
    await expect(page.getByTestId('tone-chart-panel')).toBeVisible()
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/lesson-tone-390x844.png',
      fullPage: true,
    })
  })
})