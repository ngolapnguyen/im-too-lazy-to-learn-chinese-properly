import type { ChapterLesson, LessonConceptCard, LessonSlide } from '../data/lessons'

/** Internal enum / node-type tokens must not appear in learner-facing lesson copy. */
export const LEARNER_FACING_ENUM_PATTERN = /[A-Z]{2,}_[A-Z_]+/

const SKIP_PATTERN = /^[a-z0-9'-]+$/i

export function collectLessonSlideCopyTexts(slide: LessonSlide): { field: string; text: string }[] {
  const out: { field: string; text: string }[] = []
  const push = (field: string, text: string | undefined) => {
    if (text?.trim()) out.push({ field, text })
  }
  push('title', slide.title)
  push('body', slide.body)
  if (slide.warmup) {
    push('warmup.prompt', slide.warmup.prompt)
    push('warmup.success', slide.warmup.success)
  }
  if (slide.radicalDeck) {
    push('radicalDeck.title', slide.radicalDeck.title)
    push('radicalDeck.introHintVi', slide.radicalDeck.introHintVi)
  }
  if (slide.radicalCompose?.caption) push('radicalCompose.caption', slide.radicalCompose.caption)
  const cardFields = (c: LessonConceptCard, prefix: string) => {
    push(`${prefix}.titleVi`, c.titleVi)
    push(`${prefix}.bodyVi`, c.bodyVi)
    push(`${prefix}.meaningVi`, c.meaningVi)
    if (c.quickCheck) {
      push(`${prefix}.quickCheck.promptVi`, c.quickCheck.promptVi)
      push(`${prefix}.quickCheck.successVi`, c.quickCheck.successVi)
    }
  }
  slide.conceptDeck?.cards.forEach((c, i) => cardFields(c, `conceptDeck.cards[${i}]`))
  if (slide.grammarReveal) {
    push('grammarReveal.summaryVi', slide.grammarReveal.summaryVi)
    push('grammarReveal.exampleVi', slide.grammarReveal.exampleVi)
  }
  slide.vocabDeck?.words.forEach((w, i) => {
    push(`vocabDeck.words[${i}].meaningVi`, w.meaningVi)
    push(`vocabDeck.words[${i}].mnemonic`, w.mnemonic)
  })
  return out
}

export function auditLessonCopyEnumViolations(lessons: ChapterLesson[]): { slideId: string; field: string; text: string }[] {
  const issues: { slideId: string; field: string; text: string }[] = []
  for (const lesson of lessons) {
    for (const slide of lesson.slides) {
      for (const { field, text } of collectLessonSlideCopyTexts(slide)) {
        if (LEARNER_FACING_ENUM_PATTERN.test(text)) {
          issues.push({ slideId: slide.id, field, text })
        }
      }
    }
  }
  return issues
}

/** Jargon we rewrite in foundation copy — audit only warns on body/title fields. */
export const FOUNDATION_JARGON_PATTERN = /\b(cloze|token)\b/i

export function auditFoundationJargon(slides: LessonSlide[]): { slideId: string; field: string; text: string }[] {
  const issues: { slideId: string; field: string; text: string }[] = []
  for (const slide of slides) {
    for (const { field, text } of collectLessonSlideCopyTexts(slide)) {
      if (!field.includes('body') && !field.includes('title')) continue
      if (FOUNDATION_JARGON_PATTERN.test(text) && !SKIP_PATTERN.test(text)) {
        issues.push({ slideId: slide.id, field, text })
      }
    }
  }
  return issues
}