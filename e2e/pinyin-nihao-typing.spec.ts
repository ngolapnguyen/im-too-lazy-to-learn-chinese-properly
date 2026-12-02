import { test, expect } from '@playwright/test'
import { chapterNodeIndex } from './game-fixtures'

test('multi-syllable 你好 slots at 1280x800', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': true },
        timerOn: false,
        autoPlay: false,
      }),
    )
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 2,
      nodeResolved: false,
      paused: false,
      hp: 8,
    })
  })
  await page.waitForSelector('[data-testid="pinyin-slots-multi"]')
  await page.locator('input[aria-label="Gõ pinyin"]').focus()
  await page.keyboard.type('ni3hao')
  await expect(page.locator('.syllable-card')).toHaveCount(2)
  await expect(page.getByText('nǐ hao')).toBeVisible()
  await page.screenshot({ path: '/opt/cursor/artifacts/hvq-screens/pinyin-nihao-mid-1280x800.png', fullPage: true })
  const ni = chapterNodeIndex('ch1-zh-z-tones', 'ch1-n03')
  expect(ni).toBe(2)
})