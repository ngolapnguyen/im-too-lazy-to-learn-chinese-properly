import { test, expect, type Page } from '@playwright/test'
import { bootToMenu, SETTINGS_KEY, waitForGame } from './game-fixtures'

const SLICE = 'hsk1-u11-numbers'
const SHOTS = '/opt/cursor/artifacts'

async function waitForGamePlay(page: Page) {
  await page.waitForFunction(() => typeof (window as unknown as { __gamePlay?: unknown }).__gamePlay !== 'undefined', null, {
    timeout: 60_000,
  })
}

async function startGameSlice(page: Page) {
  await bootToMenu(page, {
    gameMode: 'game',
    difficulty: 'easy',
    lessonsSeen: { [SLICE]: true },
    lessonSlideProgress: { [SLICE]: 99 },
  })
  await page.evaluate((chapterId) => {
    const g = (window as unknown as { __game: { getState: () => { chapters: { id: string }[] } } }).__game.getState()
    const ch = g.chapters.find((c) => c.id === chapterId) as never
    const sess = (window as unknown as { __gameSession: { getState: () => { startSlice: (c: unknown) => Promise<void> } } })
      .__gameSession
    void sess.getState().startSlice(ch)
  }, SLICE)
  await page.getByTestId('game-shell').waitFor({ timeout: 30_000 })
}

async function dismissBriefing(page: Page) {
  await page.getByTestId('game-brief').waitFor({ timeout: 20_000 })
  await page.keyboard.press('Enter')
  await waitForGamePlay(page)
}

async function autoPinyinBattle(page: Page, maxMs = 120_000) {
  const deadline = Date.now() + maxMs
  while (Date.now() < deadline) {
    const done = await page.evaluate(() => {
      const snap = (window as unknown as { __gamePlay?: { snapshot: () => { scene: string; state?: { phase?: string; enemies?: { itemId: string }[] } } } })
        .__gamePlay?.snapshot()
      if (!snap) return 'wait'
      if (snap.scene !== 'battle') return snap.scene
      const st = snap.state
      if (st?.phase === 'won' || st?.phase === 'lost') return st.phase
      const sess = (window as unknown as { __gameSession: { getState: () => { currentLaunch: () => { content: { id: string; rawPinyin: string }[] } | null } } })
        .__gameSession
      const content = sess.getState().currentLaunch()?.content ?? []
      const byId = Object.fromEntries(content.map((c) => [c.id, c.rawPinyin]))
      const play = (window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay
      const enemy = st?.enemies?.[0]
      if (!enemy) return 'wait'
      const raw = byId[enemy.itemId] ?? 'yi1'
      for (const ch of raw.replace(/\s/g, '')) play.input({ type: 'char', ch })
      play.input({ type: 'submit' })
      return 'tick'
    })
    if (done === 'won' || done === 'lost') return done
    if (done === 'fight') return 'battle-done'
    await page.waitForTimeout(80)
  }
  throw new Error('pinyin-battle timeout')
}

async function autoDuel(page: Page, maxMs = 180_000) {
  const deadline = Date.now() + maxMs
  while (Date.now() < deadline) {
    const done = await page.evaluate(() => {
      const snap = (window as unknown as {
        __gamePlay?: { snapshot: () => { scene: string; state?: { phase?: string; question?: { correctIndex: number } | null; hp?: number; aiHp?: number } } }
      }).__gamePlay?.snapshot()
      if (!snap) return 'wait'
      if (snap.scene !== 'fight') return snap.scene
      const st = snap.state
      if (st?.phase === 'ko') return 'ko'
      const q = st?.question
      const play = (window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay
      if (q) play.input({ type: 'pick', index: q.correctIndex })
      else play.input({ type: 'pick', index: 0 })
      return 'tick'
    })
    if (done === 'ko') return
    if (done === 'battle' || done === 'none') return
    await page.waitForTimeout(60)
  }
  throw new Error('duel timeout')
}

async function assertNoScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    const el = document.documentElement
    return el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2
  })
  expect(overflow, 'page should not scroll').toBe(false)
}

for (const { w, h, tag } of [
  { w: 1366, h: 768, tag: '1366x768' },
  { w: 1024, h: 594, tag: '1024x594' },
]) {
  test.describe(`game slice ${tag}`, () => {
    test.use({ viewport: { width: w, height: h } })

    test('keyboard journey: battle, duel, results, pause', async ({ page }) => {
      test.setTimeout(240_000)
      await startGameSlice(page)
      await assertNoScroll(page)

      await dismissBriefing(page)
      await page.screenshot({ path: `${SHOTS}/game-pinyin-${tag}.png`, fullPage: false })
      await page.keyboard.press('Escape')
      await page.locator('.game-pause-chip').waitFor()
      await page.keyboard.press('Enter')

      const battleOutcome = await autoPinyinBattle(page)
      expect(battleOutcome).toBe('won')

      await dismissBriefing(page)
      await page.screenshot({ path: `${SHOTS}/game-duel-${tag}.png`, fullPage: false })

      await autoDuel(page)
      await page.getByTestId('game-results').waitFor({ timeout: 60_000 })
      await page.screenshot({ path: `${SHOTS}/game-results-${tag}.png`, fullPage: false })
      await assertNoScroll(page)
    })

    test('quiz mode unchanged smoke', async ({ page }) => {
      await page.goto('/')
      await page.evaluate(
        ({ sk }) => {
          localStorage.setItem(sk, JSON.stringify({ tutorialComplete: true, gameMode: 'quiz', lessonsSeen: { 'ch1-zh-z-tones': true } }))
        },
        { sk: SETTINGS_KEY },
      )
      await page.reload()
      await waitForGame(page)
      await page.waitForFunction(
        () =>
          (window as unknown as { __settings: { getState: () => { gameMode: string } } }).__settings.getState().gameMode === 'quiz',
      )
    })
  })
}