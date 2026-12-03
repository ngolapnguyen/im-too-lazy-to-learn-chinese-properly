import { describe, expect, it } from 'vitest'
import { introLessons } from '../data/lessons'
import { hanziOccurrencesOnSlide } from './lessonSlideLayout'
import { auditChapterLessons } from './lessonSlideIntegrity'

function countHanzi(hanzi: string, list: string[]) {
  return list.filter((h) => h === hanzi).length
}

describe('lesson slide layout', () => {
  it('intro slides do not repeat the same hanzi example twice on one slide', () => {
    const offenders: string[] = []
    for (const lesson of introLessons) {
      for (const slide of lesson.slides) {
        const occ = hanziOccurrencesOnSlide(slide)
        const seen = new Set<string>()
        for (const h of occ) {
          const n = countHanzi(h, occ)
          if (n > 1) offenders.push(`${lesson.chapterId}/${slide.id}: ${h} ×${n}`)
          seen.add(h)
        }
      }
    }
    expect(offenders, offenders.join('\n')).toEqual([])
  })

  it('no slide stacks concept deck with radical deck or minimal-pair drills', () => {
    const issues = auditChapterLessons(introLessons)
    expect(issues, issues.map((i) => `${i.slideId}: ${i.reason}`).join('\n')).toEqual([])
  })
})