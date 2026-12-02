import { DEFAULT_SETTINGS, type DifficultyPreset, type FontSize, type GameSettings } from '../types/settings'
import { PRESET_HP, PRESET_MULTIPLIER } from './gameLogic'
import { commitPlayerSave } from './playerSave'
import { loadPlayerSave } from './saveRepair'

export const SETTINGS_STORAGE_KEY = 'chinese-puzzle-settings-v2'

type LegacyV1 = Partial<GameSettings> & {
  timerEnabled?: boolean
  autoReplayAudio?: boolean
  soundVolume?: number
  fontScale?: 'sm' | 'md' | 'lg'
  reduceMotion?: boolean
  bgmEnabled?: boolean
  crtScanlines?: boolean
  /** Removed — ignored on load */
  voiceGender?: string
}

function fontScaleToSize(scale?: string): FontSize {
  if (scale === 'sm') return 's'
  if (scale === 'lg') return 'l'
  return 'm'
}

export function migrateSettingsRaw(raw: LegacyV1): GameSettings {
  const { voiceGender: _removedVoiceGender, ...rest } = raw
  const base = { ...DEFAULT_SETTINGS, ...rest }
  const fontSize = base.fontSize ?? fontScaleToSize(raw.fontScale)
  const reducedMotion = base.reducedMotion ?? raw.reduceMotion ?? false
  const voiceVolume = base.voiceVolume ?? raw.soundVolume ?? DEFAULT_SETTINGS.voiceVolume
  const autoPlay = base.autoPlay ?? raw.autoReplayAudio ?? true
  const timerOn = base.timerOn ?? raw.timerEnabled ?? true
  return {
    ...DEFAULT_SETTINGS,
    ...base,
    fontSize,
    reducedMotion,
    voiceVolume,
    autoPlay,
    timerOn,
    toneColors: base.toneColors ?? true,
    voiceRate: base.voiceRate ?? 1,
    lessonSlideProgress: base.lessonSlideProgress ?? {},
    keyStyle: base.keyStyle ?? 'both',
    selectSubmits: base.selectSubmits ?? false,
  }
}

export function loadSettings(): GameSettings {
  try {
    return loadPlayerSave().settings
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(s: GameSettings): void {
  commitPlayerSave({ settings: migrateSettingsRaw(s) })
}

export function applyDifficultyPreset(preset: DifficultyPreset): GameSettings {
  const base = loadPlayerSave().settings
  const next: GameSettings = {
    ...base,
    difficulty: preset,
    timeMultiplier: PRESET_MULTIPLIER[preset],
    hp: PRESET_HP[preset].hp,
    bossHp: PRESET_HP[preset].bossHp,
  }
  saveSettings(next)
  return next
}