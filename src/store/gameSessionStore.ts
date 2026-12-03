import { create } from 'zustand'
import type { GameLaunchConfig, GameResult } from '../game/contract'
import { buildGameLaunchQueue, GAME_SLICE_CHAPTER_ID, isGameSliceChapter } from '../game/content/buildLaunch'
import type { Chapter } from '../types/game'
import { dueWordReviews } from '../db/reviewDb'
import { useSettingsStore } from './settingsStore'
import { persistGameResults } from '../game/persist/fsrsWriteBack'
import { useGameStore } from './gameStore'

type GameSessionState = {
  active: boolean
  chapterId: string | null
  queue: GameLaunchConfig[]
  queueIndex: number
  seed: number
  results: GameResult[]
  /** Briefing overlay visible until Enter */
  briefing: boolean
  startSlice: (chapter: Chapter) => Promise<void>
  startCurrentMode: () => void
  onModeFinished: (result: GameResult) => Promise<void>
  quit: () => void
  currentLaunch: () => GameLaunchConfig | null
}

export const useGameSessionStore = create<GameSessionState>((set, get) => ({
  active: false,
  chapterId: null,
  queue: [],
  queueIndex: 0,
  seed: Date.now(),
  results: [],
  briefing: true,

  currentLaunch: () => {
    const { queue, queueIndex } = get()
    return queue[queueIndex] ?? null
  },

  startSlice: async (chapter) => {
    if (!isGameSliceChapter(chapter.id)) return
    const seed = Date.now()
    const due = await dueWordReviews(40)
    const difficulty = useSettingsStore.getState().difficulty
    const queue = buildGameLaunchQueue(chapter, due, seed, difficulty)
    set({
      active: true,
      chapterId: chapter.id,
      queue,
      queueIndex: 0,
      seed,
      results: [],
      briefing: true,
    })
    useGameStore.getState().setScreen('game-play')
  },

  startCurrentMode: () => set({ briefing: false }),

  onModeFinished: async (result) => {
    const s = get()
    const results = [...s.results, result]
    const next = s.queueIndex + 1
    if (next < s.queue.length) {
      set({ results, queueIndex: next, briefing: true })
      return
    }
    const ch = s.chapterId
    if (ch) {
      await persistGameResults(results, ch)
      const chapter = useGameStore.getState().chapters.find((c) => c.id === ch)
      if (chapter) useSettingsStore.getState().markChapterNodeTypesPracticed(ch, chapter.nodes)
    }
    set({
      active: false,
      queue: [],
      queueIndex: 0,
      results,
      briefing: false,
    })
    const g = useGameStore.getState()
    useGameStore.setState({
      screen: 'game-results',
      selectedChapterId: ch ?? GAME_SLICE_CHAPTER_ID,
      completedChapters: ch ? [...new Set([...g.completedChapters, ch])] : g.completedChapters,
    })
    useGameStore.getState().persist()
  },

  quit: () => {
    set({ active: false, queue: [], queueIndex: 0, results: [], briefing: false })
    useGameStore.getState().setScreen('chapter-select')
  },
}))

if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_E2E === '1' && typeof window !== 'undefined') {
  ;(window as unknown as { __gameSession?: typeof useGameSessionStore }).__gameSession = useGameSessionStore
}