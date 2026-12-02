import type { Chapter } from '../types/game'
import { applyAudioUrls } from '../lib/applyAudioUrls'
import { CHAPTER_NODE_ORDER } from './nodeConcepts'
import { reorderChapterNodes } from '../lib/curriculum'
import { hskPlaceholderChapters } from './curriculum/hsk-placeholders'
import { introChaptersRaw } from './introChapters'

function orderChapter(ch: Chapter, orderMap: Record<string, string[]>): Chapter {
  const order = orderMap[ch.id]
  return order ? reorderChapterNodes(ch, order) : ch
}

const intro = introChaptersRaw.map((ch) => ({
  ...orderChapter(ch, CHAPTER_NODE_ORDER),
  track: 'intro' as const,
}))

/** Small boot catalog; HSK units inserted after lazy load. */
export const chaptersBoot: Chapter[] = applyAudioUrls([...intro, ...hskPlaceholderChapters])

export async function loadHsk1Curriculum(): Promise<{
  chapters: Chapter[]
  lessons: import('./lessons').ChapterLesson[]
}> {
  const { hsk1Chapters, hsk1NodeOrder, hsk1Lessons } = await import('./curriculum/generated/hsk1-bundle')
  return {
    chapters: hsk1Chapters.map((ch) => orderChapter(ch, hsk1NodeOrder)),
    lessons: hsk1Lessons,
  }
}

/** @deprecated use loadHsk1Curriculum */
export async function loadHsk1Chapters(): Promise<Chapter[]> {
  const { chapters } = await loadHsk1Curriculum()
  return chapters
}

export function assembleFullCatalog(hsk1: Chapter[]): Chapter[] {
  return applyAudioUrls([...intro, ...hsk1, ...hskPlaceholderChapters])
}