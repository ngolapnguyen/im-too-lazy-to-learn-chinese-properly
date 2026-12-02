import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio, playOptionAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useSettingsStore } from '../../store/settingsStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'

export function AudioMinimalPairNode({
  node,
  timeLimitSec,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  const [flash, setFlash] = useState(false)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const autoReplay = useSettingsStore((s) => s.autoReplayAudio)

  const replay = async () => {
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
    })
  }

  useEffect(() => {
    setShortcutMode('quick_pick')
    if (autoReplay) void replay()
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode, autoReplay])

  const pick = async (binding: string) => {
    if (nodeResolved) return
    const opt = node.options?.find((o) => o.keyBinding === binding)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      onSuccess()
    } else {
      sfxError()
      setFlash(true)
      setTimeout(() => setFlash(false), 200)
      const correct = node.options?.find((o) => o.isCorrect)
      if (correct) {
        await playCorrectAnswerForNode(node)
        await playOptionAudio(opt.audioUrl, opt.label)
      }
      onFail(node, 'audio_minimal_pair')
    }
  }

  useKeyboardController(
    'quick_pick',
    {
      onQuickPick: (k) => void pick(k),
      onReplay: () => void replay(),
      onConfirm: () => {},
    },
    { answerLocked: nodeResolved || paused },
  )

  const sec = timeLimitSec ?? (node.timeLimitMs! / 1000)

  return (
    <div className={`p-6 m-4 pixel-panel ${flash ? 'bg-[#3a1520]' : ''}`}>
      <p className="text-[var(--pixel-muted)] text-xs mb-2">♪ CẶP ÂM</p>
      <p className="text-base mb-4">
        Nghe và bấm [1-4] / [H-J-K-L]
        {timeLimitSec ? ` — ${sec}s` : ' — không giới hạn'}
      </p>
      <p className="text-sm text-[var(--pixel-muted)] mb-6">Gợi ý: {node.prompt.meaningVi}</p>
      <div className="grid grid-cols-2 gap-2 max-w-md">
        {node.options?.map((o) => (
          <div key={o.keyBinding} className="pixel-btn flex justify-between text-sm py-2">
            <span className="text-[var(--pixel-gold)]">[{o.keyBinding}]</span>
            <span>{o.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}