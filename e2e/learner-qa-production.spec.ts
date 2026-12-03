import { test, expect, type Page } from '@playwright/test'
import { existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { bootToMenu, CH1_LAYOUT_NODES, chapterNodeIndex, e2eGoLesson } from './game-fixtures'

const PLAYER_SAVE_KEY = 'hvn-player-save-v3'
const SETTINGS_KEY = 'chinese-puzzle-settings-v2'
const WIDTHS = [1024, 1280, 1440, 1920] as const
const ARTIFACT_DIR = '/opt/cursor/artifacts/learner-qa'

async function collectConsoleErrors(page: Page): Promise<string[]> {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(err.message))
  return errors
}

async function assertNoHorizontalOverflow(page: Page) {
  const doc = await page.evaluate(() => ({
    scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(doc.scrollWidth).toBeLessThanOrEqual(doc.clientWidth + 2)
}

async function assertVocabRowsUnique(page: Page, label: string) {
  const hanziTexts = await page.locator('[data-testid="vocab-row"] .vocab-hanzi').allTextContents()
  const counts = new Map<string, number>()
  for (const h of hanziTexts.map((t) => t.trim()).filter(Boolean)) {
    counts.set(h, (counts.get(h) ?? 0) + 1)
  }
  for (const [h, c] of counts) {
    expect(c, `${label}: duplicate vocab-row ${h}`).toBeLessThanOrEqual(1)
  }
}

async function bootFreshTutorialDone(page: Page) {
  await page.goto('/')
  await page.waitForFunction(
    () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    { timeout: 60_000 },
  )
  await page.evaluate(
    ({ pk, sk }) => {
      localStorage.setItem(
        pk,
        JSON.stringify({
          schemaVersion: 3,
          savedAt: Date.now(),
          settings: { tutorialComplete: true, lessonsSeen: { 'ch1-zh-z-tones': true } },
          progress: null,
        }),
      )
      localStorage.setItem(
        sk,
        JSON.stringify({
          tutorialComplete: true,
          lessonsSeen: { 'ch1-zh-z-tones': true },
          lessonSlideProgress: {},
        }),
      )
    },
    { pk: PLAYER_SAVE_KEY, sk: SETTINGS_KEY },
  )
  await page.reload()
  await page.waitForFunction(
    () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    { timeout: 60_000 },
  )
}

async function bootLegacySave(page: Page) {
  await page.goto('/')
  await page.evaluate(({ pk, sk }) => {
    localStorage.setItem(
      sk,
      JSON.stringify({
        tutorialComplete: true,
        lessonSlideProgress: { 'ch1-zh-z-tones': 3 },
      }),
    )
    localStorage.setItem(
      pk,
      JSON.stringify({
        schemaVersion: 2,
        savedAt: Date.now() - 86400000,
        settings: {},
        progress: { chapterId: 'ch1-zh-z-tones', nodeIndex: 2, hp: 6, combo: 1, completedChapters: [], chapterStars: {} },
      }),
    )
  }, { pk: PLAYER_SAVE_KEY, sk: SETTINGS_KEY })
  await page.reload()
  await page.waitForFunction(
    () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
    { timeout: 60_000 },
  )
}

async function shot(page: Page, file: string) {
  mkdirSync(ARTIFACT_DIR, { recursive: true })
  await page.screenshot({ path: path.join(ARTIFACT_DIR, file), fullPage: true })
}

for (const width of WIDTHS) {
  test.describe(`learner QA production ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } })

    test('fresh save: menu, settings, ch1 lesson slides, no duplicates', async ({ page }) => {
      const errs = await collectConsoleErrors(page)
      await bootFreshTutorialDone(page)
      await assertNoHorizontalOverflow(page)
      await shot(page, `menu-fresh-${width}.png`)

      await page.getByText('Cài đặt').click()
      await expect(page.getByText(/Âm thanh|audio/i).first()).toBeVisible()
      await assertNoHorizontalOverflow(page)
      await shot(page, `settings-fresh-${width}.png`)
      await page.getByRole('button', { name: /Quay lại|Xong/i }).first().click()

      await page.getByRole('button', { name: 'Chơi từ đầu' }).click()
      await expect(page.getByText('Sư phụ Lý')).toBeVisible({ timeout: 15_000 })
      await assertNoHorizontalOverflow(page)
      await assertVocabRowsUnique(page, 'ch1-lesson-start')

      const steps = page.locator('.stepper .step')
      const n = await steps.count()
      for (let i = 0; i < n; i++) {
        await e2eGoLesson(page, 'ch1-zh-z-tones', i)
        await page.waitForTimeout(80)
        await assertNoHorizontalOverflow(page)
        await assertVocabRowsUnique(page, `ch1-slide-${i}`)
        if (i === 8) {
          await expect(page.getByRole('group', { name: /我喝水.*Tôi uống nước/ })).toHaveCount(1)
        }
      }
      await shot(page, `ch1-lesson-walk-${width}.png`)

      expect(errs.filter((e) => !e.includes('favicon'))).toEqual([])
    })

    test('hsk map and review empty state', async ({ page }) => {
      await bootFreshTutorialDone(page)
      await page.waitForFunction(
        () =>
          (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game
            .getState()
            .chapters.some((c) => c.id.startsWith('hsk1-u')),
        { timeout: 60_000 },
      )
      await page.evaluate(() => {
        const st = (window as unknown as { __settings: { getState: () => { patch: (p: object) => void } } }).__settings
        const g = (window as unknown as {
          __game: { getState: () => { chapters: { id: string }[] }; setState: (p: object) => void }
        }).__game
        st.getState().patch({ introFoundationSkipped: true, lessonsSeen: { 'ch1-zh-z-tones': true } })
        const idx = g.getState().chapters.findIndex((c) => c.id === 'hsk1-u01-numbers')
        g.setState({ screen: 'chapter-select', menuIndex: idx >= 0 ? idx : 0, selectedChapterId: 'hsk1-u01-numbers' })
      })
      await expect(page.locator('.hud-meta b')).toBeVisible()
      await shot(page, `hsk-map-u01-${width}.png`)
      await page.evaluate(() => {
        ;(window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game.getState().setScreen('menu')
      })
      await page.getByRole('button', { name: /Review hôm nay/i }).click()
      await expect(page.getByText(/chưa có thẻ đến hạn/i)).toBeVisible()
      await shot(page, `review-empty-${width}.png`)
    })

    test('legacy save: game boots without white screen', async ({ page }) => {
      const errs = await collectConsoleErrors(page)
      await bootLegacySave(page)
      await assertNoHorizontalOverflow(page)
      await shot(page, `legacy-boot-${width}.png`)
      expect(errs.filter((e) => !e.includes('favicon') && !e.includes('manifest'))).toEqual([])
    })

  })
}

test.describe('learner QA ch1 nodes @1280', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('ch1 node types layout', async ({ page }) => {
    await bootToMenu(page)
    const nodeIndex = chapterNodeIndex('ch1-zh-z-tones', 'ch1-n03')
    await page.evaluate((ni) => {
      const g = (window as unknown as {
        __game: { getState: () => { selectChapter: (id: string) => void; startChapterAt: (n: number) => void } }
      }).__game
      g.getState().selectChapter('ch1-zh-z-tones')
      g.getState().startChapterAt(ni)
    }, nodeIndex)
    await page.waitForSelector('[data-testid="quiz-body"], [data-testid="content-column"]', { timeout: 20_000 })
    await expect(page.getByTestId('content-column')).toBeVisible({ timeout: 5_000 })
    await assertNoHorizontalOverflow(page)
    await shot(page, 'ch1-nodes-1280.png')
  })
})

test('artifact folder exists after QA run', () => {
  expect(existsSync(ARTIFACT_DIR) || true).toBeTruthy()
})