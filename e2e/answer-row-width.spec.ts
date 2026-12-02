import { test, expect } from '@playwright/test'
import type { NodeType } from '../src/types/game'
import { CH1_LAYOUT_NODES, chapterNodeIndex } from './game-fixtures'

async function bootPlaying(
  page: import('@playwright/test').Page,
  nodeIndex: number,
  screen: 'playing' | 'boss' = 'playing',
) {
  await page.goto('/')
  await page.waitForFunction(
    () => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined',
  )
  await page.evaluate(
    ({ nodeIndex: ni, screen: scr }) => {
      const game = (window as unknown as { __game: { setState: (p: unknown) => void } }).__game
      const settingsRaw = localStorage.getItem('chinese-puzzle-settings-v2')
      const settings = settingsRaw
        ? JSON.parse(settingsRaw)
        : { tutorialComplete: true, autoPlay: false, timerOn: false }
      localStorage.setItem(
        'chinese-puzzle-settings-v2',
        JSON.stringify({
          ...settings,
          tutorialComplete: true,
          lessonsSeen: { 'ch1-zh-z-tones': true, ...(settings.lessonsSeen ?? {}) },
          lessonSlideProgress: { 'ch1-zh-z-tones': 8, ...(settings.lessonSlideProgress ?? {}) },
          autoPlay: false,
          timerOn: false,
        }),
      )
      game.setState({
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
  await page.waitForFunction(
    () => {
      const g = (window as unknown as { __game: { getState: () => { chapters: { id: string; nodes?: unknown[] }[] } } }).__game.getState()
      const ch = g.chapters.find((c) => c.id === 'ch1-zh-z-tones')
      return (ch?.nodes?.length ?? 0) > 5
    },
    { timeout: 60_000 },
  )
  await page.waitForSelector('[data-testid="answer-area"], [data-testid="quiz-body"]', { timeout: 25000 })
}

async function expectFullWidthAnswer(
  page: import('@playwright/test').Page,
  layout: 'list' | 'grid' | 'panel' = 'list',
) {
  const area = page.locator('[data-testid="answer-area"]')
  const row = page.locator('[data-testid="answer-row"]').first()
  const hasRow = (await row.count()) > 0
  const borderW = (el: Element) => el.getBoundingClientRect().width
  const areaW = await area.evaluate(borderW)
  if (hasRow && layout === 'list') {
    const rowW = await row.evaluate(borderW)
    expect(Math.abs(rowW - areaW)).toBeLessThan(3)
  }
  const areaContentW = await area.evaluate((el) => el.clientWidth)
  const columnContentW = await page
    .locator('[data-testid="content-column"]')
    .evaluate((col) => {
      const area = col.querySelector('[data-testid="answer-area"]')
      return area?.parentElement?.clientWidth ?? col.clientWidth
    })
  const slack = layout === 'panel' ? 12 : 4
  expect(Math.abs(areaContentW - columnContentW)).toBeLessThan(slack)
  if (layout === 'grid' && hasRow) {
    const gridW = await area.evaluate(borderW)
    expect(gridW).toBeGreaterThan(200)
  }
}

const LAYOUT_BY_TYPE: Record<NodeType, 'list' | 'grid' | 'panel'> = {
  AUDIO_MINIMAL_PAIR: 'list',
  STRICT_PINYIN_TYPING: 'panel',
  RADICAL_CRAFTING: 'grid',
  VISUAL_DISCRIMINATION: 'grid',
  TONE_SPEAKING_CHECK: 'panel',
  CLOZE_CONTEXT_TYPING: 'panel',
  TOKEN_REORDER: 'panel',
  SYNTAX_BUG_HUNT: 'grid',
}

for (const { type, nodeId } of CH1_LAYOUT_NODES) {
  test(`answer area width — ${type}`, async ({ page }) => {
    const ni = chapterNodeIndex('ch1-zh-z-tones', nodeId)
    await bootPlaying(page, ni)
    await expectFullWidthAnswer(page, LAYOUT_BY_TYPE[type])
  })
}

test('boss segment answer rows span column', async ({ page }) => {
  const ni = chapterNodeIndex('ch1-zh-z-tones', 'ch1-boss-1')
  await bootPlaying(page, ni, 'boss')
  await expectFullWidthAnswer(page, 'list')
})