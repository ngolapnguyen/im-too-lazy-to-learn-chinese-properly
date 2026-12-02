import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess, sfxKeyClick } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'

export function RadicalCraftingNode({
  node,
  timeLimitSec: _timeLimitSec,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  void _timeLimitSec
  const [picked, setPicked] = useState<string[]>([])
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)

  const seq = node.radicalSequence ?? []
  const keyMap = node.radicalKeyMap ?? {}

  useEffect(() => {
    setShortcutMode('radical')
    setPicked([])
    setMessage(null)
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode, setMessage])

  const onKey = (key: string) => {
    if (nodeResolved) return
    const radical = Object.entries(keyMap).find(([, k]) => k === key)?.[0]
    if (!radical) return

    const idx = picked.length
    const expected = seq[idx]
    if (radical !== expected) {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, 'radical_wrong', `Sai bộ thủ. Cần: ${expected} · [Enter] tiếp`)
      setPicked([])
      return
    }

    sfxKeyClick()
    const next = [...picked, radical]
    setPicked(next)
    if (next.length === seq.length) {
      sfxSuccess()
      onSuccess()
      setMessage(`Ghép xong: ${node.prompt.hanzi} · [Enter] tiếp`)
    }
  }

  useKeyboardController(
    'radical',
    {
      onQuickPick: onKey,
    },
    { answerLocked: nodeResolved || paused },
  )

  const bindings = Object.entries(keyMap)

  return (
    <div className="p-6 m-4 pixel-panel">
      <p className="text-[var(--muted)] mb-2">BỘ THỦ · Ghép theo thứ tự cấu trúc</p>
      <p className="text-xl mb-1">{node.prompt.meaningVi}</p>
      <p className="text-sm mb-4">Pinyin: {node.prompt.pinyin}</p>
      <p className="text-4xl mb-4 opacity-30">{node.prompt.hanzi ? '▢' : '?'}</p>
      <div className="flex gap-2 text-3xl mb-4 min-h-12">
        {picked.map((r, i) => (
          <span key={`${r}-${i}`}>{r}</span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 max-w-lg">
        {bindings.map(([rad, key]) => (
          <div key={rad} className="border border-[var(--border)] p-2 flex justify-between">
            <span className="text-2xl">{rad}</span>
            <span className="text-[var(--accent)]">[{key.toUpperCase()}]</span>
          </div>
        ))}
      </div>
    </div>
  )
}