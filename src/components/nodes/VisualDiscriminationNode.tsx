import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { useSettingsStore } from '../../store/settingsStore'
import { AnswerGrid } from '../../ds/AnswerGrid'
import { AnswerRow } from '../../ds/AnswerRow'
import { useShuffledMcOptions } from '../../hooks/useShuffledMcOptions'

export function VisualDiscriminationNode({
  node,
  timeLimitSec: _timeLimitSec,
  paused = false,
  compact = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
  compact?: boolean
}) {
  void _timeLimitSec
  const [lastPick, setLastPick] = useState<string | null>(null)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const keyStyle = useSettingsStore((s) => s.keyStyle)
  const options = useShuffledMcOptions(node)

  useEffect(() => {
    setShortcutMode('quick_pick')
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const pick = (key: string) => {
    if (nodeResolved) return
    setLastPick(key)
    const opt = options?.find((o) => o.keyBinding === key)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      onSuccess()
    } else {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, 'visual')
    }
  }

  useKeyboardController(
    'quick_pick',
    { onQuickPick: pick },
    { answerLocked: nodeResolved || paused },
  )

  const rowState = (binding: string, isCorrect?: boolean) => {
    if (!nodeResolved) return 'default' as const
    if (isCorrect) return 'correct' as const
    if (lastPick === binding) return 'wrong' as const
    return 'dim' as const
  }

  return (
    <div className="stack">
      <p className="t-h3">{node.prompt.meaningVi}</p>
      <AnswerGrid variant="grid" data-testid="answer-area">
        {options?.map((o) => (
          <AnswerRow
            key={o.keyBinding}
            binding={o.keyBinding}
            keyStyle={keyStyle}
            state={rowState(o.keyBinding, o.isCorrect)}
            mainText={o.label}
            hanzi
            disabled={nodeResolved || paused}
            onSelect={() => pick(o.keyBinding)}
            compact={compact}
          />
        ))}
      </AnswerGrid>
    </div>
  )
}