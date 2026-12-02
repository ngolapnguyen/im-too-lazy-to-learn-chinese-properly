import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { spawn, execSync } from 'node:child_process'

const OUT = '/opt/cursor/artifacts/hvq-screens'
const PORT = 4174

function preview() {
  return spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', `--port=${PORT}`], {
    cwd: process.cwd(),
    stdio: 'ignore',
    detached: true,
    env: { ...process.env, VITE_SCREENSHOT_MODE: '1' },
  })
}

const basePlay = {
  selectedChapterId: 'ch1-zh-z-tones',
  nodeResolved: false,
  paused: false,
  hp: 8,
  bossHp: 5,
  lastMessage: null,
  timerStartedAt: null,
}

const scenes = [
  { name: '01-title-menu', state: { screen: 'menu' } },
  { name: '02-settings', state: { screen: 'settings' } },
  { name: '03-map', state: { screen: 'chapter-select' } },
  { name: '04-lesson', state: { screen: 'lesson', selectedChapterId: 'ch1-zh-z-tones' } },
  { name: '04b-tutorial', state: { screen: 'tutorial' } },
  { name: '05a-audio-minimal-pair', state: { screen: 'playing', ...basePlay, nodeIndex: 0 } },
  { name: '06-pinyin-typing', state: { screen: 'playing', ...basePlay, nodeIndex: 2 } },
  { name: '07-radical-crafting', state: { screen: 'playing', ...basePlay, nodeIndex: 7 } },
  { name: '08-visual-discrimination', state: { screen: 'playing', ...basePlay, nodeIndex: 8 } },
  { name: '09-tone-speaking', state: { screen: 'playing', ...basePlay, nodeIndex: 10 } },
  { name: '10-cloze', state: { screen: 'playing', ...basePlay, nodeIndex: 6 } },
  { name: '11-token-reorder', state: { screen: 'playing', ...basePlay, nodeIndex: 12 } },
  { name: '12-syntax-bug-hunt', state: { screen: 'playing', ...basePlay, nodeIndex: 14 } },
  { name: '13-boss', state: { screen: 'boss', ...basePlay, nodeIndex: 16 } },
  { name: '15-pause', state: { screen: 'playing', ...basePlay, nodeIndex: 0, paused: true } },
  { name: '14-results', state: { screen: 'chapter-results', selectedChapterId: 'ch1-zh-z-tones' } },
]

async function main() {
  await mkdir(OUT, { recursive: true })
  execSync('VITE_SCREENSHOT_MODE=1 npm run build', { cwd: process.cwd(), stdio: 'inherit' })
  const child = preview()
  await new Promise((r) => setTimeout(r, 2500))
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await page.goto(`http://127.0.0.1:${PORT}/`)
  await page.waitForFunction(() => (window).__game)

  await page.evaluate(() => {
    const raw = localStorage.getItem('chinese-puzzle-settings-v2') ?? '{}'
    const s = {
      ...JSON.parse(raw),
      tutorialComplete: true,
      autoPlay: false,
      timerOn: true,
      fontSize: 'm',
      reducedMotion: false,
    }
    localStorage.setItem('chinese-puzzle-settings-v2', JSON.stringify(s))
    document.documentElement.dataset.fs = 'm'
    document.documentElement.dataset.motion = 'full'
  })

  for (const scene of scenes) {
    await page.evaluate((patch) => {
      ;(window).__game.setState(patch)
    }, scene.state)
    await page.waitForTimeout(600)
    if (scene.state.screen === 'playing' || scene.state.screen === 'boss') {
      await page.waitForSelector('[data-testid="quiz-body"], [data-testid="game-hud"]', { timeout: 12000 }).catch(() => {})
    }
    await page.screenshot({ path: `${OUT}/${scene.name}-1280x800.png`, fullPage: true })
  }

  for (const fs of ['s', 'm', 'l']) {
    await page.evaluate((size) => {
      document.documentElement.dataset.fs = size
      const raw = localStorage.getItem('chinese-puzzle-settings-v2') ?? '{}'
      const s = { ...JSON.parse(raw), fontSize: size }
      localStorage.setItem('chinese-puzzle-settings-v2', JSON.stringify(s))
    }, fs)
    await page.evaluate(() => {
      ;(window).__game.setState({ screen: 'menu' })
    })
    await page.waitForTimeout(300)
    await page.screenshot({ path: `${OUT}/18-font-${fs}-1280x800.png`, fullPage: true })
  }

  await page.evaluate(() => {
    document.documentElement.dataset.motion = 'reduce'
    const raw = localStorage.getItem('chinese-puzzle-settings-v2') ?? '{}'
    localStorage.setItem('chinese-puzzle-settings-v2', JSON.stringify({ ...JSON.parse(raw), reducedMotion: true }))
    ;(window).__game.setState({ screen: 'playing', selectedChapterId: 'ch1-zh-z-tones', nodeIndex: 0, paused: false })
  })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/18-reduced-motion-1280x800.png`, fullPage: true })

  for (const vp of [
    { w: 1280, h: 800, tag: '1280x800' },
    { w: 834, h: 1112, tag: '834x1112' },
    { w: 390, h: 844, tag: '390x844' },
  ]) {
    await page.setViewportSize({ width: vp.w, height: vp.h })
    await page.evaluate(() => {
      ;(window).__game.setState({
        screen: 'playing',
        selectedChapterId: 'ch1-zh-z-tones',
        nodeIndex: 0,
        nodeResolved: false,
        paused: false,
      })
    })
    await page.waitForSelector('[data-testid="answer-row"]')
    await page.screenshot({ path: `${OUT}/responsive-audio-${vp.tag}.png` })
  }

  await browser.close()
  try {
    process.kill(-child.pid)
  } catch {
    /* ignore */
  }
  console.log('Wrote screenshots to', OUT)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})