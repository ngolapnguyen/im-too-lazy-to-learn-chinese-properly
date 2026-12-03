/**
 * React shell <-> Phaser contract. The ONLY types both sides share.
 * Phaser never imports zustand/dexie; React never imports Phaser.
 */
export type GameModeId =
  | 'duel' // Tỉ võ (flagship, prototype)
  | 'pinyin-battle' // Đánh cột gỗ (prototype)
  | 'tone-bell' // Gõ chuông
  | 'radical-forge' // Ghép bộ thủ
  | 'water-carry' // Gánh nước
  | 'kata-order' // Đi quyền phổ (sentence order / bug hunt)
  // later: 'teahouse-dictation' (Nghe trộm trà quán), 'brush' (Luyện bút)
  // Daily review (Luyện công sáng) and the 30 s warm-up reuse 'duel'/'pinyin-battle' with other configs.

/** One learnable thing (word / syllable / radical / grammar pattern). id is the FSRS key. */
export interface ContentItem {
  id: string
  hanzi: string
  pinyin: string
  rawPinyin: string
  meaningVi: string
  hanViet?: string | null
  audio?: string | null
  /** theory card to jump back to on fail (lesson slide id) */
  theoryRef?: string
  /** part of speech label, Vietnamese (danh từ, động từ …) */
  posVi?: string
}

export interface WaveSpec {
  /** item ids for this wave, in spawn pool */
  itemIds: string[]
  count: number
  spawnEveryMs: number
  /** fuse burn per second (0.06 ≈ 16 s before the post strikes back) */
  fallSpeed: number
  maxAlive: number
}

/** Tỉ võ (flagship duel) parameters. */
export interface DuelSpec {
  opponent: {
    nameVi: string
    hp: number
    /** ms the AI needs to charge one attack if you hesitate (lower = harder) */
    attackIntervalMs: number
    /** every N-th AI attack is a telegraphed heavy "chiêu tủ" you must BLOCK with a tone question */
    heavyEvery: number
  }
  playerHp: number
  /** FSRS-weak / due item ids: weighted ×3 and used for the opponent's "chiêu tủ" */
  weakItemIds: string[]
  /** relative weights of prompt directions */
  promptMix: { read: number; meaning: number; listen: number }
  /** Easy mode: scale player self-damage on wrong answers */
  wrongDamageScale?: number
}

export interface GameLaunchConfig {
  nodeId: string
  mode: GameModeId
  content: ContentItem[]
  /** 'pinyin-battle' (Đánh cột gỗ) only. Real repo: make params a discriminated union per mode. */
  waves?: WaveSpec[]
  /** 'duel' (Tỉ võ) only */
  duel?: DuelSpec
  difficulty: { hp: number; speedMul: number; showMeaning: boolean; hintAfterMisses: number }
  seed: number
  /** labels for HUD, already in Vietnamese */
  titleVi: string
}

export type MistakeKind = 'tone' | 'syllable' | 'escaped' | 'unknown_target' | 'timeout' | 'wrong_pick' | 'block_fail'

export interface MistakeRecord {
  itemId: string
  kind: MistakeKind
  typed?: string
  expected: string
  atMs: number
}

export interface ItemOutcome {
  itemId: string
  seen: number
  correct: number
  wrong: number
  /** ms from spawn to correct answer, first correct only */
  firstCorrectLatencyMs?: number
}

export interface GameResult {
  nodeId: string
  outcome: 'win' | 'lose' | 'quit'
  score: number
  maxCombo: number
  hpLeft: number
  mistakes: MistakeRecord[]
  itemsSeen: ItemOutcome[]
  durationMs: number
  seed: number
}

/** Events Phaser -> React (fire-and-forget, for HUD overlays/audio/analytics). */
export type GameToShellEvent =
  | { type: 'ready' }
  | { type: 'hint-request'; itemId: string; theoryRef?: string }
  | { type: 'paused' }
  | { type: 'resumed' }
  | { type: 'finished'; result: GameResult }

/** Commands React -> Phaser. */
export type ShellToGameCommand =
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'quit' }
