import Dexie, { type Table } from 'dexie'
import { createEmptyCard, fsrs, type Card, type CardInput, type Grade, Rating, State } from 'ts-fsrs'

export interface WordReviewCard {
  hanzi: string
  chapterId: string
  nodeId?: string
  card: Card
  due: number
}

const f = fsrs()

class ReviewDexie extends Dexie {
  words!: Table<WordReviewCard, string>

  constructor() {
    super('hvn-hsk-review-v1')
    this.version(1).stores({ words: 'hanzi, due, chapterId' })
  }
}

export const reviewDb = new ReviewDexie()

const idbOk = typeof indexedDB !== 'undefined'

export function scheduleWordReview(hanzi: string, chapterId: string, nodeId?: string, good = false): void {
  if (!idbOk) return
  void (async () => {
    const existing = await reviewDb.words.get(hanzi)
    const now = new Date()
    const base: CardInput = existing?.card ?? createEmptyCard(now)
    const rating = good ? Rating.Good : Rating.Again
    const scheduled = f.next(base, now, rating)
    const card = 'card' in scheduled ? scheduled.card : scheduled
    if (!card) return
    await reviewDb.words.put({
      hanzi,
      chapterId,
      nodeId,
      card,
      due: card.due.getTime(),
    })
  })()
}

export async function dueWordReviews(limit = 20): Promise<WordReviewCard[]> {
  if (!idbOk) return []
  const now = Date.now()
  return reviewDb.words.where('due').belowOrEqual(now).limit(limit).toArray()
}

export async function dueReviewCount(): Promise<number> {
  if (!idbOk) return 0
  const now = Date.now()
  return reviewDb.words.where('due').belowOrEqual(now).count()
}

export function gradeReviewCard(
  card: WordReviewCard,
  good: boolean,
  elapsedSec?: number,
  explicitRating?: Grade,
): WordReviewCard | null {
  const now = new Date()
  const rating: Grade =
    explicitRating ??
    (good && elapsedSec !== undefined && elapsedSec < 4
      ? Rating.Easy
      : good
        ? Rating.Good
        : Rating.Again)
  const scheduled = f.next(card.card, now, rating)
  const nextCard = 'card' in scheduled ? scheduled.card : scheduled
  if (!nextCard) return null
  return { ...card, card: nextCard, due: nextCard.due.getTime() }
}

export async function persistGradedCard(row: WordReviewCard): Promise<void> {
  if (!idbOk) return
  await reviewDb.words.put(row)
}

export async function dumpReviewCards(): Promise<WordReviewCard[]> {
  if (!idbOk) return []
  return reviewDb.words.toArray()
}

export async function importReviewCards(rows: WordReviewCard[]): Promise<void> {
  if (!idbOk) return
  await reviewDb.words.bulkPut(rows)
}

export async function clearReviewCards(): Promise<void> {
  if (!idbOk) return
  await reviewDb.words.clear()
}

export async function seedFromHanzi(hanzi: string, chapterId: string): Promise<void> {
  if (!idbOk) return
  const row = await reviewDb.words.get(hanzi)
  if (row) return
  const card = createEmptyCard(new Date())
  card.state = State.Learning
  await reviewDb.words.put({ hanzi, chapterId, card, due: card.due.getTime() })
}