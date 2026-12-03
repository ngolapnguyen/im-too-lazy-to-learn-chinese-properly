import type { ChapterLesson, LessonSlide } from '../data/lessons'

/** Slides must not stack two primary interactive decks (each with ← → counters). */
export function slideHasConflictingDecks(slide: LessonSlide): boolean {
  if (slide.radicalDeck && slide.conceptDeck) return true
  if (slide.radicalDeck && slide.minimalPairDrills?.length) return false
  if (slide.minimalPairDrills?.length && slide.conceptDeck) return true
  return false
}

export function auditChapterLessons(lessons: ChapterLesson[]): { slideId: string; reason: string }[] {
  const issues: { slideId: string; reason: string }[] = []
  for (const lesson of lessons) {
    for (const slide of lesson.slides) {
      if (slideHasConflictingDecks(slide)) {
        issues.push({ slideId: slide.id, reason: 'conceptDeck with radicalDeck or minimalPairDrills' })
      }
    }
  }
  return issues
}