import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { spawn } from 'node:child_process'

const OUT = '/opt/cursor/artifacts/hvq-screens'
const PORT = 4174

function preview() {
  return spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', `--port=${PORT}`], {
    cwd: process.cwd(),
    stdio: 'ignore',
    detached: true,
  })
}

const scenes = [
  { name: '01-menu', state: { screen: 'menu' } },
  { name: '02-settings', state: { screen: 'settings' } },
  { name: '03-map', state: { screen: 'chapter-select' } },
  { name: '04-lesson', state: { screen: 'lesson', selectedChapterId: 'ch1-zh-z-tones' } },
  {
    name: '05-quiz-audio',
    state: {
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 0,
      nodeResolved: false,
      paused: false,
      hp: 8,
      bossHp: 5,
    },
  },
  {
    name: '15-pause',
    state: { screen: 'playing', selectedChapterId: 'ch1-zh-z-tones', nodeIndex: 0, paused: true },
  },
  { name: '14-results', state: { screen: 'chapter-results', selectedChapterId: 'ch1-zh-z-tones' } },
]

async function main() {
  await mkdir(OUT, { recursive: true })
  spawn('npm', ['run', 'build'], { cwd: process.cwd(), stdio: 'inherit' }).on('exit', async (code) => {
    if (code !== 0) process.exit(code)
    const child = preview()
    await new Promise((r) => setTimeout(r, 2000))
    const browser = await chromium.launch()
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    await page.goto(`http://127.0.0.1:${PORT}/`)
    await page.waitForFunction(() => (window).__game)

    await page.evaluate(() => {
      const raw = localStorage.getItem('chinese-puzzle-settings-v2') ?? '{}'
      const s = { ...JSON.parse(raw), tutorialComplete: true, autoPlay: false, timerOn: true }
      localStorage.setItem('chinese-puzzle-settings-v2', JSON.stringify(s))
    })

    for (const scene of scenes) {
      await page.evaluate((patch) => {
        ;(window).__game.setState(patch)
      }, scene.state)
      await page.waitForTimeout(500)
      await page.screenshot({ path: `${OUT}/${scene.name}-1280x800.png`, fullPage: true })
    }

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
      await page.screenshot({ path: `${OUT}/answer-width-check-${vp.tag}.png` })
    }

    await browser.close()
    try {
      process.kill(-child.pid)
    } catch {
      /* ignore */
    }
    console.log('Wrote screenshots to', OUT)
  })
}

main()