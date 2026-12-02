import { test, expect } from '@playwright/test'

async function openAudioQuiz(page: import('@playwright/test').Page) {
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
  await page.evaluate(() => {
    const game = (window as unknown as { __game: { getState: () => unknown; setState: (p: unknown) => void } }).__game
    const settingsRaw = localStorage.getItem('chinese-puzzle-settings-v2')
    const settings = settingsRaw
      ? JSON.parse(settingsRaw)
      : { tutorialComplete: true, autoPlay: false, timerOn: false }
    localStorage.setItem('chinese-puzzle-settings-v2', JSON.stringify({ ...settings, tutorialComplete: true, autoPlay: false, timerOn: false }))
    game.setState({
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 0,
      hp: 8,
      bossHp: 5,
      nodeResolved: false,
      paused: false,
      lastMessage: null,
      timerStartedAt: null,
    })
  })
  await page.waitForSelector('[data-testid="answer-row"]')
}

test('answer row spans full content column width', async ({ page }) => {
  await openAudioQuiz(page)
  const area = page.locator('[data-testid="answer-area"]')
  const row = page.locator('[data-testid="answer-row"]').first()
  const borderW = (el: Element) => el.getBoundingClientRect().width
  const areaW = await area.evaluate(borderW)
  const rowW = await row.evaluate(borderW)
  expect(Math.abs(rowW - areaW)).toBeLessThan(2)
  const areaContentW = await area.evaluate((el) => el.clientWidth)
  const columnContentW = await page
    .locator('[data-testid="content-column"]')
    .evaluate((col) => {
      const area = col.querySelector('[data-testid="answer-area"]')
      return area?.parentElement?.clientWidth ?? col.clientWidth
    })
  expect(Math.abs(areaContentW - columnContentW)).toBeLessThan(2)
})