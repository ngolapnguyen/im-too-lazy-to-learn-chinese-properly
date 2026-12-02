import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { useSettingsStore } from '../../store/settingsStore'
import { AnswerGrid } from '../../ds/AnswerGrid'
import { AnswerRow } from '../../ds/AnswerRow'

export function SyntaxBugHuntNode({
  node,
  paused = false,
  compact = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
  compact?: boolean
}) {
  const syntax = node.syntax
  const [lastPick, setLastPick] = useState<string | null>(null)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const keyStyle = useSettingsStore((s) => s.keyStyle)

  useEffect(() => {
    setShortcutMode('quick_pick')
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const pick = (key: string) => {
    if (nodeResolved || !syntax) return
    setLastPick(key)
    const tile = syntax.tiles.find((t) => t.key === key)
    if (!tile) return
    if (tile.isBug) {
      sfxSuccess()
      onSuccess()
    } else {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, 'syntax_bug')
    }
  }

  useKeyboardController(
    'quick_pick',
    { onQuickPick: pick },
    { answerLocked: nodeResolved || paused },
  )

  const rowState = (binding: string, isBug?: boolean) => {
    if (!nodeResolved) return 'default' as const
    if (isBug) return 'correct' as const
    if (lastPick === binding) return 'wrong' as const
    return 'dim' as const
  }

  if (!syntax) {
    return (
      <section className="panel">
        <p className="t-body">Thiếu dữ liệu syntax.</p>
      </section>
    )
  }

  return (
    <div className="stack" data-testid="quiz-body">
      <section className="panel prompt">
        <div className="t-h3">
          Câu này có <span style={{ color: 'var(--rose)' }}>1 lỗi</span>. Tìm từ sai.
        </div>
        <div className="t-lead muted">{syntax.translationVi}</div>
      </section>

      <AnswerGrid variant="grid" data-testid="answer-area">
        {syntax.tiles.map((t) => (
          <AnswerRow
            key={t.key}
            binding={t.key}
            keyStyle={keyStyle}
            state={rowState(t.key, t.isBug)}
            mainText={t.hanzi}
            subText={t.pinyin}
            hanzi
            disabled={nodeResolved || paused}
            onSelect={() => pick(t.key)}
            compact={compact}
          />
        ))}
      </AnswerGrid>

      {nodeResolved ? (
        <div className="callout jade">
          <b>Quy tắc:</b> {syntax.ruleVi}
          <br />
          <b>Sửa:</b> {syntax.fixVi}
        </div>
      ) : null}

      <p className="t-small faint">Chọn ô 1–4 (H J K L)</p>
    </div>
  )
}