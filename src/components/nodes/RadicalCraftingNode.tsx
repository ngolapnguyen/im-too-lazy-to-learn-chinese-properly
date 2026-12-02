import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess, sfxKeyClick } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { useSettingsStore } from '../../store/settingsStore'
import { AnswerGrid } from '../../ds/AnswerGrid'
import { AnswerRow } from '../../ds/AnswerRow'
import { SpeakerButton } from '../../ds/SpeakerButton'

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
  const [usedKeys, setUsedKeys] = useState<string[]>([])
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const keyStyle = useSettingsStore((s) => s.keyStyle)

  const seq = node.radicalSequence ?? []
  const keyMap = node.radicalKeyMap ?? {}

  useEffect(() => {
    setShortcutMode('radical')
    setPicked([])
    setUsedKeys([])
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const onKey = (key: string) => {
    if (nodeResolved) return
    const radical = Object.entries(keyMap).find(([, k]) => k === key)?.[0]
    if (!radical) return
    if (usedKeys.includes(key)) return

    const idx = picked.length
    const expected = seq[idx]
    if (radical !== expected) {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, 'radical_wrong')
      setPicked([])
      setUsedKeys([])
      return
    }

    sfxKeyClick()
    const next = [...picked, radical]
    setUsedKeys((u) => [...u, key])
    setPicked(next)
    if (next.length === seq.length) {
      sfxSuccess()
      onSuccess()
    }
  }

  useKeyboardController(
    'radical',
    { onQuickPick: onKey },
    { answerLocked: nodeResolved || paused },
  )

  const bindings = Object.entries(keyMap)

  return (
    <div className="stack">
      <div className="panel">
        <p className="t-h3">{node.prompt.meaningVi}</p>
        <p className="t-pinyin">{node.prompt.pinyin}</p>
        <div className="row" style={{ marginTop: '0.75rem' }}>
          <span className="t-hanzi-xl hanzi">{picked.join('') || '？'}</span>
          <SpeakerButton hanzi={node.prompt.hanzi} pinyin={node.prompt.pinyin} rawPinyin={node.prompt.rawPinyin} />
        </div>
      </div>
      <AnswerGrid variant="grid" data-testid="answer-area">
        {bindings.map(([rad, key]) => (
          <AnswerRow
            key={rad}
            binding={key}
            keyStyle={keyStyle}
            state={usedKeys.includes(key) ? 'locked' : 'default'}
            mainText={rad}
            hanzi
            disabled={nodeResolved || paused || usedKeys.includes(key)}
            onSelect={() => onKey(key)}
          />
        ))}
      </AnswerGrid>
    </div>
  )
}