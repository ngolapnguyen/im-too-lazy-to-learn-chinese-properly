import { getLesson } from '../data/lessons'
import type { GameSettings } from '../types/settings'

/** Minimum intro lesson before HSK L1 map unlock (tones + pinyin basics). */
const HSK_GATE_SLIDE_ID = 'ch1-s2'

export function introSlideIndex(id: string): number {
  const lesson = getLesson('ch1-zh-z-tones')
  if (!lesson) return 0
  const idx = lesson.slides.findIndex((s) => s.id === id)
  return idx < 0 ? 0 : idx
}

export function hsk1IntroFoundationMet(settings: Pick<GameSettings, 'introFoundationSkipped' | 'lessonSlideProgress' | 'lessonsSeen'>): boolean {
  if (settings.introFoundationSkipped) return true
  const prog = settings.lessonSlideProgress['ch1-zh-z-tones'] ?? -1
  const gate = introSlideIndex(HSK_GATE_SLIDE_ID)
  if (prog >= gate) return true
  return !!settings.lessonsSeen['ch1-zh-z-tones'] && prog >= gate
}