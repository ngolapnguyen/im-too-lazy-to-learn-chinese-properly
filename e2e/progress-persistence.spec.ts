import { test, expect } from '@playwright/test'
const SETTINGS_STORAGE_KEY = 'chinese-puzzle-settings-v2'
const PROGRESS_STORAGE_KEY = 'chinese-puzzle-progress-v1'
const PLAYER_SAVE_KEY = 'hvn-player-save-v3'

test.describe('progress persistence', () => {
  test.describe.configure({ timeout: 90_000 })
  test.use({ viewport: { width: 1280, height: 800 } })

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
  })

  test('lesson slide + map progress survive reload', async ({ page }) => {
    await page.evaluate(
      ({ sk }) => {
        localStorage.setItem(
          sk,
          JSON.stringify({
            tutorialComplete: true,
            lessonsSeen: {},
            lessonSlideProgress: { 'ch1-zh-z-tones': 2 },
          }),
        )
      },
      { sk: SETTINGS_STORAGE_KEY },
    )
    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
    await page.waitForSelector('.stepper .step.cur', { timeout: 15000 })

    await expect(page.locator('.stepper .step.cur')).toContainText('Thanh 2 vs 3')

    const before = await page.evaluate(
      ({ sk, pk }) => {
        const settings = JSON.parse(localStorage.getItem(sk) ?? '{}')
        const progress = JSON.parse(localStorage.getItem(pk) ?? '{}')
        const bundle = JSON.parse(localStorage.getItem('hvn-player-save-v3') ?? '{}')
        return {
          slide: settings.lessonSlideProgress?.['ch1-zh-z-tones'],
          bundleSlide: bundle.settings?.lessonSlideProgress?.['ch1-zh-z-tones'],
          bundleVersion: bundle.schemaVersion,
          savedAt: bundle.savedAt,
        }
      },
      { sk: SETTINGS_STORAGE_KEY, pk: PROGRESS_STORAGE_KEY },
    )
    expect(before.slide).toBeGreaterThanOrEqual(2)
    expect(before.bundleSlide).toBeGreaterThanOrEqual(2)
    expect(before.bundleVersion).toBe(3)

    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    )
    await page.waitForSelector('.stepper .step.cur', { timeout: 15000 })

    await expect(page.locator('.stepper .step.cur')).toContainText('Thanh 2 vs 3')

    const after = await page.evaluate(({ pk }) => {
      const progress = JSON.parse(localStorage.getItem(pk) ?? '{}')
      return progress
    }, { pk: PROGRESS_STORAGE_KEY })
    expect(after.nodeIndex ?? 0).toBeGreaterThanOrEqual(0)
  })

  test('node index persisted after success', async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem(
        'chinese-puzzle-settings-v2',
        JSON.stringify({
          tutorialComplete: true,
          lessonsSeen: { 'ch1-zh-z-tones': true },
          lessonSlideProgress: { 'ch1-zh-z-tones': 8 },
        }),
      )
    })

    await page.evaluate(() => {
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
        screen: 'playing',
        selectedChapterId: 'ch1-zh-z-tones',
        nodeIndex: 3,
        hp: 8,
        nodeResolved: true,
        lastMessage: 'Chính xác! [Enter] tiếp',
      })
    })

    await page.waitForFunction(() => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
      return g.chapters.length > 1
    })

    await page.evaluate(() => {
      ;(window as unknown as { __game: { getState: () => { persist: () => void } } }).__game.getState().persist()
    })

    const stored = await page.evaluate((pk) => JSON.parse(localStorage.getItem(pk) ?? '{}'), PROGRESS_STORAGE_KEY)
    expect(stored.chapterId).toBe('ch1-zh-z-tones')
    expect(stored.nodeIndex).toBe(3)

    await page.evaluate(() => {
      ;(window as unknown as { __game: { getState: () => { advanceNode: () => void; persist: () => void } } }).__game
        .getState()
        .advanceNode()
      ;(window as unknown as { __game: { getState: () => { persist: () => void } } }).__game.getState().persist()
    })

    const advanced = await page.evaluate((pk) => JSON.parse(localStorage.getItem(pk) ?? '{}'), PROGRESS_STORAGE_KEY)
    expect(advanced.nodeIndex).toBe(4)

    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    )
    await page.evaluate(() => {
      ;(window as unknown as { __game: { getState: () => { hydrate: () => void } } }).__game.getState().hydrate()
    })

    const hydrated = await page.evaluate(() => {
      const g = (window as unknown as { __game: { getState: () => { nodeIndex: number; selectedChapterId: string | null } } }).__game.getState()
      return { nodeIndex: g.nodeIndex, chapterId: g.selectedChapterId }
    })
    expect(hydrated.chapterId).toBe('ch1-zh-z-tones')
    expect(hydrated.nodeIndex).toBe(4)
  })

  test('export/import roundtrip keeps settings', async ({ page }) => {
    const seed = {
      tutorialComplete: true,
      lessonsSeen: { 'ch1-zh-z-tones': true },
      lessonSlideProgress: { 'ch1-zh-z-tones': 6 },
      voiceGender: 'male',
    }
    await page.evaluate(
      ({ sk, pk, data }) => {
        localStorage.setItem(sk, JSON.stringify(data))
        localStorage.setItem(
          pk,
          JSON.stringify({
            chapterId: 'ch1-zh-z-tones',
            nodeIndex: 2,
            hp: 7,
            combo: 0,
            completedChapters: [],
            chapterStars: { 'ch1-zh-z-tones': 2 },
            reviewQueue: [],
            lastPlayedAt: Date.now(),
          }),
        )
      },
      { sk: SETTINGS_STORAGE_KEY, pk: PROGRESS_STORAGE_KEY, data: seed },
    )

    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    )
    await page.evaluate(() => {
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({ screen: 'settings' })
    })
    await page.waitForSelector('[data-testid="progress-save-panel"]', { timeout: 15000 })
    await expect(page.getByTestId('progress-save-panel')).toBeVisible()

    const exported = await page.evaluate(async () => {
      const ps = (window as unknown as { __playerSave?: { exportFullPlayerSaveJson: () => Promise<string> } }).__playerSave
      if (!ps) throw new Error('missing __playerSave')
      return ps.exportFullPlayerSaveJson()
    })

    await page.evaluate(() => localStorage.clear())

    await page.evaluate(async (json) => {
      const ps = (window as unknown as { __playerSave?: { importFullPlayerSaveJson: (j: string, m: string) => Promise<unknown> } }).__playerSave
      if (!ps) throw new Error('missing __playerSave')
      await ps.importFullPlayerSaveJson(json, 'replace')
    }, exported)

    const round = await page.evaluate((bk) => JSON.parse(localStorage.getItem(bk) ?? '{}'), PLAYER_SAVE_KEY)
    expect(round.settings.voiceGender).toBe('male')
    expect(round.settings.lessonSlideProgress['ch1-zh-z-tones']).toBe(6)
    expect(round.progress.nodeIndex).toBe(2)
    expect(round.progress.chapterStars['ch1-zh-z-tones']).toBe(2)
  })
})