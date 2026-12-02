import { useEffect, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import {
  comparePinyinInput,
  formatCompareMessageVi,
  renderMarkedPinyin,
} from '../../lib/pinyinParser'
import { sfxError, sfxKeyClick, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { FocusInput } from '../FocusInput'
import { PinyinSlots } from './PinyinSlots'
import { SpeakerButton } from '../../ds/SpeakerButton'

export function ClozeContextNode({
  node,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  const cloze = node.cloze
  const [value, setValue] = useState('')
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)
  const lastMessage = useGameStore((s) => s.lastMessage)

  useEffect(() => {
    setShortcutMode('typing')
    setValue('')
    setMessage(null)
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode, setMessage])

  const submit = () => {
    if (nodeResolved || !cloze) return
    const result = comparePinyinInput(value.trim(), {
      rawPinyin: cloze.answerRaw,
      pinyin: cloze.answerMarked,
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

  const replayContext = () => {
    void playNodeAudio({
      audioUrl: cloze?.contextAudio ?? node.prompt.audioUrl,
      hanzi: cloze?.parts.map((p) => p.hanzi).join(''),
      pinyin: cloze?.parts.map((p) => p.pinyin).join(' '),
    })
  }

  useKeyboardController(
    'typing',
    {
      onConfirm: submit,
      onReplay: replayContext,
    },
    { typingActive: !nodeResolved && !paused, answerLocked: nodeResolved || paused },
  )

  if (!cloze) {
    return (
      <div className="panel">
        <p className="t-body">Thiếu dữ liệu cloze cho câu này.</p>
      </div>
    )
  }

  const live = renderMarkedPinyin(value)

  return (
    <div className="stack" data-testid="quiz-body">
      <section className="panel prompt" style={{ gap: '1.1rem' }}>
        <div className="t-h3">Điền từ còn thiếu bằng pinyin</div>
        <div
          className="row"
          style={{ gap: '.4rem', alignItems: 'flex-end', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          {cloze.parts.map((part, i) =>
            i === cloze.blankIndex ? (
              <div key={i} className="stack" style={{ alignItems: 'center', gap: 0 }}>
                <span className="mono t-small" style={{ color: 'var(--sky)' }}>
                  ?
                </span>
                <span
                  className="hanzi t-hanzi-l"
                  style={{
                    minWidth: '6.5rem',
                    textAlign: 'center',
                    borderBottom: 'var(--bw) solid var(--sky)',
                    background: 'var(--info-bg)',
                    color: 'var(--sky)',
                  }}
                >
                  　
                </span>
              </div>
            ) : (
              <div key={i} className="stack" style={{ alignItems: 'center', gap: 0 }}>
                <span className="mono muted t-small">{part.pinyin}</span>
                <span className="hanzi t-hanzi-l">{part.hanzi}</span>
              </div>
            ),
          )}
          <div style={{ marginLeft: '1rem', paddingBottom: '.5rem' }}>
            <SpeakerButton
              size="lg"
              audioUrl={cloze.contextAudio ?? node.prompt.audioUrl}
              label="cả câu"
            />
          </div>
        </div>
        <MotionTrans text={cloze.translationVi} />
      </section>

      <div>
        <div className="t-cap">Gõ pinyin của từ còn thiếu (kèm số thanh)</div>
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
          className="sr"
          aria-label="Gõ pinyin"
        />
        <div data-testid="answer-area" style={{ width: '100%' }}>
          <PinyinSlots inputValue={value} variant="single" />
        </div>
      </div>

      <div className="preview">
        <div className="row" style={{ gap: '1rem' }}>
          <span className="t-cap faint">Xem trước</span>
          <span className="pv">{live || '—'}</span>
          <SpeakerButton label={live || cloze.answerMarked} rawPinyin={cloze.answerRaw} size="sm" />
        </div>
        <div className="t-small muted">Gợi ý: không có thanh nào hết → thêm số 1–5</div>
      </div>

      {lastMessage ? (
        <div className="fb bad">
          <span className="fb-t">{lastMessage}</span>
        </div>
      ) : null}
    </div>
  )
}

function MotionTrans({ text }: { text: string }) {
  return <div className="t-lead">{text}</div>
}