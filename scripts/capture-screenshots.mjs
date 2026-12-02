#!/usr/bin/env node
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const OUT = '/opt/cursor/artifacts'
mkdirSync(OUT, { recursive: true })
const base = 'http://127.0.0.1:5173'

async function snap(page, name) {
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true })
  console.log('saved', name)
}

async function seed(page) {
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v1',
      JSON.stringify({
        difficulty: 'easy',
        practiceMode: true,
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': true },
        reduceMotion: true,
        fontScale: 'md',
      }),
    )
  })
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })

await page.goto(base)
await seed(page)
await page.reload({ waitUntil: 'networkidle' })
await snap(page, 'main-menu')

await page.locator('button', { hasText: 'Chơi' }).first().click()
await snap(page, 'chapter-map')

await page.locator('button', { hasText: 'Bài học' }).first().click()
await page.locator('button', { hasText: 'Trang sau' }).click()
await snap(page, 'lesson-tones')

await page.evaluate(() => {
  window.__game?.setState({
    screen: 'playing',
    selectedChapterId: 'ch1-zh-z-tones',
    nodeIndex: 1,
    hp: 6,
    nodeResolved: false,
    lastMessage: null,
    combatFx: { boss: 'idle', player: 'idle' },
    timerStartedAt: null,
  })
})
await snap(page, 'game-node')

await page.evaluate(() => {
  window.__game?.setState({
    screen: 'boss',
    selectedChapterId: 'ch1-zh-z-tones',
    nodeIndex: 12,
    hp: 4,
    bossHp: 2,
    nodeResolved: false,
    combatFx: { boss: 'attack', player: 'idle' },
  })
})
await snap(page, 'boss-fight')

await page.evaluate(() => {
  window.__game?.setState({
    screen: 'chapter-results',
    selectedChapterId: 'ch1-zh-z-tones',
    sessionAttempts: 24,
    sessionSuccesses: 20,
    sessionMissed: ['zhī', 'mǎ', 'shì'],
    chapterStars: { 'ch1-zh-z-tones': 2 },
  })
})
await snap(page, 'chapter-results')

await browser.close()
console.log('Done', OUT)