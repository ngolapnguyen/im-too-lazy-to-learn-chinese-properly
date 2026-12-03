import type { Page } from '@playwright/test'
import type { NodeType } from '../src/types/game'

export const PLAYER_SAVE_KEY = 'hvn-player-save-v3'
export const SETTINGS_KEY = 'chinese-puzzle-settings-v2'

export async function waitForGame(page: Page) {
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined', null, {
    timeout: 60_000,
  })
}

export async function bootToMenu(
  page: Page,
  settings: Record<string, unknown> = { tutorialComplete: true, lessonsSeen: { 'ch1-zh-z-tones': true } },
) {
  await page.goto('/')
  await page.evaluate(
    ({ pk, sk, settings: st }) => {
      localStorage.setItem(
        pk,
        JSON.stringify({
          schemaVersion: 3,
          settings: { tutorialComplete: true, ...st },
          progress: {
            chapterId: '',
            nodeIndex: 0,
            hp: 8,
            combo: 0,
            bossHp: 5,
            bossRetries: 0,
            reviewQueue: [],
            completedChapters: [],
            chapterStars: {},
            lastPlayedAt: Date.now(),
          },
          savedAt: Date.now(),
          nodeAttempts: {},
        }),
      )
      localStorage.setItem(sk, JSON.stringify({ tutorialComplete: true, ...st }))
    },
    { pk: PLAYER_SAVE_KEY, sk: SETTINGS_KEY, settings },
  )
  await page.reload()
  await waitForGame(page)
  await page.waitForFunction(
    () =>
      (window as unknown as { __game: { getState: () => { curriculumReady: boolean } } }).__game.getState()
        .curriculumReady,
    null,
    { timeout: 90_000 },
  )
  await page.evaluate(() => {
    const g = (window as unknown as { __game: { getState: () => { setScreen: (s: string) => void } } }).__game
    g.getState().setScreen('menu')
  })
  await page.getByRole('navigation', { name: 'Menu chính' }).waitFor({ timeout: 60_000 })
}

/** E2E-only: jump to intro lesson slide (VITE_E2E=1). */
export async function e2eGoLesson(page: Page, chapterId: string, slideIndex = 0) {
  await waitForGame(page)
  await page.evaluate(
    ({ chapterId, slideIndex }) => {
      const settings = (window as unknown as { __settings: { getState: () => { markLessonSlideProgress: (a: string, b: number) => void } } })
        .__settings
      settings.getState().markLessonSlideProgress(chapterId, slideIndex)
      ;(window as unknown as { __game: { getState: () => { enterLesson: (id: string) => void } } }).__game
        .getState()
        .enterLesson(chapterId)
    },
    { chapterId, slideIndex },
  )
  await page.getByText('Sư phụ Lý').waitFor({ timeout: 20_000 })
}

export async function openIntroLesson(page: Page, slideIndex = 0) {
  await e2eGoLesson(page, 'ch1-zh-z-tones', slideIndex)
}

/** Jump to lesson slide and complete concept-deck quick-check on current slide if present. */
export async function prepareLessonSlide(page: Page, slideIndex: number, chapterId = 'ch1-zh-z-tones') {
  await e2eGoLesson(page, chapterId, slideIndex)
  const deck = page.getByTestId('lesson-concept-deck')
  for (let i = 0; i < 5; i++) {
    const quick = page.getByTestId('concept-quick-check')
    if (await quick.isVisible().catch(() => false)) {
      const done = await quick.evaluate((el) => el.classList.contains('ok')).catch(() => false)
      if (!done) {
        for (const key of ['3', '1', 'Enter'] as const) {
          await page.keyboard.press(key)
          await page.waitForTimeout(80)
          if (await quick.evaluate((el) => el.classList.contains('ok')).catch(() => false)) break
        }
      }
      break
    }
    if (!(await deck.isVisible().catch(() => false))) break
    const tiếp = deck.getByRole('button', { name: 'Tiếp' })
    if (!(await tiếp.isEnabled().catch(() => false))) break
    await tiếp.click()
    await page.waitForTimeout(60)
  }
}

/** Finish radical deck on current slide (assumes slide with radicalDeck). */
export async function finishRadicalDeckOnSlide(page: Page) {
  const deadline = Date.now() + 180_000
  while (Date.now() < deadline) {
    const stepTitle = await page.locator('.stepper .step.cur').textContent()
    if (stepTitle && !/bộ thủ|thủ đầu/i.test(stepTitle)) return
    if (await page.getByTestId('radical-deck-complete').isVisible().catch(() => false)) return
    if (stepTitle && !/bộ thủ|thủ đầu/i.test(stepTitle)) return
    if (await page.getByTestId('radical-quiz').isVisible()) {
      for (const key of ['1', '2', '3', '4']) {
        await page.keyboard.press(key)
        await page.waitForTimeout(80)
        if (await page.getByText(/Đúng — Enter/).isVisible().catch(() => false)) break
      }
      await page.keyboard.press('Enter')
      await page.waitForTimeout(100)
      continue
    }
    if (await page.getByTestId('radical-card').isVisible().catch(() => false)) {
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(100)
      continue
    }
    if (await page.getByTestId('radical-deck-complete').isVisible().catch(() => false)) return
    await page.keyboard.press('Enter')
    await page.waitForTimeout(100)
  }
}

/** ch1-zh-z-tones node indices (must match CHAPTER_NODE_ORDER in src/data/nodeConcepts.ts) */
export const CH1_NODE_INDEX: Record<string, number> = {
  'ch1-n09': 0,
  'ch1-n03': 1,
  'ch1-n09b': 2,
  'ch1-n01': 3,
  'ch1-n02': 4,
  'ch1-n05': 5,
  'ch1-n12': 6,
  'ch1-n06': 7,
  'ch1-n04': 8,
  'ch1-n07': 9,
  'ch1-n08': 10,
  'ch1-n06b': 11,
  'ch1-n10': 12,
  'ch1-n10b': 13,
  'ch1-n11': 14,
  'ch1-n11b': 15,
  'ch1-boss-1': 16,
  'ch1-boss-2': 17,
  'ch1-boss-3': 18,
}

export function chapterNodeIndex(_chapterId: string, nodeId: string): number {
  const i = CH1_NODE_INDEX[nodeId]
  if (i === undefined) throw new Error(`unknown fixture node ${nodeId}`)
  return i
}

export const CH1_LAYOUT_NODES: { type: NodeType; nodeId: string }[] = [
  { type: 'AUDIO_MINIMAL_PAIR', nodeId: 'ch1-n01' },
  { type: 'STRICT_PINYIN_TYPING', nodeId: 'ch1-n03' },
  { type: 'RADICAL_CRAFTING', nodeId: 'ch1-n07' },
  { type: 'VISUAL_DISCRIMINATION', nodeId: 'ch1-n08' },
  { type: 'TONE_SPEAKING_CHECK', nodeId: 'ch1-n09b' },
  { type: 'CLOZE_CONTEXT_TYPING', nodeId: 'ch1-n06b' },
  { type: 'TOKEN_REORDER', nodeId: 'ch1-n10b' },
  { type: 'SYNTAX_BUG_HUNT', nodeId: 'ch1-n11b' },
]