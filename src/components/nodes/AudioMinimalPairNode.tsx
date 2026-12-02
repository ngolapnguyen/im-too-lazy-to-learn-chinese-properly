import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio, playOptionAudio } from '../../lib/audio'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'

export function AudioMinimalPairNode({ node }: { node: PuzzleNode }) {
  const [flash, setFlash] = useState(false)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)

  const replay = async () => {
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
    })
  }

  useEffect(() => {
    setShortcutMode('quick_pick')
    void replay()
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const pick = async (binding: string) => {
    if (nodeResolved) return
    const opt = node.options?.find((o) => o.keyBinding === binding)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      onSuccess()
      setMessage('Chính xác! [Enter] tiếp')
    } else {
      sfxError()
      setFlash(true)
      setTimeout(() => setFlash(false), 200)
      const correct = node.options?.find((o) => o.isCorrect)
      if (correct) {
        await playNodeAudio({ hanzi: node.prompt.hanzi, pinyin: correct.label })
        await playOptionAudio(correct.audioUrl, correct.label)
        await playOptionAudio(opt.audioUrl, opt.label)
      }
      onFail(node, 'audio_minimal_pair')
      setMessage('Sai. Nghe lại cặp âm. [Enter] tiếp')
    }
  }

  useKeyboardController(
    'quick_pick',
    {
      onQuickPick: (k) => void pick(k),
      onReplay: () => void replay(),
      onConfirm: () => {},
      onReset: () => useGameStore.getState().resetCurrentNode(),
    },
    { disabled: nodeResolved },
  )

  return (
    <div className={`p-6 ${flash ? 'bg-red-950/40' : ''}`}>
      <p className="text-[var(--muted)] mb-2">AUDIO · Cặp âm tối thiểu</p>
      <p className="text-xl mb-4">Nghe và bấm [1-4] hoặc [H/J/K/L] trong {node.timeLimitMs! / 1000}s</p>
      <p className="text-sm text-[var(--muted)] mb-6">Nghĩa (gợi ý): {node.prompt.meaningVi}</p>
      <div className="grid grid-cols-2 gap-3 max-w-md">
        {node.options?.map((o) => (
          <div
            key={o.keyBinding}
            className="border border-[var(--border)] px-3 py-2 flex justify-between"
          >
            <span className="text-[var(--accent)]">[{o.keyBinding}]</span>
            <span>{o.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm">[R] nghe lại · [Esc] làm lại nút · [Tab] giải thích (khi mở khóa)</p>
    </div>
  )
}