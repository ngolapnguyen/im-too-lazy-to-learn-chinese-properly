import { test, expect } from '@playwright/test'
import { PLAYER_SAVE_KEY, SETTINGS_KEY } from './game-fixtures'

const HSK1_U01 = 'hsk1-u01-numbers'

test.describe('HSK L1 walkthrough @1280', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('u01 nodes play, wrong/right input, reload restores chapter progress', async ({ page }) => {
    test.setTimeout(180_000)
    await page.goto('/')
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      null,
      { timeout: 60_000 },
    )
    await page.waitForFunction(
      (chId: string) => {
        const g = (window as unknown as { __game: { getState: () => { curriculumReady: boolean; chapters: { id: string }[] } } })
          .__game.getState()
        return g.curriculumReady && g.chapters.some((c) => c.id === chId)
      },
      HSK1_U01,
      { timeout: 90_000 },
    )
    await page.evaluate(
      ({ pk, sk, chId }) => {
        localStorage.setItem(
          pk,
          JSON.stringify({
            schemaVersion: 3,
            settings: { tutorialComplete: true, lessonsSeen: { 'ch1-zh-z-tones': true, [chId]: true } },
            progress: {
              chapterId: chId,
              nodeIndex: 0,
              hp: 8,
              combo: 0,
              bossHp: 5,
              bossRetries: 0,
              reviewQueue: [],
              completedChapters: [],
              chapterStars: {},
              lastPlayedAt: Date.now(),
            },
            savedAt: Date.now(),
            nodeAttempts: {},
          }),
        )
        localStorage.setItem(
          sk,
          JSON.stringify({
            tutorialComplete: true,
            lessonsSeen: { 'ch1-zh-z-tones': true, [chId]: true },
            lessonSlideProgress: {},
          }),
        )
      },
      { pk: PLAYER_SAVE_KEY, sk: SETTINGS_KEY, chId: HSK1_U01 },
    )
    await page.reload()
    await page.waitForFunction(
      (chId: string) => {
        const g = (window as unknown as { __game: { getState: () => { curriculumReady: boolean; chapters: { id: string }[] } } })
          .__game.getState()
        return g.curriculumReady && g.chapters.some((c) => c.id === chId)
      },
      HSK1_U01,
      { timeout: 90_000 },
    )

    await page.evaluate((chId) => {
      const g = (window as unknown as {
        __game: {
          getState: () => { chapters: { id: string }[]; persist: () => void }
          setState: (p: Record<string, unknown>) => void
        }
      }).__game
      const ch = g.getState().chapters.find((c) => c.id === chId)
      if (!ch) {
        const ids = g.getState().chapters.map((c) => c.id)
        throw new Error(`chapter missing: ${chId}; have ${ids.length}: ${ids.slice(0, 8).join(', ')}`)
      }
      g.setState({
        screen: 'playing',
        selectedChapterId: chId,
        nodeIndex: 0,
        nodeResolved: false,
        hp: 8,
      })
      g.getState().persist()
    }, HSK1_U01)

    await expect(page.getByTestId('quiz-body')).toBeVisible({ timeout: 20_000 })
    await page.getByTestId('answer-area').locator('button.ans-btn').nth(1).click()
    await page.keyboard.press('Enter')
    await expect
      .poll(
        async () => page.evaluate(() => (window as unknown as { __game: { getState: () => { nodeResolved: boolean } } }).__game.getState().nodeResolved),
        { timeout: 10_000 },
      )
      .toBe(true)

    await page.evaluate((chId) => {
      const g = (window as unknown as { __game: { setState: (p: Record<string, unknown>) => void } }).__game
      g.setState({
        screen: 'playing',
        selectedChapterId: chId,
        nodeIndex: 2,
        nodeResolved: false,
        hp: 8,
      })
    }, HSK1_U01)
    await expect(page.getByTestId('answer-area')).toBeVisible({ timeout: 15_000 })
    const hpBefore = await page.evaluate(
      () => (window as unknown as { __game: { getState: () => { hp: number } } }).__game.getState().hp,
    )
    await page.keyboard.type('zzz')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(600)
    const hpAfterWrong = await page.evaluate(
      () => (window as unknown as { __game: { getState: () => { hp: number } } }).__game.getState().hp,
    )
    expect(hpAfterWrong).toBeLessThan(hpBefore)

    const nodeCount = await page.evaluate((chId) => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string; nodes: unknown[] }[] } } }).__game
      return g.getState().chapters.find((c) => c.id === chId)?.nodes.length ?? 0
    }, HSK1_U01)

    for (let ni = 0; ni < Math.min(nodeCount, 6); ni++) {
      await page.evaluate((n) => {
        ;(window as unknown as { __game: { setState: (p: Record<string, unknown>) => void } }).__game.setState({
          screen: 'playing',
          nodeIndex: n,
          nodeResolved: false,
        })
      }, ni)
      await expect(page.getByTestId('quiz-body')).toBeVisible({ timeout: 15_000 })
      await expect(
        page.locator('.spk, [data-testid="answer-area"], .meaning, .vocab-meaning, [data-testid="content-column"]').first(),
      ).toBeVisible({ timeout: 10_000 })
    }

    await page.reload()
    await page.waitForFunction(
      () =>
        (window as unknown as { __game: { getState: () => { curriculumReady: boolean } } }).__game.getState()
          .curriculumReady,
      null,
      { timeout: 90_000 },
    )
    const progress = await page.evaluate((pk) => {
      const raw = localStorage.getItem(pk)
      return raw ? JSON.parse(raw).progress : null
    }, PLAYER_SAVE_KEY)
    expect(progress?.chapterId).toBe(HSK1_U01)
  })
})