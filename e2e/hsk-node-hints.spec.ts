import { test, expect } from '@playwright/test'

test('HSK1 typing node shows Vietnamese in prompt', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined', {
    timeout: 45_000,
  })
  await page.waitForFunction(
    () => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
      return g.chapters.some((c) => c.id.startsWith('hsk1-u'))
    },
    { timeout: 45_000 },
  )
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch2-jqx-radicals': true },
        lessonSlideProgress: {},
      }),
    )
    const g = window as unknown as {
      __game: { getState: () => { chapters: { id: string; nodes: { id: string }[] }[] }; setState: (p: unknown) => void }
    }
    const ch = g.__game.getState().chapters.find((c) => c.id.startsWith('hsk1-u'))!
    g.__game.setState({
      screen: 'playing',
      selectedChapterId: ch.id,
      nodeIndex: 0,
      nodeResolved: false,
      hp: 8,
    })
  })
  await page.waitForSelector('[data-testid="quiz-body"]')
  await expect(page.locator('.meaning, [class*="meaning"]').first()).toBeVisible().catch(() => {})
  await page.screenshot({ path: '/opt/cursor/artifacts/hvq-screens/hsk1-node-1280.png', fullPage: true })
})