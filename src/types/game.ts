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

export interface Chapter {
  id: string
  phase: 1 | 2 | 3
  title: string
  description: string
  nodes: PuzzleNode[]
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

export type ShortcutMode = 'typing' | 'quick_pick' | 'radical' | 'grid' | 'menu'