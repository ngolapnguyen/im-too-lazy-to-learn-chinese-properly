import type { PuzzleNode } from '../types/game'
import type { WordReviewCard } from '../db/reviewDb'
import { lookupHskWord } from './hskWordLexicon'

export const REVIEW_BOSS_CHAPTER = 'review-boss-daily'

export function puzzleNodeFromReviewCard(card: WordReviewCard, index: number): PuzzleNode | null {
  const lex = lookupHskWord(card.hanzi)
  if (!lex) return null
  const raw = lex.rawPinyin.replace(/\s+/g, '')
  return {
    id: `review-${card.hanzi}-${index}`,
    chapterId: REVIEW_BOSS_CHAPTER,
    type: 'STRICT_PINYIN_TYPING',
    timeLimitMs: 14000,
    prompt: {
      hanzi: lex.hanzi,
      pinyin: lex.pinyin,
      rawPinyin: raw,
      meaningVi: lex.meaningVi,
    },
    explanation: {
      breakdown: `Ôn tập FSRS · ${lex.meaningVi}`,
      examples: [{ hanzi: lex.hanzi, pinyin: lex.pinyin, vi: lex.meaningVi }],
    },
  }
}

export function buildReviewNodeList(cards: WordReviewCard[]): PuzzleNode[] {
  return cards
    .map((c, i) => puzzleNodeFromReviewCard(c, i))
    .filter((n): n is PuzzleNode => n !== null)
}