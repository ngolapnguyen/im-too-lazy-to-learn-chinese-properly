import { create } from 'zustand'
import type { Chapter, GameScreen, NodeAttemptRecord, PuzzleNode, ReviewItem, ShortcutMode } from '../types/game'
import { chapterLessonComplete } from '../lib/freshStart'
import { failMessageVi } from '../lib/gameLogic'
import { defaultProgress, loadProgress, saveProgress } from '../lib/storage'
import { commitPlayerSave } from '../lib/playerSave'
import { loadPlayerSave } from '../lib/saveRepair'
import { chaptersBoot } from '../data/chapters'
import {
  dueWordReviews,
  gradeReviewCard,
  persistGradedCard,
  scheduleWordReview,
  seedFromHanzi,
  reviewDb,
} from '../db/reviewDb'
import { REVIEW_BOSS_CHAPTER, buildReviewNodeList } from '../lib/reviewSession'
import { useSettingsStore } from './settingsStore'
import { computeStars, nodeSegment } from '../lib/chapterFlow'
import { shouldReduceMotion } from '../lib/motion'
import type { BossState } from '../art/sprites/BossArenaSprite'
import { isGameSliceChapter } from '../game/content/buildLaunch'

export interface GameState {
  screen: GameScreen
  curriculumReady: boolean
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
  timerCarryMs: number
  paused: boolean
  reviewing: boolean
  /** When set, UI shows this node index (read-only) while play head stays on nodeIndex */
  viewNodeIndex: number | null
  nodeAttempts: Record<string, NodeAttemptRecord>
  /** Per-node attempt ordinal for MC option shuffle (nodeId + attempt). */
  nodeMcAttempt: Record<string, number>
  combatFx: { boss: BossState; player: 'idle' | 'hit' | 'celebrate' }
  sessionAttempts: number
  sessionSuccesses: number
  sessionMissed: string[]
  startSessionHp: number
  chapterStars: Record<string, number>
  /** Reserved hook for FSRS */
  masterySeed: Record<string, number>
  reviewBossActive: boolean
  reviewStreak: number
  reviewSessionTotal: number
  startReviewBoss: () => Promise<void>
  finishReviewBoss: () => void
  selectChapter: (id: string) => void
  startChapter: () => void
  startChapterAt: (nodeIndex: number) => void
  touchMcNodeAttempt: (nodeId: string) => void
  resumeFromSave: () => boolean
  restartChapterFromScratch: (chapterId?: string) => void
  enterLesson: (chapterId: string) => void
  finishLessonAndStart: () => void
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
  onNodeFail: (node: PuzzleNode, kind: string, message?: string) => void
  advanceNode: () => boolean
  resetCurrentNode: () => void
  currentNode: () => PuzzleNode | null
  isBossPhase: () => boolean
  menuDown: (dir: -1 | 1) => void
  menuIndex: number
  hydrate: () => void
  persist: () => void
  openPause: () => void
  closePause: () => void
  resumeFromPause: () => void
  goReviewBack: () => void
  goReviewForward: () => void
  exitReview: () => void
  displayNodeIndex: () => number
  maxReviewIndex: () => number
}

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'menu',
  curriculumReady: false,
  chapters: chaptersBoot,
  selectedChapterId: null,
  nodeIndex: 0,
  hp: 8,
  combo: 0,
  bossHp: 5,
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
  timerCarryMs: 0,
  paused: false,
  reviewing: false,
  viewNodeIndex: null,
  nodeAttempts: {},
  nodeMcAttempt: {},
  masterySeed: {},
  reviewBossActive: false,
  reviewStreak: 0,
  reviewSessionTotal: 0,
  menuIndex: 0,
  combatFx: { boss: 'idle', player: 'idle' },
  sessionAttempts: 0,
  sessionSuccesses: 0,
  sessionMissed: [],
  startSessionHp: 8,
  chapterStars: {},

  hydrate: () => {
    const bundle = loadPlayerSave()
    const p = bundle.progress
  const settings = useSettingsStore.getState()
    set({
      reviewQueue: p.reviewQueue,
      completedChapters: p.completedChapters,
      chapterStars: p.chapterStars ?? {},
      nodeAttempts: bundle.nodeAttempts ?? {},
      selectedChapterId: p.chapterId ? p.chapterId : get().selectedChapterId,
      nodeIndex: p.chapterId ? p.nodeIndex : get().nodeIndex,
      hp: p.chapterId ? p.hp : settings.hp,
      combo: p.combo,
      bossHp: p.bossHp ?? settings.bossHp,
      bossRetries: p.bossRetries ?? 0,
    })
  },

  persist: () => {
    const s = get()
    const snapshot = {
      chapterId: s.selectedChapterId ?? '',
      nodeIndex: s.nodeIndex,
      hp: s.hp,
      combo: s.combo,
      bossHp: s.bossHp,
      bossRetries: s.bossRetries,
      reviewQueue: s.reviewQueue,
      completedChapters: s.completedChapters,
      chapterStars: s.chapterStars,
      lastPlayedAt: Date.now(),
    }
    commitPlayerSave({ progress: snapshot, nodeAttempts: s.nodeAttempts })
  },

  selectChapter: (id) =>
    set((s) => {
      const idx = s.chapters.findIndex((c) => c.id === id)
      return { selectedChapterId: id, menuIndex: idx >= 0 ? idx : 0 }
    }),
  setScreen: (screen) =>
    set({
      screen,
      menuIndex: 0,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      nodeResolved: false,
      timerStartedAt: null,
      timerCarryMs: 0,
      paused: false,
      shortcutLock: false,
    }),

  enterLesson: (chapterId) => {
    set((s) => {
      const idx = s.chapters.findIndex((c) => c.id === chapterId)
      return { selectedChapterId: chapterId, screen: 'lesson', menuIndex: idx >= 0 ? idx : s.menuIndex }
    })
  },

  finishLessonAndStart: () => {
    const id = get().selectedChapterId
    if (id) {
      useSettingsStore.getState().markLessonSeen(id)
      const ch = get().chapters.find((c) => c.id === id)
      if (ch) useSettingsStore.getState().markChapterNodeTypesPracticed(id, ch.nodes)
      if (useSettingsStore.getState().gameMode === 'game' && isGameSliceChapter(id) && ch) {
        void import('./gameSessionStore').then((m) => m.useGameSessionStore.getState().startSlice(ch))
        return
      }
    }
    get().startChapter()
  },

  startChapterAt: (nodeIndex) => {
    const id = get().selectedChapterId
    if (!id) return
    const settings = useSettingsStore.getState()
    if (!chapterLessonComplete(settings, id)) {
      set({ selectedChapterId: id })
      get().enterLesson(id)
      return
    }
    const ch = get().chapters.find((c) => c.id === id)
    if (!ch) return
    const idx = Math.max(0, Math.min(nodeIndex, ch.nodes.length - 1))
    const bossStart = ch.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id))
    const atBoss = bossStart !== -1 && idx >= bossStart
    set({
      screen: atBoss ? 'boss' : 'playing',
      nodeIndex: idx,
      nodeMcAttempt: {},
      hp: settings.hp,
      combo: 0,
      bossHp: settings.bossHp,
      bossRetries: 0,
      explanationOpen: false,
      explanationUnlocked: false,
      nodeResolved: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
      timerCarryMs: 0,
      paused: false,
      sessionAttempts: 0,
      sessionSuccesses: 0,
      sessionMissed: [],
      startSessionHp: settings.hp,
      combatFx: { boss: 'idle', player: 'idle' },
      reviewing: false,
      viewNodeIndex: null,
    })
    get().persist()
  },

  startChapter: () => {
    get().startChapterAt(0)
  },

  resumeFromSave: () => {
    const p = loadProgress()
    if (!p?.chapterId) return false
    const ch = get().chapters.find((c) => c.id === p.chapterId)
    if (!ch || p.nodeIndex < 0 || p.nodeIndex >= ch.nodes.length) return false
    const settings = useSettingsStore.getState()
    if (!chapterLessonComplete(settings, p.chapterId)) {
      set({ selectedChapterId: p.chapterId })
      get().enterLesson(p.chapterId)
      return true
    }
    const bossStart = ch.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id))
    const atBoss = bossStart !== -1 && p.nodeIndex >= bossStart
    set({
      selectedChapterId: p.chapterId,
      screen: atBoss ? 'boss' : 'playing',
      nodeIndex: p.nodeIndex,
      hp: p.hp,
      combo: p.combo,
      bossHp: p.bossHp ?? settings.bossHp,
      bossRetries: p.bossRetries ?? 0,
      nodeResolved: false,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
      timerCarryMs: 0,
      paused: false,
      sessionAttempts: 0,
      sessionSuccesses: 0,
      sessionMissed: [],
      startSessionHp: p.hp,
      combatFx: { boss: 'idle', player: 'idle' },
    })
    return true
  },

  restartChapterFromScratch: (chapterId) => {
    const id = chapterId ?? get().selectedChapterId ?? get().chapters[0]?.id
    if (!id) return
    const lessonsSeen = { ...useSettingsStore.getState().lessonsSeen }
    delete lessonsSeen[id]
    useSettingsStore.getState().patch({ lessonsSeen })
    set({ selectedChapterId: id })
    saveProgress({
      ...defaultProgress(),
      chapterId: id,
      nodeIndex: 0,
      hp: useSettingsStore.getState().hp,
      bossHp: useSettingsStore.getState().bossHp,
      completedChapters: get().completedChapters,
      chapterStars: get().chapterStars,
      reviewQueue: get().reviewQueue,
    })
    get().enterLesson(id)
  },

  openPause: () => {
    const s = get()
    let carry = s.timerCarryMs
    if (s.timerStartedAt != null) {
      carry += Date.now() - s.timerStartedAt
    }
    set({
      paused: true,
      shortcutLock: true,
      timerCarryMs: carry,
      timerStartedAt: null,
    })
  },

  closePause: () => set({ paused: false, shortcutLock: false }),

  resumeFromPause: () => {
    set({
      paused: false,
      shortcutLock: false,
      timerStartedAt: Date.now(),
    })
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
  triggerShake: () => {
    if (!shouldReduceMotion()) set({ screenShake: Date.now() })
  },
  startTimer: () => set({ timerStartedAt: Date.now() }),
  clearTimer: () => set({ timerStartedAt: null }),

  /** First visit: seed 0. Re-entering the same node in one run bumps attempt for a new shuffle. */
  touchMcNodeAttempt: (nodeId) =>
    set((s) => {
      const prev = s.nodeMcAttempt[nodeId]
      if (prev === undefined) {
        return { nodeMcAttempt: { ...s.nodeMcAttempt, [nodeId]: 0 } }
      }
      return { nodeMcAttempt: { ...s.nodeMcAttempt, [nodeId]: prev + 1 } }
    }),

  recordWrong: (node, kind) => {
    if (get().reviewBossActive) return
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
    const isBoss = boss
    const cur = get().currentNode()
    if (cur) {
      const hz = cur.prompt.hanzi
      if (hz && get().reviewBossActive) {
        void (async () => {
          const row = await reviewDb.words.get(hz)
          if (row) {
            const next = gradeReviewCard(row, true)
            if (next) await persistGradedCard(next)
          }
        })()
      } else if (hz) {
        void seedFromHanzi(hz, cur.chapterId)
        scheduleWordReview(hz, cur.chapterId, cur.id, true)
      }
      set((s) => ({
        nodeAttempts: {
          ...s.nodeAttempts,
          [cur.id]: {
            success: true,
            detail: 'Đúng',
            correctHint: cur.prompt.pinyin ?? cur.prompt.rawPinyin,
          },
        },
      }))
    }
    set((s) => ({
      combo: s.combo + 1,
      reviewStreak: s.reviewBossActive ? s.reviewStreak + 1 : s.reviewStreak,
      nodeResolved: true,
      explanationUnlocked: !boss,
      lastMessage: 'Chính xác! [Enter] tiếp',
      timerStartedAt: null,
      sessionAttempts: s.sessionAttempts + 1,
      sessionSuccesses: s.sessionSuccesses + 1,
      combatFx: isBoss
        ? { boss: 'hit' as BossState, player: 'celebrate' }
        : { boss: 'idle', player: 'celebrate' },
    }))
    get().persist()
    globalThis.setTimeout?.(() => {
      useGameStore.setState({ combatFx: { boss: 'idle', player: 'idle' } })
    }, 500)
  },

  onNodeFail: (node, kind, message) => {
    set((s) => ({
      nodeAttempts: {
        ...s.nodeAttempts,
        [node.id]: {
          success: false,
          detail: message ?? failMessageVi(kind),
          correctHint: node.prompt.pinyin ?? node.prompt.rawPinyin,
        },
      },
    }))
    const isBoss = get().isBossPhase()
    const ch = get().chapters.find((c) => c.id === get().selectedChapterId)
    const bossStart = ch?.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id)) ?? -1

    set((s) => {
      const boss = get().isBossPhase()
      const practice = useSettingsStore.getState().practiceMode
      const next: Partial<GameState> = {
        combo: 0,
        nodeResolved: true,
        explanationUnlocked: !boss,
        lastMessage: (() => {
          const base = message ?? failMessageVi(kind)
          const bits = [node.prompt.hanViet, node.prompt.meaningVi, node.prompt.mnemonic].filter(Boolean)
          return bits.length ? `${base} — ${bits.join(' · ')}` : base
        })(),
        timerStartedAt: null,
      }
      const ch0 = get().chapters.find((c) => c.id === get().selectedChapterId)
      const cur = ch0?.nodes[s.nodeIndex]
      const warmup = cur && ch0 ? nodeSegment(ch0, cur) === 'warmup' : false

      next.combatFx = isBoss
        ? { boss: 'attack', player: 'hit' }
        : { boss: 'idle', player: 'hit' }
      next.sessionAttempts = s.sessionAttempts + 1
      if (cur?.prompt.pinyin) {
        next.sessionMissed = [...s.sessionMissed, cur.prompt.pinyin]
      }

      if (isBoss) {
        const newBossHp = practice ? s.bossHp : Math.max(0, s.bossHp - 1)
        next.bossHp = newBossHp
        if (!practice && newBossHp === 0 && bossStart !== -1) {
          next.bossHp = useSettingsStore.getState().bossHp
          next.bossRetries = s.bossRetries + 1
          next.nodeIndex = bossStart
          next.nodeResolved = false
          next.explanationOpen = false
          next.explanationUnlocked = false
          next.timerStartedAt = Date.now()
        }
      } else {
        const newHp = practice || warmup ? s.hp : Math.max(0, s.hp - 1)
        next.hp = newHp
        if (!practice && !warmup && newHp === 0) {
          next.screen = 'chapter-select'
          next.hp = useSettingsStore.getState().hp
        }
      }
      return next
    })
    if (get().reviewBossActive && node.prompt.hanzi) {
      void (async () => {
        const row = await reviewDb.words.get(node.prompt.hanzi!)
        if (row) {
          const next = gradeReviewCard(row, false)
          if (next) await persistGradedCard(next)
        }
      })()
      set({ reviewStreak: 0 })
    } else if (node.prompt.hanzi) {
      scheduleWordReview(node.prompt.hanzi, node.chapterId, node.id, false)
    }
    get().recordWrong(node, kind)
    get().persist()
    get().triggerShake()
    globalThis.setTimeout?.(() => {
      useGameStore.setState({
        combatFx: { boss: 'idle', player: 'idle' },
      })
    }, 450)
  },

  advanceNode: () => {
    const s = get()
    const ch = get().chapters.find((c) => c.id === s.selectedChapterId)
    if (!ch) return false
    const nextIdx = s.nodeIndex + 1
    const bossStart = ch.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id))
    const wasBoss = bossStart !== -1 && s.nodeIndex >= bossStart

    if (wasBoss) {
      const lastBossId = ch.bossNodeIds[ch.bossNodeIds.length - 1]
      const current = ch.nodes[s.nodeIndex]
      if (current && current.id === lastBossId) {
        const acc =
          s.sessionAttempts > 0 ? s.sessionSuccesses / s.sessionAttempts : 1
        const stars = computeStars(s.hp, s.startSessionHp, acc)
        const chapterStars = { ...s.chapterStars, [ch.id]: Math.max(stars, s.chapterStars[ch.id] ?? 0) }
        set({
          screen: 'chapter-results',
          completedChapters: [...new Set([...s.completedChapters, ch.id])],
          chapterStars,
          nodeResolved: false,
          combatFx: { boss: 'defeat', player: 'celebrate' },
        })
        get().persist()
        return true
      }
    }

    if (nextIdx >= ch.nodes.length) {
      if (ch.id === REVIEW_BOSS_CHAPTER) {
        get().finishReviewBoss()
        return true
      }
      const acc = s.sessionAttempts > 0 ? s.sessionSuccesses / s.sessionAttempts : 1
      const stars = computeStars(s.hp, s.startSessionHp, acc)
      set({
        screen: 'chapter-results',
        chapterStars: { ...s.chapterStars, [ch.id]: Math.max(stars, s.chapterStars[ch.id] ?? 0) },
        completedChapters: [...new Set([...s.completedChapters, ch.id])],
        nodeResolved: false,
      })
      get().persist()
      return true
    }

    if (bossStart !== -1 && nextIdx === bossStart) {
      set({
        nodeIndex: nextIdx,
        screen: 'boss',
        bossHp: useSettingsStore.getState().bossHp,
        nodeResolved: false,
        explanationOpen: false,
        explanationUnlocked: false,
        lastMessage: null,
        timerStartedAt: null,
        timerCarryMs: 0,
        combatFx: { boss: 'idle', player: 'idle' },
      })
      get().persist()
      return true
    }

    set({
      nodeIndex: nextIdx,
      nodeResolved: false,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      timerStartedAt: null,
      timerCarryMs: 0,
      paused: false,
    })
    get().persist()
    return true
  },

  resetCurrentNode: () =>
    set({
      nodeResolved: false,
      explanationOpen: false,
      explanationUnlocked: false,
      lastMessage: null,
      timerStartedAt: null,
      timerCarryMs: 0,
      paused: false,
      shortcutLock: false,
    }),

  displayNodeIndex: () => {
    const s = get()
    return s.viewNodeIndex ?? s.nodeIndex
  },

  maxReviewIndex: () => {
    const s = get()
    return Math.max(0, s.nodeIndex - (s.nodeResolved ? 0 : 1))
  },

  currentNode: () => {
    const { selectedChapterId, nodeIndex } = get()
    const ch = get().chapters.find((c) => c.id === selectedChapterId)
    return ch?.nodes[nodeIndex] ?? null
  },

  goReviewBack: () => {
    const s = get()
    if (s.paused) return
    const max = get().maxReviewIndex()
    if (max < 0 || s.nodeIndex <= 0) return
    let carry = s.timerCarryMs
    if (s.timerStartedAt != null) carry += Date.now() - s.timerStartedAt
    const nextView = s.viewNodeIndex === null ? s.nodeIndex - 1 : Math.max(0, s.viewNodeIndex - 1)
    if (nextView > max) return
    set({
      reviewing: true,
      viewNodeIndex: nextView,
      timerCarryMs: carry,
      timerStartedAt: null,
      explanationOpen: false,
    })
  },

  goReviewForward: () => {
    const s = get()
    if (s.viewNodeIndex === null) return
    const max = get().maxReviewIndex()
    const next = s.viewNodeIndex + 1
    if (next > max) {
      get().exitReview()
      return
    }
    set({ viewNodeIndex: next })
  },

  exitReview: () => {
    const s = get()
    set({
      reviewing: false,
      viewNodeIndex: null,
      timerStartedAt: s.nodeResolved ? null : Date.now(),
    })
  },

  isBossPhase: () => {
    const s = get()
    if (s.screen === 'boss') return true
    const ch = get().chapters.find((c) => c.id === s.selectedChapterId)
    const node = ch?.nodes[s.nodeIndex]
    return node ? ch!.bossNodeIds.includes(node.id) : false
  },

  startReviewBoss: async () => {
    const cards = await dueWordReviews(20)
    const nodes = buildReviewNodeList(cards)
    if (!nodes.length) {
      set({
        lastMessage: 'Review hôm nay: chưa có thẻ đến hạn — chơi vài ải HSK để thêm từ.',
        screen: 'menu',
      })
      return
    }
    const chapter: Chapter = {
      id: REVIEW_BOSS_CHAPTER,
      phase: 1,
      title: 'Review hôm nay',
      mapLabel: 'Ôn FSRS',
      theme: 'library',
      description: 'Ôn từ đến hạn — không trừ HP.',
      nodes,
      warmupNodeIds: [],
      bossNodeIds: [],
      track: 'hsk',
    }
    useSettingsStore.getState().patch({ practiceMode: true })
    set((s) => ({
      chapters: [...s.chapters.filter((c) => c.id !== REVIEW_BOSS_CHAPTER), chapter],
      selectedChapterId: REVIEW_BOSS_CHAPTER,
      screen: 'review-boss',
      nodeIndex: 0,
      reviewBossActive: true,
      reviewStreak: 0,
      reviewSessionTotal: nodes.length,
      hp: s.hp,
      nodeResolved: false,
      explanationOpen: false,
      lastMessage: null,
      timerStartedAt: Date.now(),
      timerCarryMs: 0,
      sessionAttempts: 0,
      sessionSuccesses: 0,
      sessionMissed: [],
    }))
  },

  finishReviewBoss: () => {
    const streak = get().reviewStreak
    const total = get().reviewSessionTotal
    const best = useSettingsStore.getState().reviewStreakBest ?? 0
    useSettingsStore.getState().patch({
      practiceMode: false,
      reviewStreakBest: Math.max(best, streak),
    })
    set({
      reviewBossActive: false,
      screen: 'menu',
      selectedChapterId: null,
      lastMessage: `Xong ôn tập: ${total} thẻ · chuỗi cao nhất ${streak}.`,
      nodeResolved: false,
    })
  },

  menuDown: (dir) => {
    const screen = get().screen
    const max =
      screen === 'chapter-select'
        ? get().chapters.length - 1
        : screen === 'settings'
          ? 12
          : screen === 'menu'
            ? 4
            : 1
    set((s) => ({
      menuIndex: Math.max(0, Math.min(max, s.menuIndex + dir)),
    }))
  },
}))

if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_E2E === '1' && typeof window !== 'undefined') {
  ;(window as unknown as { __game?: typeof useGameStore }).__game = useGameStore
}