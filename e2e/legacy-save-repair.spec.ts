import { test, expect } from '@playwright/test'

const SETTINGS_KEY = 'chinese-puzzle-settings-v2'
const PROGRESS_KEY = 'chinese-puzzle-progress-v1'

type LegacySeed = {
  name: string
  settings?: Record<string, unknown>
  progress?: Record<string, unknown>
}

const LEGACY_SEEDS: LegacySeed[] = [
  {
    name: 'v2-only mid intro',
    settings: {
      tutorialComplete: true,
      lessonsSeen: {},
      lessonSlideProgress: { 'ch1-zh-z-tones': 4 },
      voiceGender: 'female',
    },
  },
  {
    name: 'v1 settings shape',
    settings: {
      tutorialComplete: true,
      fontScale: 'md',
      timerEnabled: true,
      lessonSlideProgress: { 'ch1-zh-z-tones': 2 },
    },
  },
  {
    name: 'old 17-slide index',
    settings: {
      tutorialComplete: true,
      lessonSlideProgress: { 'ch1-zh-z-tones': 15 },
    },
  },
  {
    name: 'removed chapter id',
    settings: { tutorialComplete: true, lessonSlideProgress: { 'ch1-old-merged': 5 } },
    progress: { chapterId: 'ch1-old-merged', nodeIndex: 99, hp: 6, combo: 0, reviewQueue: [], completedChapters: [], chapterStars: {}, lastPlayedAt: 1 },
  },
  {
    name: 'mid HSK chapter before lazy load',
    settings: { tutorialComplete: true, lessonsSeen: {} },
    progress: {
      chapterId: 'hsk1-u01-numbers',
      nodeIndex: 2,
      hp: 7,
      combo: 0,
      reviewQueue: [],
      completedChapters: [],
      chapterStars: {},
      lastPlayedAt: Date.now(),
    },
  },
  {
    name: 'fresh empty',
    settings: { tutorialComplete: true, lessonsSeen: {}, lessonSlideProgress: {} },
    progress: {
      chapterId: '',
      nodeIndex: 0,
      hp: 8,
      combo: 0,
      reviewQueue: [],
      completedChapters: [],
      chapterStars: {},
      lastPlayedAt: Date.now(),
    },
  },
]

test.describe('legacy localStorage repair', () => {
  test.describe.configure({ timeout: 120_000, mode: 'serial' })
  test.use({ viewport: { width: 1280, height: 800 } })

  for (const seed of LEGACY_SEEDS) {
    test(`seed: ${seed.name}`, async ({ page }) => {
      await page.goto('/')
      await page.waitForFunction(
        () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
        { timeout: 60_000 },
      )

      await page.evaluate(
        ({ sk, pk, settings, progress }) => {
          localStorage.clear()
          if (settings) localStorage.setItem(sk, JSON.stringify(settings))
          if (progress) localStorage.setItem(pk, JSON.stringify(progress))
        },
        { sk: SETTINGS_KEY, pk: PROGRESS_KEY, settings: seed.settings, progress: seed.progress },
      )

      await page.reload()
      await page.waitForFunction(
        () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
        { timeout: 60_000 },
      )

      await page.waitForFunction(
        () => {
          const g = (window as unknown as { __game: { getState: () => { curriculumReady: boolean; chapters: { id: string }[] } } }).__game.getState()
          return g.curriculumReady || g.chapters.some((c) => c.id.startsWith('hsk1-u'))
        },
        { timeout: 90_000 },
      )

      const body = await page.locator('body').innerText()
      expect(body).not.toContain('Không có bài học.')

      const screen = await page.evaluate(() => {
        return (window as unknown as { __game: { getState: () => { screen: string } } }).__game.getState().screen
      })
      expect(['menu', 'chapter-select', 'lesson', 'tutorial', 'playing', 'settings']).toContain(screen)

      if (screen === 'lesson') {
        const stepper = page.locator('.stepper .step')
        const loading = page.getByTestId('lesson-loading')
        const fallback = page.getByTestId('lesson-unavailable-fallback')
        if ((await stepper.count()) > 0) {
          await expect(stepper.first()).toBeVisible()
        } else {
          await expect(loading.or(fallback)).toBeVisible()
        }
      } else {
        await page.evaluate(() => {
          ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
            screen: 'chapter-select',
          })
        })
        await expect(page.locator('.mapnode').first()).toBeVisible({ timeout: 15_000 })
      }
    })
  }

  test('never shows forbidden empty-lesson copy on any seed', async ({ page }) => {
    await page.goto('/')
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
    await page.evaluate(
      ({ sk }) => {
        localStorage.setItem(
          sk,
          JSON.stringify({
            tutorialComplete: true,
            lessonSlideProgress: { 'ch1-zh-z-tones': 99 },
          }),
        )
      },
      { sk: SETTINGS_KEY },
    )
    await page.reload()
    await page.waitForFunction(
      () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
      { timeout: 60_000 },
    )
    await expect(page.locator('body')).not.toContainText('Không có bài học.', { timeout: 15_000 })
    await expect(page.locator('.stepper .step.cur')).toBeVisible({ timeout: 15_000 })
  })
})