import Dexie, { type Table } from 'dexie'
import { createEmptyCard, fsrs, type Card, type CardInput, Rating, State } from 'ts-fsrs'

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

export async function seedFromHanzi(hanzi: string, chapterId: string): Promise<void> {
  if (!idbOk) return
  const row = await reviewDb.words.get(hanzi)
  if (row) return
  const card = createEmptyCard(new Date())
  card.state = State.Learning
  await reviewDb.words.put({ hanzi, chapterId, card, due: card.due.getTime() })
}