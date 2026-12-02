import type { Chapter, PuzzleNode, StageSegment } from '../types/game'

export function nodeSegment(ch: Chapter, node: PuzzleNode): StageSegment {
  if (ch.bossNodeIds.includes(node.id)) return 'boss'
  if (ch.warmupNodeIds.includes(node.id)) return 'warmup'
  return 'challenge'
}

export function segmentLabel(seg: StageSegment): string {
  if (seg === 'warmup') return 'Khởi động · không trừ HP nhẹ'
  if (seg === 'boss') return 'Ải cuối · Yêu quái'
  return 'Thử thách'
}

export function isChapterUnlocked(ch: Chapter, completed: string[]): boolean {
  const order = ['ch1-zh-z-tones', 'ch2-jqx-radicals']
  const idx = order.indexOf(ch.id)
  if (idx <= 0) return true
  return completed.includes(order[idx - 1]!)
}

export function computeStars(hpLeft: number, maxHp: number, accuracy: number): number {
  if (accuracy >= 0.85 && hpLeft >= maxHp * 0.6) return 3
  if (accuracy >= 0.65 || hpLeft >= maxHp * 0.35) return 2
  return 1
}