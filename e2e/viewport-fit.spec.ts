import './hsk-lessons-setup'
import { test, expect, type Page } from '@playwright/test'
import { getLesson } from '../src/data/lessons'
import {
  bootToMenu,
  e2eGoLesson,
  bootPlayingNode,
  CH1_LAYOUT_NODES,
  finishConceptDeckOnSlide,
} from './game-fixtures'
import { assertLessonPanelsNotClipping, assertLessonStageInteractives } from './lesson-stage-layout-assertions'

const VIEWPORTS = [
  { width: 1024, height: 594 },
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 1280, height: 600 },
] as const

const FOUNDATION_CHAPTERS = ['ch1-zh-z-tones', 'ch2-jqx-radicals'] as const

async function assertNoPageScroll(page: Page) {
  const dims = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    clientHeight: document.documentElement.clientHeight,
    innerHeight: window.innerHeight,
  }))
  expect(dims.scrollHeight).toBeLessThanOrEqual(Math.max(dims.clientHeight, dims.innerHeight) + 2)
}

async function assertLessonActionsVisible(page: Page) {
  const tiếp = page.getByTestId('lesson-dock-next')
  const back = page.getByTestId('lesson-dock-back')
  await expect(tiếp).toBeVisible()
  await expect(back).toBeVisible()
  await expect(tiếp).toBeInViewport()
  await expect(back).toBeInViewport()
}

async function visitLessonSlides(page: Page, chapterId: string) {
  const lesson = getLesson(chapterId)
  if (!lesson) {
    throw new Error(`visitLessonSlides: no lesson data for ${chapterId} (register HSK lessons in e2e setup)`)
  }
  for (let i = 0; i < lesson.slides.length; i++) {
    const slideTitle = lesson.slides[i]?.title ?? `index ${i}`
    try {
      await e2eGoLesson(page, chapterId, i)
      await page.waitForSelector('.lesson-shell', { timeout: 20_000 })
      await finishConceptDeckOnSlide(page)
      await assertNoPageScroll(page)
      await assertLessonActionsVisible(page)
      await assertLessonPanelsNotClipping(page)
      await assertLessonStageInteractives(page)
    } catch (err) {
      throw new Error(`${chapterId} slide ${i} (${slideTitle}): ${err instanceof Error ? err.message : err}`)
    }
  }
}

for (const viewport of VIEWPORTS) {
  test.describe(`viewport fit ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport })

    for (const chapterId of FOUNDATION_CHAPTERS) {
      test(`foundation ${chapterId} — all slides`, async ({ page }) => {
        test.setTimeout(180_000)
        await bootToMenu(page)
        await visitLessonSlides(page, chapterId)
      })
    }

    test('HSK1 units — all lesson slides', async ({ page }) => {
      test.setTimeout(600_000)
      await bootToMenu(page, { tutorialComplete: true, introFoundationSkipped: true })
      await page.waitForFunction(
        () =>
          (window as unknown as { __game: { getState: () => { chapters: { id: string }[]; curriculumReady: boolean } } })
            .__game.getState().curriculumReady,
        { timeout: 90_000 },
      )
      const hskIds = await page.evaluate(() => {
        const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
        return g.chapters.filter((c) => c.id.startsWith('hsk1-')).map((c) => c.id)
      })
      expect(hskIds.length).toBeGreaterThan(0)
      for (const chapterId of hskIds) {
        await visitLessonSlides(page, chapterId)
      }
    })

    test('ch1 quiz nodes fit + pause + results', async ({ page }) => {
      test.setTimeout(240_000)
      await bootToMenu(page)
      for (const { nodeId } of CH1_LAYOUT_NODES.slice(0, 4)) {
        await bootPlayingNode(page, nodeId)
        await page.waitForSelector('.game-shell', { timeout: 25_000 })
        await assertNoPageScroll(page)
      }
      await bootPlayingNode(page, CH1_LAYOUT_NODES[0]!.nodeId)
      await page.evaluate(() => {
        ;(window as unknown as { __game: { getState: () => { openPause: () => void } } }).__game.getState().openPause()
      })
      await expect(page.getByRole('dialog', { name: /Tạm dừng/i })).toBeVisible()
      await assertNoPageScroll(page)
      await page.keyboard.press('Escape')
      await page.waitForTimeout(200)
      await page.evaluate(() => {
        ;(window as unknown as { __game: { setState: (p: object) => void } }).__game.setState({
          screen: 'chapter-results',
          selectedChapterId: 'ch1-zh-z-tones',
        })
      })
      await page.waitForSelector('.learning-shell', { timeout: 10_000 })
      await assertNoPageScroll(page)
    })
  })
}

const CH1_SCREENSHOT_SLIDES: [number, string][] = [
  [0, 'concept'],
  [1, 'tone'],
  [3, 'strokes'],
  [5, 'minimal-pair'],
  [6, 'radical'],
  [7, 'compose'],
  [8, 'grammar'],
]

async function captureSlideScreenshots(
  page: Page,
  viewportTag: string,
  chapterId: string,
  slides: [number, string][],
) {
  await bootToMenu(page)
  for (const [idx, tag] of slides) {
    await e2eGoLesson(page, chapterId, idx)
    await finishConceptDeckOnSlide(page)
    await assertNoPageScroll(page)
    await assertLessonActionsVisible(page)
    await assertLessonPanelsNotClipping(page)
    await assertLessonStageInteractives(page)
    await page.screenshot({
      path: `/opt/cursor/artifacts/hvq-screens/viewport-${chapterId}-${tag}-${viewportTag}.png`,
      fullPage: false,
    })
  }
}

for (const vp of VIEWPORTS) {
  test.describe(`viewport screenshots ${vp.width}x${vp.height}`, () => {
    test.use({ viewport: vp })
    test(`ch1 sample slides`, async ({ page }) => {
      test.setTimeout(180_000)
      await captureSlideScreenshots(page, `${vp.width}x${vp.height}`, 'ch1-zh-z-tones', CH1_SCREENSHOT_SLIDES)
    })
  })
}