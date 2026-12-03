import pool from './hsk1-duel-pool.json'
import type { ContentItem, GameLaunchConfig } from '../game/contract'

const POS_VI: Record<string, string> = { m: 'số từ', r: 'đại từ', a: 'tính từ', n: 'danh từ', v: 'động từ', d: 'phó từ', ns: 'địa danh' }

export const DUEL_ITEMS: ContentItem[] = pool.words.map((w) => ({
  ...w,
  posVi: POS_VI[w.pos] ?? undefined,
  theoryRef: 'hsk1/vocab',
}))

export type DuelDifficulty = 'easy' | 'medium' | 'hard'
const AI: Record<DuelDifficulty, { attackIntervalMs: number; hp: number }> = {
  easy: { attackIntervalMs: 7000, hp: 1200 },
  medium: { attackIntervalMs: 5200, hp: 1400 },
  hard: { attackIntervalMs: 3600, hp: 1600 },
}

/** weakItemIds stands in for FSRS: in the real app = due cards + lapses, from Dexie. */
export function duelLevel(seed = 20261203, difficulty: DuelDifficulty = 'medium'): GameLaunchConfig {
  return {
    nodeId: 'proto-hsk1-duel-su-huynh',
    mode: 'duel',
    titleVi: 'Tỉ võ · Sư huynh Trương',
    content: DUEL_ITEMS,
    seed,
    difficulty: { hp: 1000, speedMul: 1, showMeaning: true, hintAfterMisses: 1 },
    duel: {
      opponent: { nameVi: 'SƯ HUYNH TRƯƠNG', heavyEvery: 4, ...AI[difficulty] },
      playerHp: 1000,
      weakItemIds: ['hsk1:两', 'hsk1:四', 'hsk1:十', 'hsk1:九', 'hsk1:茶'],
      promptMix: { read: 4, meaning: 3, listen: 2 },
    },
  }
}
