export type NodeOption = {
  keyBinding: string
  label: string
  hanzi?: string
  rawPinyin?: string
  meaningVi?: string
  audioUrl?: string
  isCorrect: boolean
}

export type NodeType =
  | 'AUDIO_MINIMAL_PAIR'
  | 'STRICT_PINYIN_TYPING'
  | 'RADICAL_CRAFTING'
  | 'VISUAL_DISCRIMINATION'
  | 'TONE_SPEAKING_CHECK'
  | 'CLOZE_CONTEXT_TYPING'
  | 'TOKEN_REORDER'
  | 'SYNTAX_BUG_HUNT'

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
    hanViet?: string
    mnemonic?: string
    strokeHint?: string
    contextSentence?: string
  }
  options?: NodeOption[]
  radicalSequence?: string[]
  radicalKeyMap?: Record<string, string>
  toneSpeaking?: { tone: 1 | 2 | 3 | 4; maxAttempts?: number }
  cloze?: {
    parts: { hanzi: string; pinyin: string }[]
    blankIndex: number
    answerMarked: string
    answerRaw: string
    translationVi: string
    contextAudio?: string
  }
  tokens?: {
    translationVi: string
    slots: number
    bank: { id: string; key: string; hanzi: string; pinyin: string }[]
    solution: string[]
  }
  syntax?: {
    translationVi: string
    tiles: { key: string; hanzi: string; pinyin: string; isBug?: boolean }[]
    ruleVi: string
    fixVi: string
  }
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
  /** intro = Nhập môn pinyin; hsk = syllabus track */
  track?: 'intro' | 'hsk'
  hskLevel?: number
  /** Shown on map, no playable content until generated */
  comingSoon?: boolean
}

export interface ReviewItem {
  nodeId: string
  chapterId: string
  wrongAt: number
  kind: string
}

export interface NodeAttemptRecord {
  success: boolean
  detail: string
  correctHint?: string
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
  | 'review-boss'
  | 'game-play'
  | 'game-results'

export type ShortcutMode = 'typing' | 'quick_pick' | 'radical' | 'grid' | 'menu'