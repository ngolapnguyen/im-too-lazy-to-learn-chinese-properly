export type DifficultyPreset = 'easy' | 'medium' | 'hard'
export type FontSize = 's' | 'm' | 'l'
export type KeyStyle = 'num' | 'hjkl' | 'both'

export interface GameSettings {
  difficulty: DifficultyPreset
  fontSize: FontSize
  reducedMotion: boolean
  toneColors: boolean
  voiceVolume: number
  voiceRate: number
  autoPlay: boolean
  keyStyle: KeyStyle
  selectSubmits: boolean
  timerOn: boolean
  /** Preset-derived; synced when difficulty changes */
  timeMultiplier: number
  hp: number
  bossHp: number
  showPinyinAfterMistake: boolean
  practiceMode: boolean
  tutorialComplete: boolean
  lessonsSeen: Record<string, boolean>
  /** `${chapterId}:${NodeType}` — completed thử trước in lesson */
  nodeTypesPracticed: Record<string, boolean>
  /** Legacy alias for voiceVolume mute */
  soundMuted: boolean
}

export const DEFAULT_SETTINGS: GameSettings = {
  difficulty: 'easy',
  fontSize: 'm',
  reducedMotion: false,
  toneColors: true,
  voiceVolume: 0.85,
  voiceRate: 1,
  autoPlay: true,
  keyStyle: 'both',
  selectSubmits: false,
  timerOn: true,
  timeMultiplier: 3.5,
  hp: 8,
  bossHp: 5,
  showPinyinAfterMistake: true,
  practiceMode: false,
  tutorialComplete: false,
  lessonsSeen: {},
  nodeTypesPracticed: {},
  soundMuted: false,
}