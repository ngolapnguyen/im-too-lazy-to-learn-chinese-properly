import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import {
  comparePinyinInput,
  formatCompareMessageVi,
  renderMarkedPinyin,
} from '../../lib/pinyinParser'
import { sfxError, sfxSuccess, sfxKeyClick } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { FocusInput } from '../FocusInput'
import { ScrollTalisman } from '../../art/ScrollTalisman'
import { SpeakerButton } from '../../ds/SpeakerButton'

export function StrictPinyinTypingNode({
  node,
  timeLimitSec,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  const [value, setValue] = useState('')
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)
  const lastMessage = useGameStore((s) => s.lastMessage)
  const replay = async () => {
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
    })
  }

  useEffect(() => {
    setShortcutMode('typing')
    setValue('')
    setMessage(null)
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode, setMessage])

  const submit = () => {
    if (nodeResolved) return
    const result = comparePinyinInput(value.trim(), {
      rawPinyin: node.prompt.rawPinyin,
      pinyin: node.prompt.pinyin,
    })
    if (result.ok) {
      sfxSuccess()
      onSuccess()
      setMessage('Đúng! [Enter] tiếp')
    } else {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, result.kind, formatCompareMessageVi(result))
    }
  }

  useKeyboardController(
    'typing',
    {
      onConfirm: submit,
      onReplay: () => void replay(),
    },
    { typingActive: !nodeResolved && !paused, answerLocked: nodeResolved || paused },
  )

  const live = renderMarkedPinyin(value)

  return (
    <div className="p-6 m-4 pixel-plaque">
      {node.prompt.hanzi ? (
        <ScrollTalisman hanzi={node.prompt.hanzi} pinyin={nodeResolved ? node.prompt.pinyin : '???'}>
          <div className="flex justify-center mt-2">
            <SpeakerButton
              hanzi={node.prompt.hanzi}
              pinyin={node.prompt.pinyin}
              rawPinyin={node.prompt.rawPinyin}
              audioUrl={node.prompt.audioUrl}
              label={node.prompt.pinyin}
              size="sm"
            />
          </div>
        </ScrollTalisman>
      ) : null}
      <p className="font-ui text-[var(--muted)] mb-2 text-sm">GÕ PINYIN · Không tự sửa</p>
      <p className="font-body text-base mb-2">
        Gõ pinyin + số thanh, <span className="font-pinyin">Enter</span> xác nhận
        {timeLimitSec ? ` · ${timeLimitSec}s (theo độ khó)` : ''}
      </p>
      <p className="font-body text-sm text-[var(--muted)] mb-4">Nghĩa: {node.prompt.meaningVi}</p>
      {lastMessage && (
        <div className="mb-4 border border-[var(--danger)] text-[var(--danger)] px-3 py-2 text-sm">
          {lastMessage}
        </div>
      )}
      <FocusInput
        focusLock={!nodeResolved && !paused}
        value={value}
        disabled={nodeResolved || paused}
        onChange={(e) => {
          sfxKeyClick()
          setValue(e.target.value.toLowerCase())
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            submit()
          }
        }}
        placeholder="vd: ni3 hao3"
      />
      <p className="mt-2 text-[var(--accent)] min-h-6 font-pinyin">
        Xem trước: {live || '—'}
      </p>
      <p className="mt-4 font-body text-sm text-[var(--muted)]">
        <span className="font-pinyin">v</span> → ü · [R] nghe lại
      </p>
    </div>
  )
}