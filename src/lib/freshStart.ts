import type { ProgressSnapshot } from '../types/game'
import type { GameSettings } from '../types/settings'
import { getLesson } from '../data/lessons'
import { loadProgress } from './storage'

const DEFAULT_CHAPTER = 'ch1-zh-z-tones'

export function defaultFirstChapterId(): string {
  return DEFAULT_CHAPTER
}

/** No saved chapter progress and ch1 lesson not finished yet */
export function isFreshLearner(settings: GameSettings, progress?: ProgressSnapshot | null): boolean {
  const p = progress ?? loadProgress()
  if (settings.lessonsSeen[DEFAULT_CHAPTER]) return false
  if ((settings.lessonSlideProgress[DEFAULT_CHAPTER] ?? -1) > 0) return false
  if (settings.tutorialComplete && Object.keys(settings.lessonSlideProgress).length > 0) return false
  if (p?.completedChapters?.length) return false
  if (p?.chapterId && p.nodeIndex > 0) return false
  if (p?.chapterId && p.chapterId !== DEFAULT_CHAPTER) return false
  return true
}

export function chapterLessonComplete(settings: GameSettings, chapterId: string): boolean {
  if (settings.lessonsSeen[chapterId]) return true
  const lesson = getLesson(chapterId)
  if (!lesson?.slides.length) return false
  const slideIdx = settings.lessonSlideProgress[chapterId] ?? -1
  return slideIdx >= lesson.slides.length - 1
}