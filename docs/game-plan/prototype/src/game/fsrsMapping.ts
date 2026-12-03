import type { GameResult } from './contract'

/** Same 4 ratings as ts-fsrs Rating (Again=1, Hard=2, Good=3, Easy=4). */
export type Grade = 'Again' | 'Hard' | 'Good' | 'Easy'

/**
 * One grade per item per session (FSRS wants one review per card per sitting, not per enemy).
 * - any escape or tone/syllable mistake → Again
 * - correct but slow (> slowMs) → Hard
 * - correct, fast (< fastMs) every time → Easy
 * - else Good
 */
export function gradesFromResult(r: GameResult, fastMs = 2500, slowMs = 7000): Record<string, Grade> {
  const out: Record<string, Grade> = {}
  for (const o of r.itemsSeen) {
    if (o.wrong > 0 || o.correct === 0) out[o.itemId] = 'Again'
    else if ((o.firstCorrectLatencyMs ?? Infinity) > slowMs) out[o.itemId] = 'Hard'
    else if ((o.firstCorrectLatencyMs ?? Infinity) < fastMs) out[o.itemId] = 'Easy'
    else out[o.itemId] = 'Good'
  }
  return out
}
