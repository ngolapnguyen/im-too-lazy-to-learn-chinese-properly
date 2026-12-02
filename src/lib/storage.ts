import type { ProgressSnapshot } from '../types/game'

const KEY = 'chinese-puzzle-progress-v1'

export function loadProgress(): ProgressSnapshot | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as ProgressSnapshot
  } catch {
    return null
  }
}

export function saveProgress(snapshot: ProgressSnapshot): void {
  localStorage.setItem(KEY, JSON.stringify(snapshot))
}

export function defaultProgress(): ProgressSnapshot {
  return {
    chapterId: '',
    nodeIndex: 0,
    hp: 5,
    combo: 0,
    reviewQueue: [],
    completedChapters: [],
    chapterStars: {},
    lastPlayedAt: Date.now(),
  }
}