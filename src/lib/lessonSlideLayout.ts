import type { LessonSlide } from '../data/lessons'

/** Slide-level lexicon panel (HskLexiconRow) — skip when concept deck already shows the same example. */
export function shouldShowSlideLexiconPanel(slide: LessonSlide): boolean {
  if (!slide.hanzi || !(slide.meaningVi || slide.hanViet)) return false
  if (slide.conceptDeck?.cards.some((c) => c.hanzi === slide.hanzi && (c.meaningVi || c.pinyin))) return false
  return true
}

/** Legacy compact vocab-row under stroke/radical sections — avoid doubling concept or lexicon cards. */
export function shouldShowLegacyVocabRow(slide: LessonSlide): boolean {
  if (!slide.hanzi || slide.showToneChart) return false
  if (slide.conceptDeck) return false
  if (slide.meaningVi || slide.hanViet) return false
  if (slide.strokeGallery || slide.radicalCompose) return false
  return true
}

/** Hanzi strings that would render as a `vocab-row` / lexicon panel on the slide (for duplicate audits). */
export function hanziOccurrencesOnSlide(slide: LessonSlide): string[] {
  const found: string[] = []
  const push = (h?: string) => {
    if (!h?.trim()) return
    found.push(h.trim())
  }
  if (shouldShowSlideLexiconPanel(slide)) push(slide.hanzi)
  if (shouldShowLegacyVocabRow(slide)) push(slide.hanzi)
  slide.conceptDeck?.cards.forEach((c) => {
    if (c.hanzi && c.pinyin) push(c.hanzi)
  })
  return found
}