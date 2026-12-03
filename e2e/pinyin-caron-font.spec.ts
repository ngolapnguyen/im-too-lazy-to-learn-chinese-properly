import { test, expect } from '@playwright/test'
import { bootPlayingNode, bootToMenu } from './game-fixtures'

test.describe('Pinyin tone marks (caron) @1280', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('third-tone caron renders with mono pinyin role', async ({ page }) => {
    test.setTimeout(120_000)
    await bootToMenu(page)
    await bootPlayingNode(page, 'ch1-n09')
    await page.getByTestId('answer-area').waitFor({ timeout: 25_000 })
    const pinyinLine = page.locator('.ans .a-pinyin, .ans .a-text').filter({ hasText: /mǎ/ }).first()
    await expect(pinyinLine).toBeVisible({ timeout: 15_000 })
    const font = await pinyinLine.evaluate((el) => getComputedStyle(el).fontFamily)
    expect(font.toLowerCase()).toContain('ibm plex mono')
    await page.screenshot({
      path: '/opt/cursor/artifacts/hvq-screens/pinyin-caron-ibm-plex-1280.png',
      fullPage: false,
    })
  })
})