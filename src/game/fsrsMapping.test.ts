import { describe, expect, it } from 'vitest'
import type { GameResult } from './contract'
import { gradesFromResult } from './fsrsMapping'

describe('gradesFromResult', () => {
  it('Again on any mistake', () => {
    const r: GameResult = {
      nodeId: 'n',
      outcome: 'lose',
      score: 0,
      maxCombo: 0,
      hpLeft: 0,
      mistakes: [{ itemId: 'a', kind: 'wrong_pick', expected: 'x', atMs: 1 }],
      itemsSeen: [{ itemId: 'a', seen: 1, correct: 0, wrong: 1 }],
      durationMs: 1000,
      seed: 1,
    }
    expect(gradesFromResult(r)['a']).toBe('Again')
  })

  it('Hard when correct but slow', () => {
    const r: GameResult = {
      nodeId: 'n',
      outcome: 'win',
      score: 1,
      maxCombo: 1,
      hpLeft: 5,
      mistakes: [],
      itemsSeen: [{ itemId: 'b', seen: 1, correct: 1, wrong: 0, firstCorrectLatencyMs: 8000 }],
      durationMs: 9000,
      seed: 1,
    }
    expect(gradesFromResult(r, 2500, 7000)['b']).toBe('Hard')
  })

  it('Easy when fast correct', () => {
    const r: GameResult = {
      nodeId: 'n',
      outcome: 'win',
      score: 1,
      maxCombo: 1,
      hpLeft: 5,
      mistakes: [],
      itemsSeen: [{ itemId: 'c', seen: 1, correct: 1, wrong: 0, firstCorrectLatencyMs: 2000 }],
      durationMs: 3000,
      seed: 1,
    }
    expect(gradesFromResult(r)['c']).toBe('Easy')
  })

  it('Good otherwise', () => {
    const r: GameResult = {
      nodeId: 'n',
      outcome: 'win',
      score: 1,
      maxCombo: 1,
      hpLeft: 5,
      mistakes: [],
      itemsSeen: [{ itemId: 'd', seen: 1, correct: 1, wrong: 0, firstCorrectLatencyMs: 4000 }],
      durationMs: 5000,
      seed: 1,
    }
    expect(gradesFromResult(r)['d']).toBe('Good')
  })
})