import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'
import { finishConceptDeckOnSlide } from './game-fixtures'

/** Complete concept deck on current slide and press Enter to start the chapter. */
export async function completeConceptDeckAndEnterArena(page: Page) {
  if (await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false)) {
    const counter = page.getByTestId('slide-deck-counter')
    const cardLine = (await counter.textContent()) ?? '1/1'
    const m = cardLine.match(/(\d+)\/(\d+)/)
    if (m && Number(m[1]) < Number(m[2])) {
      await page.keyboard.press('ArrowRight')
      await expect(counter).toHaveText(`${m[2]}/${m[2]}`)
    }
    const quick = page.getByTestId('concept-quick-check')
    if (await quick.isVisible().catch(() => false)) {
      await page.keyboard.press('Enter')
    } else {
      await finishConceptDeckOnSlide(page)
    }
  }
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