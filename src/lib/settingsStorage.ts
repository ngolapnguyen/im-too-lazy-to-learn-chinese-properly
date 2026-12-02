import { DEFAULT_SETTINGS, type DifficultyPreset, type GameSettings } from '../types/settings'
import { PRESET_HP, PRESET_MULTIPLIER } from './gameLogic'

const KEY = 'chinese-puzzle-settings-v1'

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULT_SETTINGS }
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as GameSettings) }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(s: GameSettings): void {
  localStorage.setItem(KEY, JSON.stringify(s))
}

export function applyDifficultyPreset(preset: DifficultyPreset): GameSettings {
  const base = loadSettings()
  const next: GameSettings = {
    ...base,
    difficulty: preset,
    timeMultiplier: PRESET_MULTIPLIER[preset],
    hp: PRESET_HP[preset].hp,
    bossHp: PRESET_HP[preset].bossHp,
    timerEnabled: preset !== 'easy' ? base.timerEnabled : base.timerEnabled,
  }
  saveSettings(next)
  return next
}