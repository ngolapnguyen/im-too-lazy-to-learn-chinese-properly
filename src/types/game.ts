export type NodeType =
  | 'AUDIO_MINIMAL_PAIR'
  | 'STRICT_PINYIN_TYPING'
  | 'RADICAL_CRAFTING'
  | 'VISUAL_DISCRIMINATION'
  | 'TONE_SPEAKING_CHECK'
  | 'CLOZE_CONTEXT_TYPING'
  | 'TOKEN_REORDER'

export interface PuzzleNode {
  id: string
  chapterId: string
  type: NodeType
  timeLimitMs?: number
  prompt: {
    audioUrl?: string
    hanzi?: string
    pinyin?: string
    rawPinyin?: string
    meaningVi?: string
    contextSentence?: string
  }
  options?: {
    keyBinding: string
    label: string
    audioUrl?: string
    isCorrect: boolean
  }[]
  radicalSequence?: string[]
  radicalKeyMap?: Record<string, string>
  explanation: {
    breakdown: string
    examples: { hanzi: string; pinyin: string; vi: string }[]
  }
}

export type StageSegment = 'warmup' | 'challenge' | 'boss'

export interface Chapter {
  id: string
  phase: 1 | 2 | 3
  title: string
  description: string
  /** Ải theme for background art */
  theme: 'bamboo' | 'library' | 'mountain' | 'city'
  mapLabel: string
  nodes: PuzzleNode[]
  warmupNodeIds: string[]
  bossNodeIds: string[]
}

export interface ReviewItem {
  nodeId: string
  chapterId: string
  wrongAt: number
  kind: string
}

export interface ProgressSnapshot {
  chapterId: string
  nodeIndex: number
  hp: number
  combo: number
  bossHp?: number
  bossRetries?: number
  /** Reserved for Dexie/FSRS in later milestones */
  reviewQueue: ReviewItem[]
  completedChapters: string[]
  chapterStars: Record<string, number>
  lastPlayedAt: number
}

export type GameScreen =
  | 'menu'
  | 'chapter-select'
  | 'lesson'
  | 'tutorial'
  | 'settings'
  | 'playing'
  | 'boss'
  | 'chapter-clear'
  | 'chapter-results'

export type ShortcutMode = 'typing' | 'quick_pick' | 'radical' | 'grid' | 'menu'