import { describe, expect, it } from 'vitest'
import { advance, createBattle, pushInput, step, toResult, type Battle } from './battle'
import { numbersLevel } from '../../content/levelNumbers'
import { gradesFromResult } from '../fsrsMapping'

const typeWord = (b: Battle, s: string) => {
  for (const ch of s) pushInput(b, { type: 'char', ch })
  pushInput(b, { type: 'submit' })
}
const runUntil = (b: Battle, pred: () => boolean, maxSteps = 60 * 120) => {
  for (let i = 0; i < maxSteps && !pred(); i++) step(b)
}

/** Bot that answers the lowest enemy correctly once it is `delay` of the way down. */
function autoplay(b: Battle, mistakeOnFirst = false) {
  let didMistake = !mistakeOnFirst
  runUntil(b, () => {
    const s = b.state
    if (s.phase === 'won' || s.phase === 'lost') return true
    const low = [...s.enemies].sort((a, c) => c.y - a.y)[0]
    if (low && low.y > 0.25) {
      const it = b.items.get(low.itemId)!
      if (!didMistake) {
        // same syllable, wrong tone
        const raw = it.rawPinyin.replace(/[1-4]$/, (d) => String((Number(d) % 4) + 1))
        typeWord(b, raw)
        didMistake = true
      } else typeWord(b, it.rawPinyin)
    }
    return false
  })
}

describe('pinyin battle sim', () => {
  it('is deterministic for a seed', () => {
    const a = createBattle(numbersLevel(7))
    const c = createBattle(numbersLevel(7))
    for (let i = 0; i < 600; i++) {
      step(a)
      step(c)
    }
    expect(a.state.enemies.map((e) => [e.itemId, e.lane])).toEqual(c.state.enemies.map((e) => [e.itemId, e.lane]))
  })

  it('a perfect bot wins all 3 waves without losing HP', () => {
    const b = createBattle(numbersLevel(1))
    autoplay(b)
    expect(b.state.phase).toBe('won')
    expect(b.state.hp).toBe(5)
    const r = toResult(b)
    expect(r.itemsSeen.reduce((n, o) => n + o.correct, 0)).toBe(23)
  })

  it('wrong tone costs 1 HP, is recorded as tone mistake, and grades the item Again', () => {
    const b = createBattle(numbersLevel(1))
    autoplay(b, true)
    const r = toResult(b)
    expect(r.hpLeft).toBe(4)
    expect(r.mistakes[0]?.kind).toBe('tone')
    const g = gradesFromResult(r)
    expect(g[r.mistakes[0]!.itemId]).toBe('Again')
  })

  it('idle player loses when enemies reach the wall', () => {
    const b = createBattle(numbersLevel(3))
    runUntil(b, () => b.state.phase === 'lost')
    expect(b.state.phase).toBe('lost')
    expect(toResult(b).mistakes.every((m) => m.kind === 'escaped')).toBe(true)
  })

  it('fixed-timestep driver gives the same result at 30 fps and 144 fps', () => {
    const run = (fps: number) => {
      const b = createBattle(numbersLevel(9))
      const acc = { ms: 0 }
      for (let t = 0; t < 10_000; t += 1000 / fps) advance(b, acc, 1000 / fps)
      return b.state.enemies.map((e) => e.itemId).join()
    }
    expect(run(30)).toBe(run(144))
  })
})
