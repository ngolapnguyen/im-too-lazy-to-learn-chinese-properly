import { describe, expect, it } from 'vitest'
import { mergeGrades, ratingFromGrade } from './fsrsWriteBack'
import { Rating } from 'ts-fsrs'

describe('fsrsWriteBack', () => {
  it('mergeGrades keeps worst', () => {
    expect(mergeGrades('Good', 'Again')).toBe('Again')
    expect(mergeGrades('Easy', 'Hard')).toBe('Hard')
  })

  it('ratingFromGrade maps', () => {
    expect(ratingFromGrade('Again')).toBe(Rating.Again)
    expect(ratingFromGrade('Easy')).toBe(Rating.Easy)
  })
})