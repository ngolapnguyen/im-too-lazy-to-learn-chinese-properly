import { expect, test, type Page } from '@playwright/test'
import fs from 'node:fs'
import data from '../src/content/hsk1-numbers.json' with { type: 'json' }

const RAW = new Map(data.words.map((w) => [w.id, w.rawPinyin]))
const SHOTS = '../../screens'
test.describe.configure({ mode: 'serial', timeout: 240_000 })

type Snap = {
  scene: string
  fps: number
  frameTimes: number[]
  stepCostMs: number[]
  rafIntervalsMs: number[]
  stepsTotal: number
  renderer: string
  state: { phase: string; hp: number; wave: number; enemies: { uid: number; itemId: string; y: number; revealed: boolean }[]; score: number }
} | null

const snap = (page: Page) => page.evaluate(() => window.__game?.snapshot() as unknown as Snap)

function watchConsole(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  return errors
}

async function assertFits(page: Page) {
  const m = await page.evaluate(() => {
    const c = document.querySelector('canvas')?.getBoundingClientRect()
    return {
      sh: document.documentElement.scrollHeight,
      sw: document.documentElement.scrollWidth,
      ih: innerHeight,
      iw: innerWidth,
      canvas: c ? { w: c.width, h: c.height, top: c.top, left: c.left } : null,
    }
  })
  expect(m.sh).toBeLessThanOrEqual(m.ih)
  expect(m.sw).toBeLessThanOrEqual(m.iw)
  if (m.canvas) {
    expect(Math.round(m.canvas.w)).toBe(m.iw)
    expect(Math.round(m.canvas.h)).toBe(m.ih)
  }
  return m
}

async function playLevel(page: Page, tag: string, opts: { toneMistake: boolean; frames: boolean }) {
  let mistakeDone = !opts.toneMistake
  let shotRevealed = false
  let shotMid = false
  let frame = 0
  let lastFrameAt = 0
  const start = Date.now()
  for (;;) {
    const s = await snap(page)
    if (!s?.state) {
      await page.waitForTimeout(50)
      continue
    }
    if (s.state.phase === 'won' || s.state.phase === 'lost') break
    if (Date.now() - start > 180_000) throw new Error('level did not finish')
    if (opts.frames && Date.now() - lastFrameAt > 300 && frame < 60) {
      await page.screenshot({ path: `${SHOTS}/frames/cotgo-${tag}-${String(frame++).padStart(3, '0')}.png` })
      lastFrameAt = Date.now()
    }
    const low = [...s.state.enemies].sort((a, b) => b.y - a.y)[0]
    if (low && low.y > 0.18) {
      const raw = RAW.get(low.itemId)!
      if (!mistakeDone) {
        const wrongTone = raw.replace(/[1-4]$/, (d) => String((Number(d) % 4) + 1))
        await page.keyboard.type(wrongTone, { delay: 40 })
        await page.keyboard.press('Enter')
        mistakeDone = true
        await page.waitForTimeout(250)
        if (!shotRevealed) {
          await page.screenshot({ path: `${SHOTS}/cotgo-${tag}-03-tone-mistake.png` })
          shotRevealed = true
        }
        continue
      }
      // show the live tone-mark preview mid-typing once
      if (!shotMid && s.state.wave === 1) {
        await page.keyboard.type(raw, { delay: 60 })
        await page.screenshot({ path: `${SHOTS}/cotgo-${tag}-04-typing-preview.png` })
        shotMid = true
      } else {
        await page.keyboard.type(raw, { delay: 35 })
      }
      await page.keyboard.press('Enter')
    }
    await page.waitForTimeout(60)
  }
}

for (const vp of [
  { w: 1366, h: 768, tag: '1366x768', frames: false },
  { w: 1024, h: 594, tag: '1024x594', frames: false },
]) {
  test(`cột gỗ: full keyboard playthrough @ ${vp.tag}`, async ({ page }) => {
    fs.mkdirSync(`${SHOTS}/frames`, { recursive: true })
    await page.setViewportSize({ width: vp.w, height: vp.h })
    const errors = watchConsole(page)
    await page.goto('/')
    await expect(page.getByTestId('menu')).toBeVisible()
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-00-menu.png` })
    await page.keyboard.press('2')
    await expect(page.getByTestId('briefing')).toBeVisible()
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-01-briefing.png` })
    await page.keyboard.press('Enter')
    await expect(page.locator('canvas')).toBeVisible()
    await expect.poll(async () => (await snap(page))?.state?.enemies.length ?? 0, { timeout: 20_000 }).toBeGreaterThan(0)
    await page.waitForTimeout(1500)
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-02-battle.png` })

    // pause / resume via DOM overlay
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('pause')).toBeVisible()
    const t1 = (await snap(page))!.stepsTotal
    await page.waitForTimeout(500)
    expect((await snap(page))!.stepsTotal).toBe(t1) // sim frozen while paused
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-05-pause.png` })
    await page.keyboard.press('Escape')
    await expect(page.getByTestId('pause')).toBeHidden()

    await playLevel(page, vp.tag, { toneMistake: true, frames: vp.frames })
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-06-end-banner.png` })
    const s = (await snap(page))!
    const stats = (xs: number[]) => {
      const v = [...xs].sort((a, b) => a - b)
      return {
        n: v.length,
        avg: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2),
        p50: +v[Math.floor(v.length * 0.5)]!.toFixed(2),
        p95: +v[Math.floor(v.length * 0.95)]!.toFixed(2),
        max: +v[v.length - 1]!.toFixed(2),
      }
    }
    const perf = {
      viewport: vp.tag,
      renderer: s.renderer,
      fpsReportedByPhaser: Math.round(s.fps * 10) / 10,
      phaserDeltaMs: stats(s.frameTimes.slice(60)),
      realRafIntervalMs: stats(s.rafIntervalsMs),
      cpuPerPhaserStepMs: stats(s.stepCostMs),
      loadMs: await page.evaluate(() => window.__game?.loadMs),
      note: 'headless Chromium on the cloud box; real laptop numbers will differ',
    }
    fs.writeFileSync(`${SHOTS}/perf-cotgo-${vp.tag}.json`, JSON.stringify(perf, null, 2))

    await expect(page.getByTestId('results')).toBeVisible({ timeout: 5000 })
    await expect(page.getByTestId('outcome')).toHaveText('Phá ải!')
    const result = await page.evaluate(() => window.__game?.lastResult)
    expect(result?.outcome).toBe('win')
    expect(result?.hpLeft).toBe(4) // exactly one deliberate tone mistake
    expect(result?.mistakes[0]?.kind).toBe('tone')
    fs.writeFileSync(`${SHOTS}/result-cotgo-${vp.tag}.json`, JSON.stringify(result, null, 2))
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/cotgo-${vp.tag}-07-results.png` })
    expect(errors).toEqual([])
  })
}

for (const dpr of [1, 1.25, 2]) {
  test(`text lab DOM vs canvas @ dpr ${dpr}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 420 }, deviceScaleFactor: dpr })
    const page = await ctx.newPage()
    const errors = watchConsole(page)
    await page.goto('/?textlab=1')
    await expect(page.locator('canvas')).toBeVisible()
    await page.waitForTimeout(800)
    await page.screenshot({ path: `${SHOTS}/textlab-dpr${dpr}.png` })
    expect(errors).toEqual([])
    await ctx.close()
  })
}

for (const dpr of [1.25, 2]) {
  test(`battle text crisp @ dpr ${dpr}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: dpr })
    const page = await ctx.newPage()
    const errors = watchConsole(page)
    await page.goto('/')
    await expect(page.getByTestId('menu')).toBeVisible()
    await page.keyboard.press('2')
    await expect(page.getByTestId('briefing')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect.poll(async () => (await snap(page))?.state?.enemies.length ?? 0, { timeout: 20_000 }).toBeGreaterThan(1)
    await page.keyboard.type('yi', { delay: 30 })
    await page.waitForTimeout(800)
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/cotgo-dpr${dpr}.png` })
    expect(errors).toEqual([])
    await ctx.close()
  })
}


// ---------------------------------------------------------------- Tỉ võ (flagship duel)
type DuelSnap = {
  state: {
    t: number
    phase: string
    hp: number
    aiHp: number
    combo: number
    superMeter: number
    question: { qid: number; kind: string; heavy: boolean; correctIndex: number; shownAt: number } | null
  }
  frameTimes: number[]
  stepCostMs: number[]
  rafIntervalsMs: number[]
  fps: number
  renderer: string
} | null
const dsnap = (page: Page) => page.evaluate(() => window.__game?.snapshot() as unknown as DuelSnap)
const KEYS = [['1', 'h'], ['2', 'j'], ['3', 'k'], ['4', 'l']] as const

for (const vp of [
  { w: 1366, h: 768, tag: '1366x768', frames: true, idleOnce: true },
  { w: 1024, h: 594, tag: '1024x594', frames: false, idleOnce: false },
]) {
  test(`tỉ võ: keyboard-only duel to K.O. @ ${vp.tag}`, async ({ page }) => {
    fs.mkdirSync(`${SHOTS}/frames`, { recursive: true })
    await page.setViewportSize({ width: vp.w, height: vp.h })
    const errors = watchConsole(page)
    await page.goto('/')
    await expect(page.getByTestId('menu')).toBeVisible()
    await page.screenshot({ path: `${SHOTS}/menu-${vp.tag}.png` })
    await page.keyboard.press('Enter') // default selection = Tỉ võ
    await expect(page.getByTestId('briefing')).toBeVisible()
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-01-briefing.png` })
    await page.keyboard.press('Enter')
    await expect.poll(async () => (await dsnap(page))?.state?.question?.qid ?? 0, { timeout: 20_000 }).toBeGreaterThan(0)
    await page.waitForTimeout(300)
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-02-question.png` })

    const seen = { wrong: false, idle: !vp.idleOnce, block: false, super: false }
    let lastQ = 0
    let frame = 0
    let lastFrameAt = 0
    let useVim = false
    const start = Date.now()
    for (;;) {
      const s = await dsnap(page)
      if (!s?.state) continue
      if (s.state.phase === 'ko') break
      if (Date.now() - start > 180_000) throw new Error('duel did not finish')
      if (vp.frames && Date.now() - lastFrameAt > 250 && frame < 80) {
        await page.screenshot({ path: `${SHOTS}/frames/duel-${String(frame++).padStart(3, '0')}.png` })
        lastFrameAt = Date.now()
      }
      const q = s.state.question
      if (!q || q.qid === lastQ || s.state.t - q.shownAt < 700) {
        await page.waitForTimeout(40)
        continue
      }
      // 1) let the AI hit us once (hesitation is punished)
      if (!seen.idle && !q.heavy) {
        await expect.poll(async () => (await dsnap(page))?.state?.question?.qid ?? -1, { timeout: 15_000 }).not.toBe(q.qid)
        await page.waitForTimeout(150)
        await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-03-ai-hits-you.png` })
        seen.idle = true
        lastQ = q.qid
        continue
      }
      // 2) one deliberate wrong answer
      if (!seen.wrong && !q.heavy && seen.idle) {
        await page.keyboard.press(KEYS[(q.correctIndex + 1) % 4]![0])
        await page.waitForTimeout(180)
        await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-04-wrong-answer.png` })
        seen.wrong = true
        lastQ = q.qid
        continue
      }
      const superNow = s.state.superMeter >= 100 && !q.heavy
      await page.keyboard.press(KEYS[q.correctIndex]![useVim ? 1 : 0])
      useVim = !useVim
      lastQ = q.qid
      if (q.heavy && !seen.block) {
        await page.waitForTimeout(160)
        await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-05-block.png` })
        seen.block = true
      } else if (superNow && !seen.super) {
        await page.waitForTimeout(520)
        await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-06-super.png` })
        seen.super = true
      } else if (frame === 20 && vp.frames) {
        await page.waitForTimeout(90)
        await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-07-hit.png` })
      }
    }
    for (let i = 0; i < 6 && vp.frames; i++) {
      await page.waitForTimeout(220)
      await page.screenshot({ path: `${SHOTS}/frames/duel-${String(frame++).padStart(3, '0')}.png` })
    }
    await page.waitForTimeout(vp.frames ? 0 : 1300)
    await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-08-ko.png` })
    expect(seen).toEqual({ wrong: true, idle: true, block: true, super: true })
    const s = (await dsnap(page))!
    const stats = (xs: number[]) => {
      const v = [...xs].sort((a, b) => a - b)
      return { n: v.length, avg: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2), p50: +v[Math.floor(v.length * 0.5)]!.toFixed(2), p95: +v[Math.floor(v.length * 0.95)]!.toFixed(2), max: +v[v.length - 1]!.toFixed(2) }
    }
    fs.writeFileSync(
      `${SHOTS}/perf-duel-${vp.tag}.json`,
      JSON.stringify({ viewport: vp.tag, renderer: s.renderer, fpsReportedByPhaser: Math.round(s.fps * 10) / 10, realRafIntervalMs: stats(s.rafIntervalsMs), cpuPerPhaserStepMs: stats(s.stepCostMs), screenshotsDuringRun: vp.frames, note: 'headless Chromium on the cloud box' }, null, 2),
    )
    await expect(page.getByTestId('results')).toBeVisible({ timeout: 6000 })
    await expect(page.getByTestId('outcome')).toHaveText('THẮNG!')
    const result = await page.evaluate(() => window.__game?.lastResult)
    expect(result?.outcome).toBe('win')
    expect(result?.mistakes.map((m) => m.kind).sort()).toEqual(['timeout', 'wrong_pick'].filter((k) => vp.idleOnce || k !== 'timeout'))
    fs.writeFileSync(`${SHOTS}/result-duel-${vp.tag}.json`, JSON.stringify(result, null, 2))
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/duel-${vp.tag}-09-results.png` })
    expect(errors).toEqual([])
  })
}

for (const dpr of [1.25, 2]) {
  test(`tỉ võ text crisp @ dpr ${dpr}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: dpr })
    const page = await ctx.newPage()
    const errors = watchConsole(page)
    await page.goto('/')
    await expect(page.getByTestId('menu')).toBeVisible()
    await page.keyboard.press('1')
    await expect(page.getByTestId('briefing')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect.poll(async () => (await dsnap(page))?.state?.question?.qid ?? 0, { timeout: 20_000 }).toBeGreaterThan(0)
    await page.waitForTimeout(500)
    await assertFits(page)
    await page.screenshot({ path: `${SHOTS}/duel-dpr${dpr}.png` })
    expect(errors).toEqual([])
    await ctx.close()
  })
}
