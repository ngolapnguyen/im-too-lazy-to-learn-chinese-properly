import type { Chapter } from '../types/game'
import { applyAudioUrls } from '../lib/applyAudioUrls'
import { CHAPTER_NODE_ORDER } from './nodeConcepts'
import { reorderChapterNodes } from '../lib/curriculum'
import { hskPlaceholderChapters } from './curriculum/hsk-placeholders'
import {
  hsk1Chapters,
  hsk1NodeOrder,
} from './curriculum/generated/hsk1-bundle'

// intro content: see same file body below (chaptersRaw)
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

/** Intro + HSK 1 (generated) + locked placeholders. Lazy alternative: see `loadHskLevel1Chapters`. */
export const chapters = applyAudioUrls([...intro, ...hsk1, ...hskPlaceholderChapters])
