import { create } from 'zustand'
import type { PuzzleNode } from '../types/game'
import type { DifficultyPreset, GameSettings } from '../types/settings'
import { DEFAULT_SETTINGS } from '../types/settings'
import { applyDifficultyPreset, loadSettings, saveSettings } from '../lib/settingsStorage'
import { getLesson } from '../data/lessons'

interface SettingsState extends GameSettings {
  hydrate: () => void
  setDifficulty: (d: DifficultyPreset) => void
  patch: (p: Partial<GameSettings>) => void
  markLessonSeen: (chapterId: string) => void
  markChapterNodeTypesPracticed: (chapterId: string, nodes: PuzzleNode[]) => void
  markLessonSlideProgress: (chapterId: string, slideIndex: number) => void
  completeTutorial: () => void
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,

  hydrate: () => set(loadSettings()),

  setDifficulty: (d) => {
    const next = applyDifficultyPreset(d)
    set(next)
  },

  patch: (p) => {
    const next = { ...get(), ...p }
    saveSettings(next)
    set(next)
  },

  markLessonSeen: (chapterId) => {
    const lesson = getLesson(chapterId)
    const last = lesson ? lesson.slides.length - 1 : 0
    const lessonsSeen = { ...get().lessonsSeen, [chapterId]: true }
    const lessonSlideProgress = {
      ...get().lessonSlideProgress,
      [chapterId]: Math.max(get().lessonSlideProgress[chapterId] ?? -1, last),
    }
    get().patch({ lessonsSeen, lessonSlideProgress })
  },

  markChapterNodeTypesPracticed: (chapterId, nodes) => {
    const nodeTypesPracticed = { ...get().nodeTypesPracticed }
    for (const n of nodes) {
      nodeTypesPracticed[`${chapterId}:${n.type}`] = true
    }
    get().patch({ nodeTypesPracticed })
  },

  markLessonSlideProgress: (chapterId, slideIndex) => {
    const prev = get().lessonSlideProgress[chapterId] ?? -1
    const nextIdx = Math.max(prev, slideIndex)
    if (nextIdx === prev) return
    const lessonSlideProgress = { ...get().lessonSlideProgress, [chapterId]: nextIdx }
    get().patch({ lessonSlideProgress })
  },

  completeTutorial: () => get().patch({ tutorialComplete: true }),
}))

if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_E2E === '1' && typeof window !== 'undefined') {
  ;(window as unknown as { __settings?: typeof useSettingsStore }).__settings = useSettingsStore
}