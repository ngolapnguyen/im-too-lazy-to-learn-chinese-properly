import { useCallback, useEffect, useState } from 'react'
import type { PuzzleNode } from '../types/game'
import { useSettingsStore } from '../store/settingsStore'
import { useKeyboardController } from './useKeyboardController'
import type { AnswerRowState } from '../ds/types'

export function useQuickPickAnswers({
  node,
  nodeResolved,
  paused,
  onSubmit,
  onReplay,
  lastPickBinding,
  correctBinding,
}: {
  node: PuzzleNode
  nodeResolved: boolean
  paused: boolean
  onSubmit: (binding: string) => void
  onReplay?: (slow?: boolean) => void
  lastPickBinding?: string | null
  correctBinding?: string | null
}) {
  const selectSubmits = useSettingsStore((s) => s.selectSubmits)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    setSelected(null)
  }, [node.id])

  const pick = useCallback(
    (binding: string) => {
      if (nodeResolved || paused) return
      if (selectSubmits) onSubmit(binding)
      else setSelected(binding)
    },
    [nodeResolved, onSubmit, paused, selectSubmits],
  )

  const confirm = useCallback(() => {
    if (nodeResolved || paused) return
    if (selected) onSubmit(selected)
  }, [nodeResolved, onSubmit, paused, selected])

  useKeyboardController(
    'quick_pick',
    {
      onQuickPick: pick,
      onConfirm: confirm,
      onReplay: onReplay,
    },
    { answerLocked: nodeResolved || paused },
  )

  const rowState = useCallback(
    (binding: string, isCorrect?: boolean): AnswerRowState => {
      if (nodeResolved) {
        if (isCorrect) return 'correct'
        if (lastPickBinding === binding && !isCorrect) return 'wrong'
        return 'dim'
      }
      if (selected === binding) return 'selected'
      return 'default'
    },
    [lastPickBinding, nodeResolved, selected],
  )

  return { selected, pick, confirm, rowState, correctBinding }
}