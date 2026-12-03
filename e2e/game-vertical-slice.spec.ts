import { test, expect, type Page } from '@playwright/test'
import { bootToMenu, SETTINGS_KEY, waitForGame } from './game-fixtures'

const SLICE = 'hsk1-u11-numbers'
const SHOTS = '/opt/cursor/artifacts'

type Box = { id: string; x: number; y: number; w: number; h: number }

function overlaps(a: Box, b: Box): boolean {
  return a.x + a.w > b.x && b.x + b.w > a.x && a.y + a.h > b.y && b.y + b.h > a.y
}

async function waitForGamePlay(page: Page) {
  await page.waitForFunction(() => typeof (window as unknown as { __gamePlay?: unknown }).__gamePlay !== 'undefined', null, {
    timeout: 60_000,
  })
}

async function assertDisjoint(page: Page, pairs: [string, string][]) {
  const errs = await page.evaluate((forbid) => {
    const boxes = (window as unknown as { __gamePlay?: { layoutProbe: () => Box[] | null } }).__gamePlay?.layoutProbe() ?? []
    const byId = Object.fromEntries(boxes.map((b) => [b.id, b]))
    const out: string[] = []
    for (const [a, b] of forbid) {
      const A = byId[a]
      const B = byId[b]
      if (A && B && A.x + A.w > B.x && B.x + B.w > A.x && A.y + A.h > B.y && B.y + B.h > A.y) out.push(`${a} overlaps ${b}`)
    }
    return out
  }, pairs)
  expect(errs, errs.join('; ')).toEqual([])
}

async function assertCanvasFitsHost(page: Page) {
  const ok = await page.evaluate(() => {
    const host = document.querySelector('.game-phaser-host')
    const canvas = host?.querySelector('canvas')
    if (!host || !canvas) return false
    const h = host.getBoundingClientRect()
    const c = canvas.getBoundingClientRect()
    return c.width <= h.width + 2 && c.height <= h.height + 2 && c.top >= h.top - 1 && c.left >= h.left - 1
  })
  expect(ok).toBe(true)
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

async function waitForBattleEnemy(page: Page) {
  await page.waitForFunction(
    () => {
      const snap = (window as unknown as { __gamePlay?: { snapshot: () => { scene: string; state?: { enemies?: unknown[] } } } }).__gamePlay?.snapshot()
      return snap?.scene === 'battle' && (snap.state?.enemies?.length ?? 0) > 0
    },
    null,
    { timeout: 45_000 },
  )
}

async function waitForDuelQuestion(page: Page) {
  await page.waitForFunction(
    () => {
      const snap = (window as unknown as {
        __gamePlay?: {
          snapshot: () => {
            scene: string
            state?: { phase?: string; question?: { correctIndex: number; options?: { main: string }[] } | null }
          }
        }
      }).__gamePlay?.snapshot()
      if (snap?.scene !== 'fight') return false
      if (snap.state?.phase !== 'fight') return false
      const q = snap.state?.question
      if (!q) return false
      return Boolean(q.options?.[0]?.main?.length)
    },
    null,
    { timeout: 20_000 },
  )
}

async function autoPinyinBattle(page: Page, maxMs = 150_000) {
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

async function autoDuelToKo(page: Page, maxMs = 200_000, wrongOnce = false) {
  let didWrong = false
  const deadline = Date.now() + maxMs
  while (Date.now() < deadline) {
    const tag = await page.evaluate(
      ({ wrongOnce, didWrong }) => {
        const snap = (window as unknown as {
          __gamePlay?: { snapshot: () => { scene: string; state?: { phase?: string; question?: { correctIndex: number } | null } } }
        }).__gamePlay?.snapshot()
        if (!snap) return 'wait'
        if (snap.scene !== 'fight') return snap.scene
        const st = snap.state
        if (st?.phase === 'ko') return 'ko'
        const q = st?.question
        const play = (window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay
        if (!q) return 'wait'
        if (wrongOnce && !didWrong) {
          play.input({ type: 'pick', index: (q.correctIndex + 1) % 4 })
          return 'wrong'
        }
        play.input({ type: 'pick', index: q.correctIndex })
        return 'tick'
      },
      { wrongOnce, didWrong },
    )
    if (tag === 'wrong') didWrong = true
    if (tag === 'ko') return
    if (tag === 'battle' || tag === 'none') return
    await page.waitForTimeout(50)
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

    test('screenshots + layout at live questions', async ({ page }) => {
      test.setTimeout(300_000)
      await startGameSlice(page)
      await assertNoScroll(page)

      await page.screenshot({ path: `${SHOTS}/game-brief-${tag}.png`, fullPage: false })
      await dismissBriefing(page)
      await waitForBattleEnemy(page)
      await page.evaluate(() => {
        const snap = (window as unknown as { __gamePlay: { snapshot: () => { state?: { enemies?: { itemId: string }[] } } } }).__gamePlay.snapshot()
        const sess = (window as unknown as { __gameSession: { getState: () => { currentLaunch: () => { content: { id: string; rawPinyin: string }[] } | null } } })
          .__gameSession
        const content = sess.getState().currentLaunch()?.content ?? []
        const byId = Object.fromEntries(content.map((c) => [c.id, c.rawPinyin]))
        const enemy = snap.state?.enemies?.[0]
        const raw = enemy ? (byId[enemy.itemId] ?? 'yi1') : 'yi1'
        const play = (window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay
        const partial = raw.replace(/\s/g, '').slice(0, 3)
        for (const ch of partial) play.input({ type: 'char', ch })
      })
      await page.waitForTimeout(400)
      await assertDisjoint(page, [
        ['inputBox', 'post'],
        ['inputBox', 'stage'],
        ['promptBand', 'post'],
      ])
      await assertCanvasFitsHost(page)
      await page.screenshot({ path: `${SHOTS}/game-pinyin-live-${tag}.png`, fullPage: false })

      await page.evaluate(() => {
        const play = (window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay
        play.input({ type: 'char', ch: 'x' })
        play.input({ type: 'submit' })
      })
      await page.waitForTimeout(200)
      await page.screenshot({ path: `${SHOTS}/game-pinyin-wrong-${tag}.png`, fullPage: false })

      const battleOutcome = await autoPinyinBattle(page)
      expect(battleOutcome).toBe('won')

      await page.getByTestId('game-brief').waitFor({ timeout: 30_000 })
      await page.screenshot({ path: `${SHOTS}/game-duel-brief-${tag}.png`, fullPage: false })
      await dismissBriefing(page)
      await waitForDuelQuestion(page)
      await assertDisjoint(page, [
        ['pName', 'hpBarL'],
        ['aName', 'hpBarR'],
        ['prompt', 'answerGrid'],
        ['player', 'ai'],
      ])
      await assertCanvasFitsHost(page)
      await page.screenshot({ path: `${SHOTS}/game-duel-question-${tag}.png`, fullPage: false })

      await page.evaluate(() => {
        const snap = (window as unknown as {
          __gamePlay: { snapshot: () => { state?: { question?: { correctIndex: number } | null } } }
        }).__gamePlay.snapshot()
        const q = snap.state?.question
        if (!q) return
        ;(window as unknown as { __gamePlay: { input: (a: object) => void } }).__gamePlay.input({
          type: 'pick',
          index: (q.correctIndex + 1) % 4,
        })
      })
      await page.waitForTimeout(350)
      await page.screenshot({ path: `${SHOTS}/game-duel-wrong-${tag}.png`, fullPage: false })

      await autoDuelToKo(page)
      await page.waitForTimeout(900)
      await page.screenshot({ path: `${SHOTS}/game-duel-ko-${tag}.png`, fullPage: false })

      await page.getByTestId('game-results').waitFor({ timeout: 90_000 })
      await assertNoScroll(page)
      await page.screenshot({ path: `${SHOTS}/game-results-${tag}.png`, fullPage: false })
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

test('phaser chunk gzip <= 380KB', async () => {
  const { execSync } = await import('node:child_process')
  const { readdirSync } = await import('node:fs')
  const { join } = await import('node:path')
  const file = readdirSync(join(process.cwd(), 'dist/assets')).find((f) => f.startsWith('phaser-') && f.endsWith('.js'))
  expect(file).toBeTruthy()
  const gz = Number(execSync(`gzip -c "${join(process.cwd(), 'dist/assets', file!)}" | wc -c`).toString().trim())
  expect(gz).toBeLessThanOrEqual(380 * 1024)
})