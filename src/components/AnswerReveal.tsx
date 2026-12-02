import type { PuzzleNode } from '../types/game'
import { correctAnswerLabel } from '../lib/nodeResolution'
import { PronunciationRow } from './ui/PronunciationRow'

export function AnswerReveal({ node }: { node: PuzzleNode }) {
  const label = correctAnswerLabel(node)
  return (
    <div
      className="mx-6 mb-4 pixel-plaque border-[var(--jade)] p-3 font-body"
      role="status"
      aria-live="polite"
    >
      <span className="font-ui text-sm text-[var(--mist)]">Đáp án · </span>
      {node.prompt.hanzi ? (
        <PronunciationRow
          hanzi={node.prompt.hanzi}
          pinyin={node.prompt.pinyin ?? label}
          rawPinyin={node.prompt.rawPinyin}
          audioUrl={node.prompt.audioUrl}
          meaningVi={node.prompt.meaningVi}
          compact
        />
      ) : (
        <span className="font-pinyin text-lg">{label}</span>
      )}
    </div>
  )
}