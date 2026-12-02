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

import { isFreshLearner } from '../lib/freshStart'
import { DEFAULT_SETTINGS } from '../types/settings'
import { useGameStore } from './gameStore'
import { useSettingsStore } from './settingsStore'

describe('fresh learner flow', () => {
  beforeEach(() => {
    localStorage.clear()
    useSettingsStore.setState({ ...DEFAULT_SETTINGS, tutorialComplete: true, lessonsSeen: {} })
    useGameStore.setState({ screen: 'menu', selectedChapterId: null })
  })

  it('detects fresh learner without lesson or progress', () => {
    expect(isFreshLearner(useSettingsStore.getState())).toBe(true)
  })

  it('startChapterAt routes to lesson when not seen', () => {
    useGameStore.setState({ selectedChapterId: 'ch1-zh-z-tones' })
    useGameStore.getState().startChapterAt(0)
    expect(useGameStore.getState().screen).toBe('lesson')
  })

  it('startChapterAt plays after lesson seen', () => {
    useSettingsStore.getState().markLessonSeen('ch1-zh-z-tones')
    useGameStore.setState({ selectedChapterId: 'ch1-zh-z-tones' })
    useGameStore.getState().startChapterAt(0)
    expect(useGameStore.getState().screen).toBe('playing')
  })
})