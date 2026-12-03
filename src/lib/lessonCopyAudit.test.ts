import { describe, expect, it } from 'vitest'
import { chapterLessons, introLessons } from '../data/lessons'
import {
  auditFoundationJargon,
  auditLessonCopyEnumViolations,
  LEARNER_FACING_ENUM_PATTERN,
} from './lessonCopyAudit'

describe('lesson copy audit', () => {
  it('no learner-facing lesson string contains SCREAMING_SNAKE enums', () => {
    const issues = auditLessonCopyEnumViolations(chapterLessons())
    expect(issues).toEqual([])
  })

  it('enum pattern is stable', () => {
    expect('RADICAL_CRAFT'.match(LEARNER_FACING_ENUM_PATTERN)).toBeTruthy()
    expect('Ghép bộ thủ'.match(LEARNER_FACING_ENUM_PATTERN)).toBeFalsy()
  })

  it('foundation slides avoid untranslated jargon in titles/bodies', () => {
    const slides = introLessons.flatMap((l) => l.slides)
    const issues = auditFoundationJargon(slides)
    expect(issues).toEqual([])
  })
})