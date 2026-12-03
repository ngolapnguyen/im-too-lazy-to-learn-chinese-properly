import { test, expect, type Page } from '@playwright/test'
import {
  CH1_LAYOUT_NODES,
  bootToMenu,
  chapterNodeIndex,
  e2eGoLesson,
  finishRadicalDeckOnSlide,
  prepareLessonSlide,
  waitForGame,
} from './game-fixtures'

const WIDTHS = [1024, 1280, 1440, 1920] as const

async function assertNoHorizontalOverflow(page: Page) {
  const doc = await page.evaluate(() => ({
    scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(doc.scrollWidth, `page overflow sw=${doc.scrollWidth} cw=${doc.clientWidth}`).toBeLessThanOrEqual(
    doc.clientWidth + 2,
  )
}

async function assertAnswerCardsInBounds(page: Page) {
  const issues = await page.evaluate(() => {
    const out: string[] = []
    const grids = document.querySelectorAll('.answers.grid, [data-testid="answer-area"].answers.grid')
    grids.forEach((grid, gi) => {
      const g = grid as HTMLElement
      if (!g.querySelector('.ans')) return
      const gRect = g.getBoundingClientRect()
      g.querySelectorAll('.ans').forEach((card, ci) => {
        const cRect = card.getBoundingClientRect()
        if (cRect.right > gRect.right + 2) {
          out.push(`grid#${gi} card#${ci} right ${cRect.right.toFixed(1)} > ${gRect.right.toFixed(1)}`)
        }
        if (cRect.left < gRect.left - 2) {
          out.push(`grid#${gi} card#${ci} left ${cRect.left.toFixed(1)} < ${gRect.left.toFixed(1)}`)
        }
      })
    })
    return out
  })
  expect(issues, issues.join('; ')).toHaveLength(0)
}

async function assertLayout(page: Page) {
  await assertNoHorizontalOverflow(page)
  await assertAnswerCardsInBounds(page)
}

async function bootGame(page: Page) {
  await bootToMenu(page, {
    tutorialComplete: true,
    lessonsSeen: { 'ch1-zh-z-tones': true },
    lessonSlideProgress: {},
    autoPlay: false,
    timerOn: false,
  })
}

async function bootPlayingNode(page: Page, nodeId: string, screen: 'playing' | 'boss' = 'playing') {
  const nodeIndex = chapterNodeIndex('ch1-zh-z-tones', nodeId)
  await page.evaluate(
    ({ nodeIndex: ni, screen: scr }) => {
      const st = (window as unknown as { __settings: { getState: () => { markLessonSeen: (id: string) => void } } }).__settings
      const g = (window as unknown as { __game: { getState: () => { selectChapter: (id: string) => void; startChapterAt: (n: number) => void } } }).__game
      st.getState().markLessonSeen('ch1-zh-z-tones')
      g.getState().selectChapter('ch1-zh-z-tones')
      g.getState().startChapterAt(ni)
      if (scr === 'boss') {
        ;(window as unknown as { __game: { setState: (p: object) => void } }).__game.setState({ screen: 'boss' })
      }
    },
    { nodeIndex, screen },
  )
  await page.waitForSelector('[data-testid="quiz-body"], [data-testid="content-column"]', { timeout: 20_000 })
}

for (const width of WIDTHS) {
  test.describe(`horizontal overflow audit @${width}`, () => {
    test.use({ viewport: { width, height: 900 } })

    test.beforeEach(async ({ page }) => {
      await bootGame(page)
    })

    test(`all ch1 lesson slides`, async ({ page }) => {
      test.setTimeout(120_000)
      for (let slide = 0; slide < 9; slide++) {
        await e2eGoLesson(page, 'ch1-zh-z-tones', slide)
        await page.waitForSelector('.lesson-shell', { timeout: 15_000 })
        await assertLayout(page)
      }
    })

    test(`initial-pairs slide (Âm đầu hay lẫn)`, async ({ page }) => {
      await prepareLessonSlide(page, 5)
      await expect(page.getByTestId('lesson-minimal-pairs')).toBeVisible()
      await assertLayout(page)
      if (width === 1024 || width === 1440) {
        await page.screenshot({
          path: `/opt/cursor/artifacts/hvq-screens/intro-initial-pairs-slide-${width}.png`,
          fullPage: false,
        })
      }
    })

    test('chapter map + settings', async ({ page }) => {
      await page.evaluate(() => {
        ;(window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game
          .getState()
          .setScreen('chapter-select')
      })
      await page.waitForSelector('.mapnode', { timeout: 15_000 })
      await assertLayout(page)

      await page.evaluate(() => {
        ;(window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game
          .getState()
          .setScreen('settings')
      })
      await page.waitForSelector('[data-testid="progress-save-panel"]', { timeout: 10_000 })
      await assertLayout(page)
    })

    test('game nodes answer grids', async ({ page }) => {
      await waitForGame(page)
      for (const { nodeId } of CH1_LAYOUT_NODES) {
        await bootPlayingNode(page, nodeId)
        await assertLayout(page)
      }
    })
  })
}