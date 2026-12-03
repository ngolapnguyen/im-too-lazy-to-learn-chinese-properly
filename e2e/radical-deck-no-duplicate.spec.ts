import { test, expect } from '@playwright/test'
import { bootToMenu, e2eGoLesson } from './game-fixtures'
import { assertLessonPanelsNotClipping, assertLessonStageInteractives } from './lesson-stage-layout-assertions'

test.describe('radical deck layout', () => {
  test.use({ viewport: { width: 1024, height: 594 } })

  test('single deck panel; mentor body hidden; Bộ 1/20 visible', async ({ page }) => {
    await bootToMenu(page)
    await e2eGoLesson(page, 'ch1-zh-z-tones', 6)
    await expect(page.getByTestId('lesson-radical-deck')).toHaveCount(1)
    await expect(page.getByTestId('slide-deck-counter')).toHaveText(/Bộ 1\/20/)
    await expect(page.locator('.lesson-mentor-body')).toBeHidden()
    await expect(page.getByTestId('lesson-dock-next')).toBeInViewport()
    await expect(page.getByTestId('lesson-dock-back')).toBeInViewport()
    const decks = page.locator('.lesson-stage__body .lesson-deck-panel')
    await expect(decks).toHaveCount(1)
    await assertLessonPanelsNotClipping(page)
    await assertLessonStageInteractives(page)
    const controls = page.locator('.stroke-order__controls .btn')
    expect(await controls.count()).toBeGreaterThanOrEqual(4)
  })
})