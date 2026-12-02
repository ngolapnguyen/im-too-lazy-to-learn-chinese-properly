import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS } from '../types/settings'
import type { PlayerSaveV3 } from './playerSave'
import { repairSaveBundle } from './saveRepair'

function bundle(over: Partial<PlayerSaveV3>): PlayerSaveV3 {
  return {
    schemaVersion: 3,
    savedAt: 1,
    settings: { ...DEFAULT_SETTINGS, tutorialComplete: true, ...(over.settings ?? {}) },
    progress: {
      chapterId: '',
      nodeIndex: 0,
      hp: 8,
      combo: 0,
      reviewQueue: [],
      completedChapters: [],
      chapterStars: {},
      lastPlayedAt: 1,
      ...(over.progress ?? {}),
    },
    nodeAttempts: over.nodeAttempts ?? {},
  }
}

describe('saveRepair', () => {
  it('clamps intro slide index after 17→9 slide compression', () => {
    const { bundle: repaired, dirty } = repairSaveBundle(
      bundle({
        settings: { ...DEFAULT_SETTINGS, lessonSlideProgress: { 'ch1-zh-z-tones': 16 } },
      }),
    )
    expect(dirty).toBe(true)
    expect(repaired.settings.lessonSlideProgress['ch1-zh-z-tones']).toBe(8)
  })

  it('remaps unknown chapter id to intro', () => {
    const { bundle: repaired } = repairSaveBundle(
      bundle({
        progress: { ...bundle({}).progress, chapterId: 'ch1-removed' },
        settings: { ...DEFAULT_SETTINGS, lessonSlideProgress: { 'ch1-removed': 3 } },
      }),
    )
    expect(repaired.progress.chapterId).toBe('ch1-zh-z-tones')
    expect(repaired.settings.lessonSlideProgress['ch1-zh-z-tones']).toBeGreaterThanOrEqual(0)
    expect(repaired.settings.lessonSlideProgress['ch1-removed']).toBeUndefined()
  })

  it('keeps deferred HSK chapter id', () => {
    const { bundle: repaired } = repairSaveBundle(
      bundle({
        progress: { ...bundle({}).progress, chapterId: 'hsk1-u05-greetings', nodeIndex: 4 },
        settings: { ...DEFAULT_SETTINGS, lessonSlideProgress: { 'hsk1-u05-greetings': 2 } },
      }),
    )
    expect(repaired.progress.chapterId).toBe('hsk1-u05-greetings')
  })
})