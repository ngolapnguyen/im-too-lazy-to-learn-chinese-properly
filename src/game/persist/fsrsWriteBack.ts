import { Rating, type Grade as FsrsGrade } from 'ts-fsrs'
import type { Grade } from '../fsrsMapping'
import { gradesFromResult } from '../fsrsMapping'
import type { GameResult } from '../contract'
import { persistGradedCard, reviewDb, seedFromHanzi, type WordReviewCard } from '../../db/reviewDb'
import { fsrs } from 'ts-fsrs'

const f = fsrs()

export function ratingFromGrade(g: Grade): FsrsGrade {
  switch (g) {
    case 'Again':
      return Rating.Again
    case 'Hard':
      return Rating.Hard
    case 'Good':
      return Rating.Good
    case 'Easy':
      return Rating.Easy
    default:
      return Rating.Good
  }
}

export function gradeCardWithRating(card: WordReviewCard, rating: FsrsGrade): WordReviewCard | null {
  const now = new Date()
  const scheduled = f.next(card.card, now, rating)
  const nextCard = 'card' in scheduled ? scheduled.card : scheduled
  if (!nextCard) return null
  return { ...card, card: nextCard, due: nextCard.due.getTime() }
}

/** Merge grades: worst wins (Again > Hard > Good > Easy). */
const RANK: Record<Grade, number> = { Again: 0, Hard: 1, Good: 2, Easy: 3 }
export function mergeGrades(a: Grade, b: Grade): Grade {
  return RANK[a] <= RANK[b] ? a : b
}

export async function persistGameResults(results: GameResult[], chapterId: string): Promise<void> {
  const merged: Record<string, Grade> = {}
  for (const r of results) {
  const g = gradesFromResult(r)
    for (const [id, grade] of Object.entries(g)) {
      const hanzi = id.includes(':') ? id.split(':').pop()! : id
      merged[hanzi] = merged[hanzi] ? mergeGrades(merged[hanzi], grade) : grade
    }
  }
  for (const [hanzi, grade] of Object.entries(merged)) {
    await seedFromHanzi(hanzi, chapterId)
    const row = await reviewDb.words.get(hanzi)
    if (!row) continue
    const graded = gradeCardWithRating(row, ratingFromGrade(grade))
    if (graded) await persistGradedCard(graded)
  }
}