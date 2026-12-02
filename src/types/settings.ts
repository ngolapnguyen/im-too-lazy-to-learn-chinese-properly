export type DifficultyPreset = 'easy' | 'medium' | 'hard'
export type FontSize = 's' | 'm' | 'l'
export type KeyStyle = 'num' | 'hjkl' | 'both'
export type VoiceGender = 'female' | 'male'

export interface GameSettings {
  difficulty: DifficultyPreset
  fontSize: FontSize
  reducedMotion: boolean
  toneColors: boolean
  voiceVolume: number
  voiceRate: number
  /** Edge-TTS voice set */
  voiceGender: VoiceGender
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
  /** Highest lesson slide index reached (inclusive) per chapter — gates map nodes */
  lessonSlideProgress: Record<string, number>
  /** `${chapterId}:${NodeType}` — completed thử trước in lesson */
  nodeTypesPracticed: Record<string, boolean>
  /** Legacy alias for voiceVolume mute */
  soundMuted: boolean
  /** Skip optional intro pronunciation maps; HSK L1 still needs minimum tone lesson. */
  introFoundationSkipped?: boolean
}

export const DEFAULT_SETTINGS: GameSettings = {
  difficulty: 'easy',
  fontSize: 'm',
  reducedMotion: false,
  toneColors: true,
  voiceVolume: 0.85,
  voiceRate: 1,
  voiceGender: 'female',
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
  lessonSlideProgress: {},
  nodeTypesPracticed: {},
  soundMuted: false,
  introFoundationSkipped: false,
}