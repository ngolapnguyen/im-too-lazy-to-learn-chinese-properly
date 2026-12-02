import { create } from 'zustand'
import type { Chapter, GameScreen, PuzzleNode, ReviewItem, ShortcutMode } from '../types/game'
import { loadProgress, saveProgress } from '../lib/storage'
import { chapters } from '../data/chapters'

export interface GameState {
  screen: GameScreen
  chapters: Chapter[]
  selectedChapterId: string | null
  nodeIndex: number
  hp: number
  combo: number
  bossHp: number
  bossRetries: number
  reviewQueue: ReviewItem[]
  completedChapters: string[]
  explanationOpen: boolean
  explanationUnlocked: boolean
  shortcutMode: ShortcutMode
  shortcutLock: boolean
  screenShake: number
  lastMessage: string | null
  nodeResolved: boolean
  timerStartedAt: number | null
  /** Reserved hook for FSRS */
  masterySeed: Record<string, number>
  selectChapter: (id: string) => void
  startChapter: () => void
  setScreen: (s: GameScreen) => void
  setShortcutMode: (m: ShortcutMode) => void
  setShortcutLock: (v: boolean) => void
  unlockExplanation: () => void
  toggleExplanation: () => void
  setMessage: (m: string | null) => void
  triggerShake: () => void
  startTimer: () => void
  clearTimer: () => void
  recordWrong: (node: PuzzleNode, kind: string) => void
  onNodeSuccess: () => void
  onNodeFail: (node: PuzzleNode, kind: string) => void
  advanceNode: () => boolean
  resetCurrentNode: () => void
  currentNode: () => PuzzleNode | null
  isBossPhase: () => boolean
  menuDown: (dir: -1 | 1) => void
  menuIndex: number
  hydrate: () => void
  persist: () => void
}

const MAX_HP = 5

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'menu',
  chapters,
  selectedChapterId: null,
  nodeIndex: 0,
  hp: MAX_HP,
  combo: 0,
  bossHp: 3,
  bossRetries: 0,
  reviewQueue: [],
  completedChapters: [],
  explanationOpen: false,
  explanationUnlocked: false,
  shortcutMode: 'menu',
  shortcutLock: false,
  screenShake: 0,
  lastMessage: null,
  nodeResolved: false,
  timerStartedAt: null,
  masterySeed: {},
  menuIndex: 0,

  hydrate: () => {
    const p = loadProgress()
    if (!p) return
    set({
      reviewQueue: p.reviewQueue,
      completedChapters: p.completedChapters,
    })
  },

  persist: () => {
    const s = get()
    saveProgress({
      chapterId: s.selectedChapterId ?? '',
      nodeIndex: s.nodeIndex,
      hp: s.hp,
      combo: s.combo,
      bossHp: s.bossHp,
      bossRetries: s.bossRetries,
      reviewQueue: s.reviewQueue,
      completedChapters: s.completedChapters,
      lastPlayedAt: Date.now(),
    })
  },

  selectChapter: (id) => set({ selectedChapterId: id, menuIndex: 0 }),
  setScreen: (screen) =>
    set({
      screen,
      menuIndex: 0,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      nodeResolved: false,
      timerStartedAt: null,
    }),

  startChapter: () => {
    const id = get().selectedChapterId
    if (!id) return
    const ch = chapters.find((c) => c.id === id)
  const firstBossIdx = ch?.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id)) ?? -1
    set({
      screen: 'playing',
      nodeIndex: 0,
      hp: MAX_HP,
      combo: 0,
      bossHp: 3,
      bossRetries: 0,
      explanationOpen: false,
      explanationUnlocked: false,
      nodeResolved: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
    })
    void firstBossIdx
    get().persist()
  },

  setShortcutMode: (shortcutMode) => set({ shortcutMode }),
  setShortcutLock: (shortcutLock) => set({ shortcutLock }),
  unlockExplanation: () => set({ explanationUnlocked: true }),
  toggleExplanation: () => {
    const { explanationUnlocked, explanationOpen } = get()
    if (!explanationUnlocked) return
    set({ explanationOpen: !explanationOpen })
  },
  setMessage: (lastMessage) => set({ lastMessage }),
  triggerShake: () => set({ screenShake: Date.now() }),
  startTimer: () => set({ timerStartedAt: Date.now() }),
  clearTimer: () => set({ timerStartedAt: null }),

  recordWrong: (node, kind) => {
    const item: ReviewItem = {
      nodeId: node.id,
      chapterId: node.chapterId,
      wrongAt: Date.now(),
      kind,
    }
    set((s) => ({ reviewQueue: [...s.reviewQueue, item] }))
    get().persist()
  },

  onNodeSuccess: () => {
    const boss = get().isBossPhase()
    set((s) => ({
      combo: s.combo + 1,
      nodeResolved: true,
      explanationUnlocked: !boss,
      lastMessage: null,
    }))
  },

  onNodeFail: (node, kind) => {
    const isBoss = get().isBossPhase()
    const ch = chapters.find((c) => c.id === get().selectedChapterId)
    const bossStart = ch?.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id)) ?? -1

    set((s) => {
      const boss = get().isBossPhase()
      const next: Partial<GameState> = {
        combo: 0,
        nodeResolved: true,
        explanationUnlocked: !boss,
        lastMessage: null,
      }
      if (isBoss) {
        const newBossHp = Math.max(0, s.bossHp - 1)
        next.bossHp = newBossHp
        if (newBossHp === 0 && bossStart !== -1) {
          next.bossHp = 3
          next.bossRetries = s.bossRetries + 1
          next.nodeIndex = bossStart
          next.nodeResolved = false
          next.explanationOpen = false
          next.explanationUnlocked = false
          next.timerStartedAt = Date.now()
        }
      } else {
        const newHp = Math.max(0, s.hp - 1)
        next.hp = newHp
        if (newHp === 0) {
          next.screen = 'chapter-select'
          next.hp = MAX_HP
        }
      }
      return next
    })
    get().recordWrong(node, kind)
    get().triggerShake()
  },

  advanceNode: () => {
    const s = get()
    const ch = chapters.find((c) => c.id === s.selectedChapterId)
    if (!ch) return false
    const nextIdx = s.nodeIndex + 1
    const bossStart = ch.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id))
    const wasBoss = bossStart !== -1 && s.nodeIndex >= bossStart

    if (wasBoss) {
      const lastBossId = ch.bossNodeIds[ch.bossNodeIds.length - 1]
      const current = ch.nodes[s.nodeIndex]
      if (current && current.id === lastBossId) {
        set({
          screen: 'chapter-clear',
          completedChapters: [...new Set([...s.completedChapters, ch.id])],
          nodeResolved: false,
        })
        get().persist()
        return true
      }
    }

    if (nextIdx >= ch.nodes.length) {
      set({ screen: 'chapter-clear', nodeResolved: false })
      get().persist()
      return true
    }

    if (bossStart !== -1 && nextIdx === bossStart) {
      set({
        nodeIndex: nextIdx,
        screen: 'boss',
        bossHp: 3,
        nodeResolved: false,
        explanationOpen: false,
        explanationUnlocked: false,
        timerStartedAt: Date.now(),
      })
      return true
    }

    set({
      nodeIndex: nextIdx,
      nodeResolved: false,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
    })
    return true
  },

  resetCurrentNode: () =>
    set({
      nodeResolved: false,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
    }),

  currentNode: () => {
    const { selectedChapterId, nodeIndex } = get()
    const ch = chapters.find((c) => c.id === selectedChapterId)
    return ch?.nodes[nodeIndex] ?? null
  },

  isBossPhase: () => {
    const s = get()
    if (s.screen === 'boss') return true
    const ch = chapters.find((c) => c.id === s.selectedChapterId)
    const node = ch?.nodes[s.nodeIndex]
    return node ? ch!.bossNodeIds.includes(node.id) : false
  },

  menuDown: (dir) => {
    const screen = get().screen
    const max = screen === 'chapter-select' ? get().chapters.length - 1 : 1
    set((s) => ({
      menuIndex: Math.max(0, Math.min(max, s.menuIndex + dir)),
    }))
  },
}))