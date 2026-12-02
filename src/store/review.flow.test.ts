import { beforeEach, describe, expect, it, vi } from 'vitest'

const ls: Record<string, string> = {}
vi.stubGlobal('localStorage', {
  getItem: (k: string) => ls[k] ?? null,
  setItem: (k: string, v: string) => {
    ls[k] = v
  },
  removeItem: (k: string) => {
    delete ls[k]
  },
  clear: () => {
    Object.keys(ls).forEach((k) => delete ls[k])
  },
})

import { useGameStore } from './gameStore'
import { useSettingsStore } from './settingsStore'
import { DEFAULT_SETTINGS } from '../types/settings'

describe('node review navigation', () => {
  beforeEach(() => {
    localStorage.clear()
    useSettingsStore.setState({ ...DEFAULT_SETTINGS, lessonsSeen: { 'ch1-zh-z-tones': true } })
    useGameStore.setState({
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 2,
      nodeResolved: false,
      hp: 8,
      viewNodeIndex: null,
      reviewing: false,
      timerStartedAt: Date.now(),
      timerCarryMs: 0,
    })
  })

  it('← sets view index and pauses timer without changing play head', () => {
    const before = useGameStore.getState().nodeIndex
    useGameStore.getState().goReviewBack()
    const s = useGameStore.getState()
    expect(s.viewNodeIndex).toBe(1)
    expect(s.nodeIndex).toBe(before)
    expect(s.timerStartedAt).toBeNull()
    expect(s.reviewing).toBe(true)
  })

  it('→ exits review and restores timer', () => {
    useGameStore.getState().goReviewBack()
    useGameStore.getState().goReviewForward()
    const s = useGameStore.getState()
    expect(s.viewNodeIndex).toBeNull()
    expect(s.reviewing).toBe(false)
    expect(s.timerStartedAt).not.toBeNull()
  })
})