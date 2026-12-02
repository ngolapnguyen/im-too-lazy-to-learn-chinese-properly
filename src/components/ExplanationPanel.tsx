import type { PuzzleNode } from '../types/game'
import { PronunciationRow } from './ui/PronunciationRow'

export function ExplanationPanel({ node, open }: { node: PuzzleNode; open: boolean }) {
  if (!open) return null
  return (
    <aside
      className="border-t-4 border-[var(--indigo-light)] bg-[var(--indigo-mid)] p-4 max-h-52 overflow-auto"
      aria-labelledby="explanation-heading"
      role="complementary"
    >
      <h3 id="explanation-heading" className="font-ui text-[var(--jade)] mb-2 text-sm">
        [Tab] Giải thích
      </h3>
      <p className="font-body text-base leading-relaxed mb-3">{node.explanation.breakdown}</p>
      <ul className="space-y-2">
        {node.explanation.examples.map((ex) => (
          <li key={ex.hanzi}>
            <PronunciationRow hanzi={ex.hanzi} pinyin={ex.pinyin} meaningVi={ex.vi} compact />
          </li>
        ))}
      </ul>
    </aside>
  )
}