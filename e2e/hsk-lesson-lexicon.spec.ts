import { test, expect } from '@playwright/test'

test('HSK1 lesson slide shows Hán-Việt panel', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined', {
    timeout: 45_000,
  })
  await page.waitForFunction(
    () => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
      return g.chapters.some((c) => c.id === 'hsk1-u01-numbers')
    },
    { timeout: 45_000 },
  )
  const chapterId = 'hsk1-u01-numbers'
  await page.evaluate((id) => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({ tutorialComplete: true, lessonsSeen: {}, lessonSlideProgress: {} }),
    )
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'lesson',
      selectedChapterId: id,
    })
  }, chapterId)
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press(']')
    await page.waitForTimeout(80)
  }
  const panel = page.getByTestId('hsk-lexicon-panel')
  await expect(panel).toBeVisible({ timeout: 8000 })
  await expect(panel.getByText(/Hán-Việt:/)).toBeVisible()
  await page.screenshot({ path: '/opt/cursor/artifacts/hvq-screens/hsk1-lesson-lexicon-1280.png', fullPage: true })
  expect(chapterId).toMatch(/^hsk1-u/)
})