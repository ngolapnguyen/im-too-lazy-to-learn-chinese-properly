import { test, expect } from '@playwright/test'

test('radical diagram hanzi meets contrast on DS tiles', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/')
  await page.waitForFunction(() => typeof (window as unknown as { __game?: unknown }).__game !== 'undefined', {
    timeout: 45_000,
  })
  await page.evaluate(() => {
    localStorage.setItem(
      'chinese-puzzle-settings-v2',
      JSON.stringify({ tutorialComplete: true, lessonsSeen: {}, lessonSlideProgress: {} }),
    )
    ;(window as unknown as { __game: { setState: (p: unknown) => void } }).__game.setState({
      screen: 'lesson',
      selectedChapterId: 'ch1-zh-z-tones',
    })
  })
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('3')
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('ArrowRight')
  }
  await expect(page.getByTestId('radical-diagram')).toBeVisible({ timeout: 8_000 })

  const minRatio = await page.evaluate(() => {
    function lum(r: number, g: number, b: number) {
      const ch = (c: number) => {
        const x = c / 255
        return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
    }
    function ratio(l1: number, l2: number) {
      const [a, b] = l1 >= l2 ? [l1, l2] : [l2, l1]
      return (a + 0.05) / (b + 0.05)
    }
  function parseRgb(s: string): [number, number, number] | null {
      const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
      if (m) return [Number(m[1]), Number(m[2]), Number(m[3])]
      return null
    }
    const tiles = Array.from(document.querySelectorAll<HTMLElement>('.hanzi-diagram-tile .hz'))
    const ratios: number[] = []
    for (const el of tiles) {
      const cs = getComputedStyle(el)
      const parent = el.parentElement
      if (!parent) continue
      const fg = parseRgb(cs.color)
      const bg = parseRgb(getComputedStyle(parent).backgroundColor)
      if (!fg || !bg) continue
      ratios.push(ratio(lum(...fg), lum(...bg)))
    }
    return ratios.length ? Math.min(...ratios) : 0
  })

  expect(minRatio, `min contrast ${minRatio}`).toBeGreaterThanOrEqual(4.5)

  await page.screenshot({
    path: '/opt/cursor/artifacts/hvq-screens/radical-diagram-structure-1280.png',
    fullPage: true,
  })
})