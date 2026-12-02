import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio } from '../../lib/audio'
import {
  comparePinyinInput,
  formatCompareMessageVi,
  renderMarkedPinyin,
} from '../../lib/pinyinParser'
import { sfxError, sfxSuccess, sfxKeyClick } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { FocusInput } from '../FocusInput'

export function StrictPinyinTypingNode({ node }: { node: PuzzleNode }) {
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
    void replay()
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
      onFail(node, result.kind)
      setMessage(formatCompareMessageVi(result))
    }
  }

  useKeyboardController(
    'typing',
    {
      onConfirm: submit,
      onReplay: () => void replay(),
      onReset: () => {
        setValue('')
        setMessage(null)
        useGameStore.getState().resetCurrentNode()
        void replay()
      },
    },
    { typingActive: true, disabled: nodeResolved },
  )

  const live = renderMarkedPinyin(value)

  return (
    <div className="p-6">
      <p className="text-[var(--muted)] mb-2">GÕ PINYIN · Không tự sửa</p>
      <p className="text-xl mb-2">Gõ pinyin + số thanh, [Enter] xác nhận</p>
      <p className="text-sm text-[var(--muted)] mb-4">Nghĩa: {node.prompt.meaningVi}</p>
      {lastMessage && (
        <div className="mb-4 border border-[var(--danger)] text-[var(--danger)] px-3 py-2 text-sm">
          {lastMessage}
        </div>
      )}
      <FocusInput
        value={value}
        disabled={nodeResolved}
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
      <p className="mt-2 text-[var(--accent)] min-h-6">Xem trước: {live || '—'}</p>
      <p className="mt-4 text-sm text-[var(--muted)]">v → ü · [R] nghe lại · Giữ [Space] push-to-talk (sắp có)</p>
    </div>
  )
}