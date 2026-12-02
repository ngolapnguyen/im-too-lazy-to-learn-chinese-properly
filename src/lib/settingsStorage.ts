import { DEFAULT_SETTINGS, type DifficultyPreset, type FontSize, type GameSettings } from '../types/settings'
import { PRESET_HP, PRESET_MULTIPLIER } from './gameLogic'

const KEY = 'chinese-puzzle-settings-v2'

type LegacyV1 = Partial<GameSettings> & {
  timerEnabled?: boolean
  autoReplayAudio?: boolean
  soundVolume?: number
  fontScale?: 'sm' | 'md' | 'lg'
  reduceMotion?: boolean
  bgmEnabled?: boolean
  crtScanlines?: boolean
}

function fontScaleToSize(scale?: string): FontSize {
  if (scale === 'sm') return 's'
  if (scale === 'lg') return 'l'
  return 'm'
}

function migrateRaw(raw: LegacyV1): GameSettings {
  const base = { ...DEFAULT_SETTINGS, ...raw }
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
    voiceGender: base.voiceGender ?? 'female',
    lessonSlideProgress: base.lessonSlideProgress ?? {},
    keyStyle: base.keyStyle ?? 'both',
    selectSubmits: base.selectSubmits ?? false,
  }
}

export function loadSettings(): GameSettings {
  try {
    const rawV2 = localStorage.getItem(KEY)
    if (rawV2) return migrateRaw(JSON.parse(rawV2) as LegacyV1)
    const rawV1 = localStorage.getItem('chinese-puzzle-settings-v1')
    if (rawV1) {
      const next = migrateRaw(JSON.parse(rawV1) as LegacyV1)
      saveSettings(next)
      return next
    }
    return { ...DEFAULT_SETTINGS }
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
  }
  saveSettings(next)
  return next
}