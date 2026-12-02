import { create } from 'zustand'
import type { PuzzleNode } from '../types/game'
import type { DifficultyPreset, GameSettings } from '../types/settings'
import { DEFAULT_SETTINGS } from '../types/settings'
import { applyDifficultyPreset, loadSettings, saveSettings } from '../lib/settingsStorage'

interface SettingsState extends GameSettings {
  hydrate: () => void
  setDifficulty: (d: DifficultyPreset) => void
  patch: (p: Partial<GameSettings>) => void
  markLessonSeen: (chapterId: string) => void
  markChapterNodeTypesPracticed: (chapterId: string, nodes: PuzzleNode[]) => void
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
    const lessonsSeen = { ...get().lessonsSeen, [chapterId]: true }
    get().patch({ lessonsSeen })
  },

  markChapterNodeTypesPracticed: (chapterId, nodes) => {
    const nodeTypesPracticed = { ...get().nodeTypesPracticed }
    for (const n of nodes) {
      nodeTypesPracticed[`${chapterId}:${n.type}`] = true
    }
    get().patch({ nodeTypesPracticed })
  },

  completeTutorial: () => get().patch({ tutorialComplete: true }),
}))