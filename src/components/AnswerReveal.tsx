import type { PuzzleNode } from '../types/game'
import { correctAnswerLabel } from '../lib/nodeResolution'

export function AnswerReveal({ node }: { node: PuzzleNode }) {
  return (
    <div className="mx-6 mb-4 pixel-panel border-[var(--pixel-success)] p-3 text-sm">
      <span className="text-[var(--pixel-muted)]">Đáp án: </span>
      <span className="text-lg font-hanzi">{correctAnswerLabel(node)}</span>
    </div>
  )
}