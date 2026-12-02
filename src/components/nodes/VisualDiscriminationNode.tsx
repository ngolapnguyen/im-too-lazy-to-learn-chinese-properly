import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'

const GRID_ORDER = ['q', 'w', 'e', 'a', 's', 'd', 'z', 'x', 'c'] as const

export function VisualDiscriminationNode({
  node,
  timeLimitSec,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  void timeLimitSec
  const [flash, setFlash] = useState(false)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)

  useEffect(() => {
    setShortcutMode('grid')
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const pick = (key: string) => {
    if (nodeResolved) return
    const opt = node.options?.find((o) => o.keyBinding === key)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      onSuccess()
      setMessage('Đúng ô! [Enter] tiếp')
    } else {
      sfxError()
      setFlash(true)
      setTimeout(() => setFlash(false), 200)
      void playCorrectAnswerForNode(node)
      onFail(node, 'visual')
    }
  }

  useKeyboardController(
    'grid',
    {
      onQuickPick: pick,
    },
    { answerLocked: nodeResolved || paused },
  )

  const byKey = Object.fromEntries((node.options ?? []).map((o) => [o.keyBinding, o]))

  return (
    <div className={`p-6 m-4 pixel-panel ${flash ? 'bg-[#3a1520]' : ''}`}>
      <p className="text-[var(--muted)] mb-2">NHẬN DIỆN · Lưới 3×3</p>
      <p className="text-xl mb-6">{node.prompt.meaningVi}</p>
      <div className="inline-grid grid-cols-3 gap-2">
        {GRID_ORDER.map((k) => {
          const o = byKey[k]
          return (
            <div
              key={k}
              className="w-24 h-24 border border-[var(--border)] flex flex-col items-center justify-center text-4xl"
            >
              <span>{o?.label ?? '·'}</span>
              <span className="text-xs text-[var(--accent)] mt-1">[{k.toUpperCase()}]</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}