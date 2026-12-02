import { describe, expect, it, beforeEach, vi } from 'vitest'
import {
  PLAYER_SAVE_KEY,
  clearAllPlayerSave,
  importPlayerSaveJson,
  savePlayerSave,
} from './playerSave'
import { SETTINGS_STORAGE_KEY } from './settingsStorage'
import { PROGRESS_STORAGE_KEY } from './storage'
import { DEFAULT_SETTINGS } from '../types/settings'
import { loadPlayerSave } from './saveRepair'

describe('playerSave migration', () => {
  beforeEach(() => {
    const mem: Record<string, string> = {}
    vi.stubGlobal('localStorage', {
      getItem(k: string) {
        return mem[k] ?? null
      },
      setItem(k: string, v: string) {
        mem[k] = v
      },
      removeItem(k: string) {
        delete mem[k]
      },
      clear() {
        for (const k of Object.keys(mem)) delete mem[k]
      },
    })
    clearAllPlayerSave()
  })

  it('merges legacy v2 settings + v1 progress without wiping', () => {
    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({
        tutorialComplete: true,
        lessonsSeen: { 'ch1-zh-z-tones': false },
        lessonSlideProgress: { 'ch1-zh-z-tones': 5 },
        voiceGender: 'male',
      }),
    )
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        chapterId: 'ch1-zh-z-tones',
        nodeIndex: 3,
        hp: 6,
        combo: 1,
        completedChapters: [],
        chapterStars: {},
        reviewQueue: [],
        lastPlayedAt: 1,
      }),
    )

    const bundle = loadPlayerSave()
    expect(bundle.settings.lessonSlideProgress['ch1-zh-z-tones']).toBe(5)
    expect('voiceGender' in bundle.settings).toBe(false)
    expect(bundle.progress.nodeIndex).toBe(3)
    expect(bundle.progress.chapterId).toBe('ch1-zh-z-tones')
    expect(localStorage.getItem(PLAYER_SAVE_KEY)).toBeTruthy()
  })

  it('import merge takes max slide index', () => {
    savePlayerSave({
      schemaVersion: 3,
      savedAt: 1,
      settings: {
        ...DEFAULT_SETTINGS,
        tutorialComplete: true,
        lessonSlideProgress: { 'ch1-zh-z-tones': 4 },
      },
      progress: {
        chapterId: 'ch1-zh-z-tones',
        nodeIndex: 0,
        hp: 8,
        combo: 0,
        reviewQueue: [],
        completedChapters: [],
        chapterStars: {},
        lastPlayedAt: 1,
      },
      nodeAttempts: {},
    })

    importPlayerSaveJson(
      JSON.stringify({
        schemaVersion: 3,
        settings: { lessonSlideProgress: { 'ch1-zh-z-tones': 2 } },
        progress: { nodeIndex: 1 },
      }),
      'merge',
    )

    const next = loadPlayerSave()
    expect(next.settings.lessonSlideProgress['ch1-zh-z-tones']).toBe(4)
    expect(next.progress.nodeIndex).toBeGreaterThanOrEqual(0)
  })
})