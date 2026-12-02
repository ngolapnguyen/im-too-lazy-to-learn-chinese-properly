import type { Chapter } from '../types/game'
import { applyAudioUrls } from '../lib/applyAudioUrls'
import { CHAPTER_NODE_ORDER } from './nodeConcepts'
import { reorderChapterNodes } from '../lib/curriculum'
import { hskPlaceholderChapters } from './curriculum/hsk-placeholders'
import { hsk1Chapters, hsk1NodeOrder } from './curriculum/generated/hsk1-bundle'
import { introChaptersRaw } from './introChapters'

function orderChapter(ch: Chapter, orderMap: Record<string, string[]>): Chapter {
  const order = orderMap[ch.id]
  return order ? reorderChapterNodes(ch, order) : ch
}

const intro = introChaptersRaw.map((ch) => ({
  ...orderChapter(ch, CHAPTER_NODE_ORDER),
  track: 'intro' as const,
}))

const hsk1 = hsk1Chapters.map((ch) => orderChapter(ch, hsk1NodeOrder))

/** Full catalog (intro + HSK1 + placeholders) — for tests, audio collect, curriculum checks. */
export const chapters = applyAudioUrls([...intro, ...hsk1, ...hskPlaceholderChapters])

export const introChaptersPlayable = applyAudioUrls(intro)