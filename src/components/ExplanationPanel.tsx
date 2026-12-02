import type { PuzzleNode } from '../types/game'

export function ExplanationPanel({ node, open }: { node: PuzzleNode; open: boolean }) {
  if (!open) return null
  return (
    <aside className="border-t border-[var(--border)] bg-[#0f141c] p-4 max-h-48 overflow-auto text-sm">
      <div className="text-[var(--accent)] mb-2">[Tab] Giải thích</div>
      <p className="leading-relaxed mb-3">{node.explanation.breakdown}</p>
      <ul className="space-y-1">
        {node.explanation.examples.map((ex) => (
          <li key={ex.hanzi}>
            <span className="text-lg">{ex.hanzi}</span> · {ex.pinyin} · <span className="text-[var(--muted)]">{ex.vi}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}