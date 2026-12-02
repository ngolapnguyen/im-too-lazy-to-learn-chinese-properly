import type { PuzzleNode } from '../types/game'
import type { DifficultyPreset, GameSettings } from '../types/settings'

export const PRESET_MULTIPLIER: Record<DifficultyPreset, number> = {
  easy: 3.5,
  medium: 2,
  hard: 1,
}

export const PRESET_HP: Record<DifficultyPreset, { hp: number; bossHp: number }> = {
  easy: { hp: 8, bossHp: 5 },
  medium: { hp: 5, bossHp: 3 },
  hard: { hp: 3, bossHp: 2 },
}

/** Boss nodes use a stricter multiplier than normal nodes (min 0.85× preset). */
const BOSS_TIME_FACTOR = 0.85

export function getEffectiveTimeLimitMs(
  node: PuzzleNode,
  settings: Pick<GameSettings, 'timerEnabled' | 'timeMultiplier' | 'difficulty' | 'practiceMode'>,
  isBoss: boolean,
  isWarmup = false,
): number | undefined {
  if (isWarmup || !settings.timerEnabled || settings.practiceMode) return undefined
  if (!node.timeLimitMs) return undefined

  const mult = settings.timeMultiplier || PRESET_MULTIPLIER[settings.difficulty]
  const bossMult = isBoss ? mult * BOSS_TIME_FACTOR : mult
  let ms = Math.round(node.timeLimitMs * bossMult)
  if (settings.difficulty === 'easy') {
    ms = Math.max(ms, 10_000)
  }
  return ms
}

export type PostAnswerKey = 'Enter' | 'Escape' | 'Tab' | 'r' | 'R'

const POST_ANSWER_KEYS = new Set(['Enter', 'Escape', 'Tab', 'r', 'R'])

export function isKeyAllowedWhenAnswerLocked(key: string, _mode: string): boolean {
  if (POST_ANSWER_KEYS.has(key)) return true
  if (key === ' ') return false
  return false
}

export function isAnswerInputKey(key: string, mode: string): boolean {
  if (mode === 'quick_pick') return '1234hjkl'.includes(key)
  if (mode === 'grid') return 'qweasdzxc'.includes(key)
  if (mode === 'radical') return 'asdfjkghl'.includes(key)
  return false
}

export function failMessageVi(kind: string): string {
  if (kind === 'timeout') {
    return 'Hết giờ! [R] nghe đáp án · [Tab] giải thích · [Enter] tiếp'
  }
  return '[Enter] tiếp · [Tab] giải thích · [R] nghe lại'
}