import './hsk-lessons-setup'
import { test, expect } from '@playwright/test'
import { getLesson } from '../src/data/lessons'
import {
  bootToMenu,
  e2eGoLesson,
  finishConceptDeckOnSlide,
  finishRadicalDeckOnSlide,
} from './game-fixtures'
import { completeConceptDeckAndEnterArena } from './lesson-complete-helpers'

const FOUNDATION = ['ch1-zh-z-tones', 'ch2-jqx-radicals'] as const

async function finishMinimalPairsOnSlide(page: import('@playwright/test').Page) {
  if (!(await page.getByTestId('lesson-minimal-pairs').isVisible().catch(() => false))) return
  for (let i = 0; i < 12; i++) {
    for (const key of ['1', '2', '3', '4', 'Enter'] as const) {
      await page.keyboard.press(key)
      await page.waitForTimeout(60)
    }
    if (await page.getByTestId('lesson-dock-next').isEnabled().catch(() => false)) return
  }
}

async function completeSlideKeyboard(page: import('@playwright/test').Page) {
  const dockNext = page.getByTestId('lesson-dock-next')
  for (let attempt = 0; attempt < 80; attempt++) {
    if (await dockNext.isEnabled().catch(() => false)) return

    if (await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false)) {
      await finishConceptDeckOnSlide(page)
      if (await dockNext.isEnabled().catch(() => false)) return
      continue
    }
    if (await page.getByTestId('lesson-radical-deck').isVisible().catch(() => false)) {
      await finishRadicalDeckOnSlide(page)
      if (await dockNext.isEnabled().catch(() => false)) return
      continue
    }
    await finishMinimalPairsOnSlide(page)
    if (await dockNext.isEnabled().catch(() => false)) return
    if (await page.getByTestId('lesson-vocab-deck').isVisible().catch(() => false)) {
      for (let i = 0; i < 24; i++) {
        await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(30)
      }
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(60)
    if (await dockNext.isEnabled().catch(() => false)) return
  }
  const stepTitle = (await page.locator('.stepper .step.cur').textContent()) ?? ''
  throw new Error(`completeSlideKeyboard: dock stuck on «${stepTitle.trim()}»`)
}

/** Answer at least one arena prompt by keyboard, or exit when the node advances. */
async function finishFirstArenaNodeKeyboard(
  page: import('@playwright/test').Page,
  maxMs = 60_000,
) {
  await expect(page.getByTestId('content-column')).toBeVisible({ timeout: 20_000 })
  const startIdx = await page.evaluate(
    () =>
      (window as unknown as { __game: { getState: () => { nodeIndex: number } } }).__game.getState().nodeIndex,
  )
  const deadline = Date.now() + maxMs
  let bursts = 0
  while (Date.now() < deadline && bursts < 12) {
    if (await page.getByTestId('chapter-results-screen').isVisible().catch(() => false)) return
    const inQuiz = await page.getByTestId('quiz-body').isVisible().catch(() => false)
    if (inQuiz) {
      for (const key of ['1', '2', '3', '4', 'Enter'] as const) {
        await page.keyboard.press(key)
        await page.waitForTimeout(60)
      }
      bursts++
      const idx = await page.evaluate(
        () =>
          (window as unknown as { __game: { getState: () => { nodeIndex: number } } }).__game.getState().nodeIndex,
      )
      if (idx !== startIdx) return
      continue
    }
    await page.waitForTimeout(150)
    const screen = await page.evaluate(
      () => (window as unknown as { __game: { getState: () => { screen: string } } }).__game.getState().screen,
    )
    if (screen !== 'playing') return
  }
}

/** Last slide → Vào ải → one quiz node (keyboard only). */
async function enterArenaFromLastSlide(page: import('@playwright/test').Page, chapterId: string) {
  const lesson = getLesson(chapterId)
  if (!lesson?.slides.length) return
  const last = lesson.slides.length - 1
  await e2eGoLesson(page, chapterId, last)
  if (await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false)) {
    await completeConceptDeckAndEnterArena(page)
  } else {
    await completeSlideKeyboard(page)
    await expect(page.getByTestId('lesson-dock-next')).toBeEnabled({ timeout: 15_000 })
    await page.keyboard.press('Enter')
    await expect
      .poll(
        async () =>
          page.evaluate(
            () => (window as unknown as { __game: { getState: () => { screen: string } } }).__game.getState().screen,
          ),
        { timeout: 20_000 },
      )
      .toBe('playing')
  }
  await finishFirstArenaNodeKeyboard(page)
}

test.describe('keyboard-only lesson walkthrough', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  for (const chapterId of FOUNDATION) {
    test(`last slide → ải (foundation ${chapterId})`, async ({ page }) => {
      test.setTimeout(120_000)
      await bootToMenu(page)
      await enterArenaFromLastSlide(page, chapterId)
    })
  }

  test('foundation ch1 — every slide completable by keyboard', async ({ page }) => {
    test.setTimeout(900_000)
    await bootToMenu(page)
    const lesson = getLesson('ch1-zh-z-tones')!
    for (let slide = 0; slide < lesson.slides.length; slide++) {
      await test.step(`ch1 slide ${slide} (${lesson.slides[slide]?.title ?? slide})`, async () => {
        await e2eGoLesson(page, 'ch1-zh-z-tones', slide)
        await completeSlideKeyboard(page)
        await expect(page.getByTestId('lesson-dock-next')).toBeEnabled()
      })
    }
  })

  test('HSK1 — last slide → ải per unit', async ({ page }) => {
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
      await test.step(`HSK ${chapterId} → ải`, async () => {
        await enterArenaFromLastSlide(page, chapterId)
      })
    }
  })
})