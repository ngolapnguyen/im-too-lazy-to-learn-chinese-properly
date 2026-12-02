export type DifficultyPreset = 'easy' | 'medium' | 'hard'

export interface GameSettings {
  difficulty: DifficultyPreset
  /** Overrides preset when set from settings screen */
  timeMultiplier: number
  timerEnabled: boolean
  hp: number
  bossHp: number
  autoReplayAudio: boolean
  soundVolume: number
  soundMuted: boolean
  showPinyinAfterMistake: boolean
  practiceMode: boolean
  tutorialComplete: boolean
  lessonsSeen: Record<string, boolean>
  bgmEnabled: boolean
  crtScanlines: boolean
  reduceMotion: boolean
  fontScale: 'sm' | 'md' | 'lg'
}

export const DEFAULT_SETTINGS: GameSettings = {
  difficulty: 'easy',
  timeMultiplier: 3.5,
  timerEnabled: true,
  hp: 8,
  bossHp: 5,
  autoReplayAudio: true,
  soundVolume: 0.85,
  soundMuted: false,
  showPinyinAfterMistake: true,
  practiceMode: false,
  tutorialComplete: false,
  lessonsSeen: {},
  bgmEnabled: true,
  crtScanlines: false,
  reduceMotion: false,
  fontScale: 'md',
}