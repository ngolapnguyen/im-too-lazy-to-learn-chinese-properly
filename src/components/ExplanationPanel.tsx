import type { PuzzleNode } from '../types/game'
import { PronunciationRow } from './ui/PronunciationRow'

export function ExplanationPanel({ node, open }: { node: PuzzleNode; open: boolean }) {
  if (!open) return null
  return (
    <aside
      className="panel flat max-h-52 overflow-auto"
      style={{ borderTop: '4px solid var(--sky)', background: 'var(--bg-2)' }}
      aria-labelledby="explanation-heading"
      role="complementary"
    >
      <h3 id="explanation-heading" className="font-ui text-[var(--jade)] mb-2 text-sm">
        [Tab] Giải thích
      </h3>
      {(node.prompt.hanViet || node.prompt.meaningVi || node.prompt.mnemonic) && (
        <div className="mb-3 t-small stack" style={{ gap: '0.35rem' }}>
          {node.prompt.hanViet ? (
            <p>
              <span className="muted">Hán-Việt:</span> <b>{node.prompt.hanViet}</b>
            </p>
          ) : null}
          {node.prompt.meaningVi ? <p>{node.prompt.meaningVi}</p> : null}
          {node.prompt.mnemonic ? <p className="faint">💡 {node.prompt.mnemonic}</p> : null}
        </div>
      )}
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