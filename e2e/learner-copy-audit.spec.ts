import { test, expect } from '@playwright/test'
import { getLesson } from '../src/data/lessons'
import { bootToMenu, e2eGoLesson } from './game-fixtures'
import { LEARNER_FACING_ENUM_PATTERN } from '../src/lib/lessonCopyAudit'

const MENTOR_BODY = '.lesson-mentor-body'
const ENUM_IN_DOM = LEARNER_FACING_ENUM_PATTERN

async function assertMentorClean(page: import('@playwright/test').Page) {
  const text = (await page.locator(MENTOR_BODY).innerText()).trim()
  expect(text, `mentor bubble must not show internal enums: ${text}`).not.toMatch(ENUM_IN_DOM)
}

const FOUNDATION = ['ch1-zh-z-tones', 'ch2-jqx-radicals'] as const

test.describe('learner-facing copy (no internal enums)', () => {
  test.use({ viewport: { width: 1280, height: 720 } })

  for (const chapterId of FOUNDATION) {
    test(`foundation mentor bubbles ${chapterId}`, async ({ page }) => {
      const lesson = getLesson(chapterId)
      test.skip(!lesson, 'no lesson')
      await bootToMenu(page)
      for (let i = 0; i < lesson!.slides.length; i++) {
        await e2eGoLesson(page, chapterId, i)
        await assertMentorClean(page)
      }
    })
  }

  test('ch1 slide 8–9 mentor copy (Lap)', async ({ page }) => {
    await bootToMenu(page)
    for (const idx of [7, 8]) {
      await e2eGoLesson(page, 'ch1-zh-z-tones', idx)
      const text = await page.locator(MENTOR_BODY).innerText()
      expect(text).not.toMatch(/RADICAL_CRAFT|CLOZE|SVO ·/)
      expect(text.toLowerCase()).not.toMatch(/\bcloze\b/)
    }
  })
})