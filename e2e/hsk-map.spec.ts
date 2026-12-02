import { test, expect } from '@playwright/test'

test('HSK map shows level 1 unit and locked level 2', async ({ page }) => {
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
  const hsk2Index = await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': true, 'ch2-jqx-radicals': true },
        lessonSlideProgress: { 'ch2-jqx-radicals': 99 },
      }),
    )
    const g = window as unknown as {
      __game: {
        getState: () => { chapters: { id: string }[] }
        setState: (p: unknown) => void
      }
    }
    const chs = g.__game.getState().chapters
    const hsk1 = chs.findIndex((c) => c.id.startsWith('hsk1-u'))
    const hsk2 = chs.findIndex((c) => c.id === 'hsk2-coming-soon')
    g.__game.setState({
      screen: 'chapter-select',
      menuIndex: hsk1,
      completedChapters: ['ch1-zh-z-tones', 'ch2-jqx-radicals'],
    })
    return hsk2
  })
  await expect(page.locator('header').getByText(/HSK 1/)).toBeVisible()
  await page.evaluate((idx) => {
    ;(window as unknown as { __game: { setState: (p: { menuIndex: number }) => void } }).__game.setState({
      menuIndex: idx,
    })
  }, hsk2Index)
  await expect(page.getByRole('button', { name: /HSK 2.*sắp có/i })).toBeVisible()
  await page.screenshot({ path: '/opt/cursor/artifacts/hvq-screens/hsk-map-1280.png', fullPage: true })
})