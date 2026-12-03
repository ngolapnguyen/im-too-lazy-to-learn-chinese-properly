import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio, playOptionAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useSettingsStore } from '../../store/settingsStore'
import { AnswerGrid } from '../../ds/AnswerGrid'
import { AnswerRow } from '../../ds/AnswerRow'
import { SpeakerButton } from '../../ds/SpeakerButton'
import { DsButton } from '../../ds/Button'
import { toneFromPinyin, toneSubText } from '../../lib/toneVi'
import { useQuickPickAnswers } from '../../hooks/useQuickPickAnswers'
import { useShuffledMcOptions } from '../../hooks/useShuffledMcOptions'

export function AudioMinimalPairNode({
  node,
  paused = false,
  compact = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
  compact?: boolean
}) {
  const [lastPick, setLastPick] = useState<string | null>(null)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const keyStyle = useSettingsStore((s) => s.keyStyle)
  const toneColors = useSettingsStore((s) => s.toneColors)
  const selectSubmits = useSettingsStore((s) => s.selectSubmits)
  const options = useShuffledMcOptions(node)

  const replay = async (slow?: boolean) => {
    const rate = slow ? 0.75 : undefined
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
      rawPinyin: node.prompt.rawPinyin,
      playbackRate: rate,
    })
  }

  useEffect(() => {
    setShortcutMode('quick_pick')
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode])

  const submit = async (binding: string) => {
    if (nodeResolved) return
    setLastPick(binding)
    const opt = options?.find((o) => o.keyBinding === binding)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      onSuccess()
    } else {
      sfxError()
      const correct = options?.find((o) => o.isCorrect)
      if (correct) {
        await playCorrectAnswerForNode(node)
        await playOptionAudio(opt.audioUrl, opt.label)
      }
      onFail(node, 'audio_minimal_pair')
    }
  }

  const { pick, rowState } = useQuickPickAnswers({
    node: { ...node, options },
    nodeResolved,
    paused,
    onSubmit: (b) => void submit(b),
    onReplay: (slow) => void replay(slow),
    lastPickBinding: lastPick,
  })

  return (
    <div className="stack" data-testid="quiz-body">
      <div className="panel">
        <p className="t-h3">Bạn nghe thấy âm nào?</p>
        <div className="row" style={{ marginTop: '1rem', flexWrap: 'wrap' }}>
          <SpeakerButton
            size="lg"
            hanzi={node.prompt.hanzi}
            pinyin={node.prompt.pinyin}
            rawPinyin={node.prompt.rawPinyin}
            audioUrl={node.prompt.audioUrl}
            label={node.prompt.pinyin}
          />
          <DsButton variant="secondary" onClick={() => void replay(false)} keyHint="Space">
            Nghe lại
          </DsButton>
          <DsButton variant="ghost" onClick={() => void replay(true)} keyHint="Shift+Space">
            Nghe chậm
          </DsButton>
        </div>
        {node.prompt.meaningVi ? (
          <p className="t-small faint" style={{ marginTop: '0.75rem' }}>
            Gợi ý: {node.prompt.meaningVi}
          </p>
        ) : null}
      </div>

      <AnswerGrid data-testid="answer-area">
        {options?.map((o) => {
          const tone = toneFromPinyin(o.label)
          return (
            <AnswerRow
              key={o.keyBinding}
              binding={o.keyBinding}
              keyStyle={keyStyle}
              state={rowState(o.keyBinding, o.isCorrect)}
              mainText={o.hanzi ?? o.label}
              pinyinText={o.hanzi ? o.label : undefined}
              subText={nodeResolved ? (o.meaningVi ?? toneSubText(o.label)) : toneSubText(o.label)}
              hanzi={!!o.hanzi}
              tone={toneColors ? tone : undefined}
              pressed={rowState(o.keyBinding, o.isCorrect) === 'selected'}
              disabled={nodeResolved || paused}
              onSelect={() => pick(o.keyBinding)}
              compact={compact}
              speaker={{
                label: o.label,
                audioUrl: o.audioUrl,
                locked: !nodeResolved,
              }}
            />
          )
        })}
      </AnswerGrid>

      {!selectSubmits && !nodeResolved ? (
        <p className="t-small faint">Chọn 1–4 (H J K L), rồi Enter để nộp.</p>
      ) : null}
    </div>
  )
}
