import { test, expect } from '@playwright/test'
import { getLesson } from '../src/data/lessons'
import {
  bootToMenu,
  e2eGoLesson,
  finishConceptDeckOnSlide,
  finishRadicalDeckOnSlide,
} from './game-fixtures'

const FOUNDATION = ['ch1-zh-z-tones', 'ch2-jqx-radicals'] as const

async function completeSlideKeyboard(page: import('@playwright/test').Page) {
  const deadline = Date.now() + 120_000
  while (Date.now() < deadline) {
    const dockNext = page.getByTestId('lesson-dock-next')
    if (await dockNext.isEnabled().catch(() => false)) return

    if (await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false)) {
      await finishConceptDeckOnSlide(page)
      continue
    }
    if (await page.getByTestId('lesson-radical-deck').isVisible().catch(() => false)) {
      await finishRadicalDeckOnSlide(page)
      continue
    }
    if (await page.getByTestId('lesson-vocab-deck').isVisible().catch(() => false)) {
      for (let i = 0; i < 24; i++) {
        await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(30)
      }
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(60)
  }
  throw new Error('completeSlideKeyboard: dock next never enabled')
}

/** First quiz node after lesson — keyboard only, best-effort by type */
async function finishFirstArenaNodeKeyboard(page: import('@playwright/test').Page) {
  await expect(page.locator('[data-testid="quiz-body"], [data-testid="content-column"]')).toBeVisible({
    timeout: 20_000,
  })
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline) {
    if (await page.getByTestId('chapter-results-screen').isVisible().catch(() => false)) return
    if (await page.getByText(/Vào ải|Tiếp tục|Menu/i).isVisible().catch(() => false)) {
      const inQuiz = await page.getByTestId('quiz-body').isVisible().catch(() => false)
      if (!inQuiz) return
    }
    for (const key of ['1', '2', '3', '4', 'Enter', ' '] as const) {
      await page.keyboard.press(key)
      await page.waitForTimeout(80)
    }
    await page.waitForTimeout(200)
  }
}

async function walkLessonKeyboardOnly(page: import('@playwright/test').Page, chapterId: string) {
  const lesson = getLesson(chapterId)
  test.skip(!lesson, `no lesson for ${chapterId}`)
  const n = lesson!.slides.length
  await e2eGoLesson(page, chapterId, 0)
  for (let slide = 0; slide < n; slide++) {
    const titleSnippet = lesson!.slides[slide]!.title.slice(0, 12)
    await expect(page.locator('.stepper .step.cur')).toContainText(titleSnippet, { timeout: 15_000 })
    await completeSlideKeyboard(page)
    if (slide < n - 1) {
      await page.keyboard.press(']')
      await page.waitForTimeout(120)
    }
  }
  await completeSlideKeyboard(page)
  await expect(page.getByTestId('lesson-dock-next')).toHaveText(/Vào ải/)
  await page.keyboard.press('Enter')
  await finishFirstArenaNodeKeyboard(page)
}

test.describe('keyboard-only lesson walkthrough', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  for (const chapterId of FOUNDATION) {
    test(`foundation ${chapterId}`, async ({ page }) => {
      test.setTimeout(600_000)
      await bootToMenu(page)
      await walkLessonKeyboardOnly(page, chapterId)
    })
  }

  test('HSK1 — all unit lessons', async ({ page }) => {
    test.setTimeout(900_000)
    await bootToMenu(page, { tutorialComplete: true, introFoundationSkipped: true })
    await page.waitForFunction(
      () =>
        (window as unknown as { __game: { getState: () => { curriculumReady: boolean } } }).__game.getState()
          .curriculumReady,
      { timeout: 90_000 },
    )
    const hskIds = await page.evaluate(() => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
      return g.chapters.filter((c) => c.id.startsWith('hsk1-')).map((c) => c.id)
    })
    expect(hskIds.length).toBeGreaterThan(0)
    for (const chapterId of hskIds) {
      if (!getLesson(chapterId)) continue
      await walkLessonKeyboardOnly(page, chapterId)
    }
  })
})