import type { ProgressSnapshot } from '../types/game'
import { commitPlayerSave } from './playerSave'
import { loadPlayerSave } from './saveRepair'

export const PROGRESS_STORAGE_KEY = 'chinese-puzzle-progress-v1'

export function migrateProgressRaw(raw: Partial<ProgressSnapshot>): ProgressSnapshot {
  const base: ProgressSnapshot = {
    chapterId: raw.chapterId ?? '',
    nodeIndex: raw.nodeIndex ?? 0,
    hp: raw.hp ?? 8,
    combo: raw.combo ?? 0,
    bossHp: raw.bossHp,
    bossRetries: raw.bossRetries,
    reviewQueue: raw.reviewQueue ?? [],
    completedChapters: raw.completedChapters ?? [],
    chapterStars: raw.chapterStars ?? {},
    lastPlayedAt: raw.lastPlayedAt ?? Date.now(),
  }
  return base
}

export function loadProgress(): ProgressSnapshot | null {
  const p = loadPlayerSave().progress
  const hasData =
    !!p.chapterId ||
    p.nodeIndex > 0 ||
    p.completedChapters.length > 0 ||
    Object.keys(p.chapterStars).length > 0 ||
    p.reviewQueue.length > 0
  return hasData ? p : null
}

export function saveProgress(snapshot: ProgressSnapshot): void {
  commitPlayerSave({ progress: migrateProgressRaw(snapshot) })
}

export function defaultProgress(): ProgressSnapshot {
  return {
    chapterId: '',
    nodeIndex: 0,
    hp: 8,
    combo: 0,
    reviewQueue: [],
    completedChapters: [],
    chapterStars: {},
    lastPlayedAt: Date.now(),
  }
}