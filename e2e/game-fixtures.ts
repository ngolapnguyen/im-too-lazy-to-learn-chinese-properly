import type { Page } from '@playwright/test'
import type { NodeType } from '../src/types/game'

/** Press 1–4 until the active quiz node resolves (works with seeded MC shuffle). */
export async function pickCorrectMcAnswer(page: Page) {
  for (const key of ['1', '2', '3', '4']) {
    await page.keyboard.press(key)
    await page.keyboard.press('Enter')
    const resolved = await page.evaluate(
      () => (window as unknown as { __game: { getState: () => { nodeResolved: boolean } } }).__game.getState().nodeResolved,
    )
    if (resolved) return key
    await page.waitForTimeout(40)
  }
  throw new Error('no MC key resolved the node')
}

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

async function quickCheckDone(page: Page) {
  const quick = page.getByTestId('concept-quick-check')
  if (!(await quick.isVisible().catch(() => false))) return true
  return quick.evaluate((el) => el.classList.contains('ok')).catch(() => false)
}

async function conceptDeckReadyToLeave(page: Page): Promise<boolean> {
  if (!(await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false))) return true
  if (await page.locator('.concept-deck-collapsed').isVisible().catch(() => false)) return true
  const counter = (await page.getByTestId('slide-deck-counter').textContent()) ?? ''
  const m = counter.match(/(\d+)\/(\d+)/)
  if (!m) return false
  if (Number(m[1]) < Number(m[2])) return false
  if (!(await quickCheckDone(page))) return false
  return true
}

async function finishWarmupOnSlide(page: Page) {
  const warmup = page.locator('[data-testid="lesson-warmup"]')
  if (!(await warmup.isVisible().catch(() => false))) return
  if (await warmup.getByText(/^✓/).isVisible().catch(() => false)) return
  const text = await warmup.innerText().catch(() => '')
  const keys = text.match(/\[([^\]]+)\]/)?.[1]?.split(/,\s*/) ?? []
  for (const raw of keys) {
    const key = raw.trim().replace(/^Space$/i, ' ')
    await page.keyboard.press(key.length === 1 ? key : key)
    await page.waitForTimeout(60)
    if (await warmup.getByText(/^✓/).isVisible().catch(() => false)) return
  }
}

async function lessonSlideReadyToLeave(page: Page): Promise<boolean> {
  const dockNext = page.getByTestId('lesson-dock-next')
  if (!(await dockNext.isEnabled().catch(() => false))) return false
  if (!(await conceptDeckReadyToLeave(page))) return false
  const warmup = page.locator('[data-testid="lesson-warmup"]')
  if (await warmup.isVisible().catch(() => false)) {
    if (!(await warmup.getByText(/^✓/).isVisible().catch(() => false))) return false
  }
  return true
}

/** Finish concept-deck / quick-check on the current lesson slide (keyboard only). */
export async function finishConceptDeckOnSlide(page: Page) {
  const dockNext = page.getByTestId('lesson-dock-next')
  const deckNext = page.getByTestId('concept-deck-next')
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline) {
    await finishWarmupOnSlide(page)
    if (await lessonSlideReadyToLeave(page)) return
    if (!(await page.getByTestId('lesson-concept-deck').isVisible().catch(() => false))) {
      await finishWarmupOnSlide(page)
      return
    }

    if (!(await quickCheckDone(page))) {
      const hint =
        (await page.getByTestId('concept-quick-check').innerText().catch(() => '')) +
        (await page.locator('[data-testid="slide-deck-nav-hint"]').innerText().catch(() => ''))
      const keys = hint.match(/\[([^\]]+)\]/)?.[1]?.split(/,\s*/) ?? ['3', 'Enter']
      for (const raw of keys) {
        const key = raw.trim().replace(/^Space$/i, ' ')
        await page.keyboard.press(key === ' ' ? ' ' : key)
        await page.waitForTimeout(60)
        if (await quickCheckDone(page)) break
      }
      await finishWarmupOnSlide(page)
      if (await lessonSlideReadyToLeave(page)) return
      continue
    }

    const counter = (await page.getByTestId('slide-deck-counter').textContent()) ?? ''
    const [, cur, total] = counter.match(/(\d+)\/(\d+)/) ?? []
    if (cur && total && Number(cur) < Number(total)) {
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(50)
      continue
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(50)
    await finishWarmupOnSlide(page)
    if (await lessonSlideReadyToLeave(page)) return
    if (await deckNext.isEnabled().catch(() => false)) {
      await deckNext.click({ timeout: 2000 }).catch(() => {})
      await page.waitForTimeout(80)
      await finishWarmupOnSlide(page)
      if (await lessonSlideReadyToLeave(page)) return
    }
  }
}

/** Jump to lesson slide and complete concept-deck quick-check on current slide if present. */
export async function prepareLessonSlide(page: Page, slideIndex: number, chapterId = 'ch1-zh-z-tones') {
  await e2eGoLesson(page, chapterId, slideIndex)
  await finishConceptDeckOnSlide(page)
}

/** Finish radical deck on current slide (assumes slide with radicalDeck). */
export async function finishRadicalDeckOnSlide(page: Page) {
  const deadline = Date.now() + 180_000
  while (Date.now() < deadline) {
    const stepTitle = await page.locator('.stepper .step.cur').textContent()
    if (stepTitle && !/bộ thủ|thủ đầu|nhận diện/i.test(stepTitle)) return
    if (await page.getByTestId('radical-deck-complete').isVisible().catch(() => false)) return
    if (stepTitle && !/bộ thủ|thủ đầu|nhận diện/i.test(stepTitle)) return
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

export async function bootPlayingNode(page: Page, nodeId: string, screen: 'playing' | 'boss' = 'playing') {
  const hasGame = await page
    .evaluate(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined')
    .catch(() => false)
  if (!hasGame) {
    await page.goto('/')
  }
  await waitForGame(page)
  await page.waitForFunction(
    () =>
      (window as unknown as { __game: { getState: () => { curriculumReady: boolean } } }).__game.getState()
        .curriculumReady,
    null,
    { timeout: 90_000 },
  )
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
  await page.waitForSelector('[data-testid="quiz-body"], [data-testid="content-column"]', { timeout: 25_000 })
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