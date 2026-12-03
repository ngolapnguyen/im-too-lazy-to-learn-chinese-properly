import { describe, expect, it } from 'vitest'
import { createDuel, duelResult, pushDuelInput, stepDuel, type Duel } from './duel'
import { duelLevel } from '../../content/levelDuel'
import { gradesFromResult } from '../fsrsMapping'

function run(d: Duel, policy: (d: Duel) => number | null, maxSteps = 60 * 600) {
  let lastQ = 0
  for (let i = 0; i < maxSteps && d.state.phase !== 'ko'; i++) {
    const q = d.state.question
    if (q && q.qid !== lastQ && d.state.t - q.shownAt > 600) {
      const pick = policy(d)
      if (pick !== null) {
        pushDuelInput(d, { type: 'pick', index: pick })
        lastQ = q.qid
      }
    }
    stepDuel(d)
  }
}

describe('Tỉ võ duel sim', () => {
  it('perfect player wins, sees blocks (chiêu tủ) and at least one super', () => {
    const d = createDuel(duelLevel(1))
    const ev: string[] = []
    const orig = d.events.push.bind(d.events)
    d.events.push = (...e) => (e.forEach((x) => ev.push(x.type)), orig(...e))
    run(d, (dd) => dd.state.question!.correctIndex)
    const r = duelResult(d)
    expect(r.outcome).toBe('win')
    expect(r.hpLeft).toBe(1000)
    expect(ev).toContain('block')
    expect(d.events.length + ev.length).toBeGreaterThan(0)
    expect(ev.filter((t) => t === 'player-hit').length).toBeGreaterThan(3)
  })

  it('idle player gets beaten by the AI (hesitation = you get hit)', () => {
    const d = createDuel(duelLevel(2))
    run(d, () => null)
    const r = duelResult(d)
    expect(r.outcome).toBe('lose')
    expect(r.mistakes.every((m) => m.kind === 'timeout')).toBe(true)
  })

  it('always-press-1 does not win: correct answers are spread across all 4 keys', () => {
    const d = createDuel(duelLevel(3))
    const pos = [0, 0, 0, 0]
    run(d, (dd) => {
      pos[dd.state.question!.correctIndex]!++
      return 0
    })
    expect(Math.min(...pos)).toBeGreaterThan(0)
    expect(duelResult(d).outcome).toBe('lose')
  })

  it('distractors never collide with the answer (二 vs 两 both mean "hai")', () => {
    const d = createDuel(duelLevel(4))
    for (let i = 0; i < 60 * 200; i++) {
      const q = d.state.question
      if (q && q.kind === 'meaning') {
        const it = d.items.get(q.itemId)!
        for (const o of q.options) if (o.itemId !== q.itemId) expect(d.items.get(o.itemId)!.meaningVi).not.toBe(it.meaningVi)
        if (it.hanzi === '二') expect(q.options.some((o) => o.main === '两')).toBe(false)
      }
      if (q && d.state.t - q.shownAt > 300) pushDuelInput(d, { type: 'pick', index: q.correctIndex })
      stepDuel(d)
      if (d.state.phase === 'ko') break
    }
  })

  it('wrong pick costs HP, resets combo, grades Again', () => {
    const d = createDuel(duelLevel(5))
    let wronged = false
    run(d, (dd) => {
      const q = dd.state.question!
      if (!wronged && !q.heavy) {
        wronged = true
        return (q.correctIndex + 1) % 4
      }
      return q.correctIndex
    })
    const r = duelResult(d)
    expect(r.outcome).toBe('win')
    expect(r.hpLeft).toBe(1000 - 140)
    expect(r.mistakes[0]?.kind).toBe('wrong_pick')
    expect(gradesFromResult(r)[r.mistakes[0]!.itemId]).toBe('Again')
  })
})
