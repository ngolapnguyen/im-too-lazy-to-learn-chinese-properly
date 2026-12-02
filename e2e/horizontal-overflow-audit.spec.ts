import { test, expect, type Page } from '@playwright/test'
import { CH1_LAYOUT_NODES, chapterNodeIndex } from './game-fixtures'

const WIDTHS = [1024, 1280, 1440, 1920] as const

async function bootGame(page: Page) {
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': true },
        lessonSlideProgress: {},
        autoPlay: false,
        timerOn: false,
      }),
    )
  })
}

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

async function solveRadicalQuizIfPresent(page: Page) {
  const quiz = page.getByTestId('radical-quiz')
  if (!(await quiz.isVisible().catch(() => false))) return
  for (const key of ['1', '2', '3', '4'] as const) {
    await page.keyboard.press(key)
    const ok = await page.getByText('Đúng — Enter để tiếp tục.').isVisible().catch(() => false)
    if (ok) {
      await page.keyboard.press('Enter')
      return
    }
  }
}

async function completeRadicalDeck(page: Page) {
  for (let step = 0; step < 100; step++) {
    await solveRadicalQuizIfPresent(page)
    const tiếpEnabled = await page.getByRole('button', { name: 'Tiếp' }).isEnabled().catch(() => false)
    if (tiếpEnabled) return
    await page.keyboard.press('Enter')
    await page.waitForTimeout(40)
  }
}

async function advanceWarmupIfNeeded(page: Page) {
  const warmup = page.getByText('Khởi động — không HP')
  if (await warmup.isVisible().catch(() => false)) {
    await page.keyboard.press('3')
  }
}

async function goToLessonSlide(page: Page, targetIndex: number) {
  await page.evaluate(() => {
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'lesson',
      selectedChapterId: 'ch1-zh-z-tones',
    })
  })
  await page.waitForSelector('.stepper .step')
  for (let i = 0; i < targetIndex; i++) {
    await advanceWarmupIfNeeded(page)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(100)
  }
  await advanceWarmupIfNeeded(page)
}

async function bootPlayingNode(page: Page, nodeId: string, screen: 'playing' | 'boss' = 'playing') {
  const nodeIndex = chapterNodeIndex('ch1-zh-z-tones', nodeId)
  await page.evaluate(
    ({ nodeIndex: ni, screen: scr }) => {
      ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
        screen: scr,
        selectedChapterId: 'ch1-zh-z-tones',
        nodeIndex: ni,
        hp: 8,
        bossHp: 5,
        nodeResolved: false,
        paused: false,
        lastMessage: null,
        timerStartedAt: null,
      })
    },
    { nodeIndex, screen },
  )
  await page.waitForSelector('[data-testid="quiz-body"], [data-testid="content-column"]', { timeout: 20000 })
}

for (const width of WIDTHS) {
  test.describe(`horizontal overflow audit @${width}`, () => {
    test.use({ viewport: { width, height: 900 } })

    test.beforeEach(async ({ page }) => {
      await bootGame(page)
    })

    test(`all ch1 lesson slides`, async ({ page }) => {
      await page.evaluate(() => {
        ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
          screen: 'lesson',
          selectedChapterId: 'ch1-zh-z-tones',
        })
      })
      await page.waitForSelector('.stepper .step')
      for (let slide = 0; slide < 9; slide++) {
        await advanceWarmupIfNeeded(page)
        await assertLayout(page)
        if (slide === 6) {
          await completeRadicalDeck(page)
          await assertLayout(page)
        }
        if (slide < 8) {
          await page.keyboard.press('Enter')
          await page.waitForTimeout(60)
        }
      }
    })

    test(`initial-pairs slide (Âm đầu hay lẫn)`, async ({ page }) => {
      await goToLessonSlide(page, 5)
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
        ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
          screen: 'chapter-select',
          selectedChapterId: 'ch1-zh-z-tones',
        })
      })
      await page.waitForSelector('.mapnode', { timeout: 15000 })
      await assertLayout(page)

      await page.evaluate(() => {
        ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({ screen: 'settings' })
      })
      await page.waitForSelector('main')
      await assertLayout(page)
    })

    test('node review panel on playing', async ({ page }) => {
      await page.evaluate(() => {
        ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
          screen: 'playing',
          selectedChapterId: 'ch1-zh-z-tones',
          nodeIndex: 4,
          nodeResolved: false,
          paused: false,
          hp: 8,
          nodeAttempts: { 'ch1-n01': { success: true, detail: 'Đúng' } },
        })
      })
      await page.waitForSelector('[data-testid="quiz-body"]')
      await page.keyboard.press('ArrowLeft')
      await expect(page.locator('[data-testid="node-review-panel"]')).toBeVisible()
      await assertLayout(page)
    })

    for (const { nodeId } of CH1_LAYOUT_NODES) {
      test(`playing node ${nodeId}`, async ({ page }) => {
        await bootPlayingNode(page, nodeId)
        await assertLayout(page)
      })
    }
  })
}