import type { Chapter, PuzzleNode, StageSegment } from '../types/game'
import { hskLevel1ChapterIds } from './hskChapterOrder'
import { hsk1IntroFoundationMet } from './introFoundation'
import { loadSettings } from './settingsStorage'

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
  if (ch.comingSoon) return false

  if (ch.track === 'hsk' && ch.hskLevel === 1 && ch.nodes.length > 0) {
    const order = hskLevel1ChapterIds()
    const idx = order.indexOf(ch.id)
    if (idx < 0) return false
    const settings = loadSettings()
    if (!hsk1IntroFoundationMet(settings)) return false
    if (idx === 0) return true
    return completed.includes(order[idx - 1]!)
  }

  const introOrder = ['ch1-zh-z-tones', 'ch2-jqx-radicals']
  const idx = introOrder.indexOf(ch.id)
  if (idx <= 0 && ch.track !== 'hsk') return true
  if (idx > 0) return completed.includes(introOrder[idx - 1]!)
  return false
}

export function computeStars(hpLeft: number, maxHp: number, accuracy: number): number {
  if (accuracy >= 0.85 && hpLeft >= maxHp * 0.6) return 3
  if (accuracy >= 0.65 || hpLeft >= maxHp * 0.35) return 2
  return 1
}