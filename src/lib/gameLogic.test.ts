import { describe, expect, it } from 'vitest'
import type { PuzzleNode } from '../types/game'
import { DEFAULT_SETTINGS } from '../types/settings'
import {
  failMessageVi,
  getEffectiveTimeLimitMs,
  isKeyAllowedWhenAnswerLocked,
  isAnswerInputKey,
} from './gameLogic'

const timedNode: PuzzleNode = {
  id: 't',
  chapterId: 'c',
  type: 'AUDIO_MINIMAL_PAIR',
  timeLimitMs: 3000,
  prompt: {},
  explanation: { breakdown: '', examples: [] },
}

describe('gameLogic', () => {
  it('easy mode lengthens timer to at least 10s', () => {
    const ms = getEffectiveTimeLimitMs(
      timedNode,
      { ...DEFAULT_SETTINGS, difficulty: 'easy', timeMultiplier: 3.5, timerEnabled: true, practiceMode: false },
      false,
    )
    expect(ms).toBeGreaterThanOrEqual(10_000)
  })

  it('practice mode disables timer', () => {
    expect(
      getEffectiveTimeLimitMs(timedNode, { ...DEFAULT_SETTINGS, practiceMode: true, timerEnabled: true }, false),
    ).toBeUndefined()
  })

  it('timer off disables limit', () => {
    expect(
      getEffectiveTimeLimitMs(timedNode, { ...DEFAULT_SETTINGS, timerEnabled: false, practiceMode: false }, false),
    ).toBeUndefined()
  })

  it('hard keeps base 3s on normal node', () => {
    expect(
      getEffectiveTimeLimitMs(
        timedNode,
        { ...DEFAULT_SETTINGS, difficulty: 'hard', timeMultiplier: 1, timerEnabled: true, practiceMode: false },
        false,
      ),
    ).toBe(3000)
  })

  it('boss is stricter than normal at same preset', () => {
    const normal = getEffectiveTimeLimitMs(
      timedNode,
      { ...DEFAULT_SETTINGS, difficulty: 'medium', timeMultiplier: 2, timerEnabled: true, practiceMode: false },
      false,
    )
    const boss = getEffectiveTimeLimitMs(
      timedNode,
      { ...DEFAULT_SETTINGS, difficulty: 'medium', timeMultiplier: 2, timerEnabled: true, practiceMode: false },
      true,
    )
    expect(boss!).toBeLessThan(normal!)
  })

  it('answer lock allows post-resolve keys only', () => {
    expect(isKeyAllowedWhenAnswerLocked('r', 'quick_pick')).toBe(true)
    expect(isKeyAllowedWhenAnswerLocked('Tab', 'quick_pick')).toBe(true)
    expect(isKeyAllowedWhenAnswerLocked('1', 'quick_pick')).toBe(false)
    expect(isAnswerInputKey('1', 'quick_pick')).toBe(true)
  })

  it('timeout message guides recovery', () => {
    expect(failMessageVi('timeout')).toContain('[Enter]')
    expect(failMessageVi('timeout')).toContain('[Tab]')
  })
})