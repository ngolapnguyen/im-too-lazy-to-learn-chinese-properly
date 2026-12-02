import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio, playOptionAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { ScrollTalisman } from '../../art/ScrollTalisman'
import { SpeakButton } from '../ui/SpeakButton'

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

  const replay = async () => {
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
      rawPinyin: node.prompt.rawPinyin,
    })
  }

  useEffect(() => {
    setShortcutMode('quick_pick')
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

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
    <div
      className={`p-6 m-4 pixel-plaque ${flash ? 'feedback-bad bg-[#3a1520]' : ''}`}
      role="group"
      aria-label="Cặp âm"
    >
      <p className="font-ui text-xs text-[var(--mist)] mb-2">♪ CẶP ÂM</p>
      {node.prompt.hanzi ? (
        <ScrollTalisman hanzi={node.prompt.hanzi} pinyin={node.prompt.pinyin}>
          <div className="flex justify-center mt-2">
            <SpeakButton
              hanzi={node.prompt.hanzi}
              pinyin={node.prompt.pinyin}
              rawPinyin={node.prompt.rawPinyin}
              audioUrl={node.prompt.audioUrl}
              speakLabel="Nghe"
              hotkeyHint="R"
            />
          </div>
        </ScrollTalisman>
      ) : null}
      <p className="font-body text-base mb-2">
        Nghe và bấm <span className="font-pinyin">1–4</span> hoặc <span className="font-pinyin">H J K L</span>
        {timeLimitSec ? ` — ${sec}s (theo độ khó)` : ' — không giới hạn'}
      </p>
      <p className="font-body text-sm text-[var(--mist)] mb-4">Gợi ý: {node.prompt.meaningVi}</p>
      <OptionsGrid options={node.options} disabled={nodeResolved || paused} onPick={(k) => void pick(k)} />
    </div>
  )
}

function OptionsGrid({
  options,
  onPick,
  disabled,
}: {
  options: PuzzleNode['options']
  onPick: (key: string) => void
  disabled: boolean
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg" role="listbox" aria-label="Đáp án">
      {options?.map((o) => (
        <button
          type="button"
          key={o.keyBinding}
          disabled={disabled}
          className="answer-option-slot"
          onClick={() => onPick(o.keyBinding)}
          aria-label={`Đáp án ${o.label}, phím ${o.keyBinding}`}
        >
          <span className="font-ui text-[var(--gold)] min-w-[2.5rem]">[{o.keyBinding}]</span>
          <span className="font-pinyin text-base">{o.label}</span>
          <span
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="presentation"
          >
            <SpeakButton
              label={o.label}
              audioUrl={o.audioUrl}
              speakLabel="Nghe"
              className="!min-w-8 !min-h-8"
            />
          </span>
        </button>
      ))}
    </div>
  )
}