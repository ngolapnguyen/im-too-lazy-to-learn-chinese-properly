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
import { SpeakerButton } from '../../ds/SpeakerButton'
import { ToneGlyph } from '../../ds/ToneGlyph'
import { PinyinSlots } from './PinyinSlots'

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
  const expectedRaw = node.prompt.rawPinyin
  const syllableCount = expectedRaw ? expectedRaw.trim().split(/\s+/).length : 1
  const previewHint =
    syllableCount > 1
      ? `Gõ từng âm tiết kèm số thanh (vd: ni3hao3 hoặc ni3 hao3) · ${syllableCount} âm tiết`
      : 'Gõ thanh điệu 1–5 ở cuối âm tiết để hoàn tất'

  return (
    <div className="stack" data-testid="quiz-body">
      <section className="panel prompt-row">
        {node.prompt.hanzi ? (
          <div className="hanzi t-hanzi-xl" style={{ minWidth: '8rem', textAlign: 'center' }}>
            {node.prompt.hanzi}
          </div>
        ) : null}
        <div className="stack" style={{ gap: '.4rem', flex: 1 }}>
          <div className="t-cap faint">Gõ pinyin kèm số thanh</div>
          <div className="t-h2">{node.prompt.meaningVi}</div>
          <div className="row" style={{ gap: '.75rem', marginTop: '.4rem' }}>
            <SpeakerButton
              size="lg"
              hanzi={node.prompt.hanzi}
              pinyin={node.prompt.pinyin}
              rawPinyin={node.prompt.rawPinyin}
              audioUrl={node.prompt.audioUrl}
              label={node.prompt.pinyin}
            />
            <MotionHint timeLimitSec={timeLimitSec} />
          </div>
        </div>
        <div className="callout sky t-small" style={{ maxWidth: '15rem', width: '100%' }}>
          <b>Mẹo gõ</b>
          <br />
          Thanh: 1–5 (5 = nhẹ)
          <br />
          v → ü
        </div>
      </section>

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
        <PinyinSlots inputValue={value} expectedRaw={expectedRaw} showFeedback={nodeResolved} />
      </div>

      <div className="preview">
        <div className="row" style={{ gap: '1rem' }}>
          <span className="t-cap faint">Xem trước</span>
          <span className="pv">{live || '—'}</span>
        </div>
        <div className="t-small muted">{previewHint}</div>
      </div>

      <div className="panel inset" style={{ padding: '.75rem 1rem' }}>
        <div className="t-cap">Bảng thanh nhanh · nhấn số trên bàn phím</div>
        <div className="tone-strip">
          {([1, 2, 3, 4, 5] as const).map((t) => (
            <div key={t}>
              <kbd className="key sm">{t}</kbd>
              <ToneGlyph tone={t} />
            </div>
          ))}
        </div>
      </div>

      {lastMessage ? (
        <div className="fb bad">
          <span className="fb-t">{lastMessage}</span>
        </div>
      ) : null}

      <p className="t-small faint">
        <span className="mono">v</span> → ü · [Space] nghe lại
      </p>
    </div>
  )
}

function MotionHint({ timeLimitSec }: { timeLimitSec?: number }) {
  return (
    <div className="t-small muted">
      Nghe mẫu rồi gõ.
      {timeLimitSec ? ` · ${timeLimitSec}s` : ''}
    </div>
  )
}