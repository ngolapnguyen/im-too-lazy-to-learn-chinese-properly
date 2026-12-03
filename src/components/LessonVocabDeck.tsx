import { useEffect, useState } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import type { LessonVocabWord } from '../data/lessons'
import { SpeakerButton } from '../ds/SpeakerButton'
import { StrokeOrder } from './StrokeOrder'
import { sfxMenuMove } from '../lib/sfx'

export function LessonVocabDeck({ words, title }: { words: LessonVocabWord[]; title?: string }) {
  const [idx, setIdx] = useState(0)
  const word = words[idx]

  useEffect(() => {
    setIdx(0)
  }, [words])

  useKeyLayer(
    'lesson.vocab-deck',
    KEY_LAYER_PRIORITY.vocabDeck,
    (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault()
        if (idx < words.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        }
        return true
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (idx > 0) {
          sfxMenuMove()
          setIdx((i) => i - 1)
        }
        return true
      }
      return false
    },
    true,
  )

  if (!word) return null

  const singleChar = [...word.hanzi].length === 1

  return (
    <div className="panel stack" data-testid="lesson-vocab-deck" style={{ gap: '1rem' }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <span className="chip sky">{title ?? 'Từ mới'}</span>
        <span className="t-small muted">
          {idx + 1}/{words.length} · ← →
        </span>
      </div>
      <div className="row" style={{ gap: '1.25rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <span className="hanzi t-hanzi-xl" lang="zh-Hans" style={{ fontSize: 'clamp(3rem, 10vw, 5rem)' }}>
          {word.hanzi}
        </span>
        <div className="stack grow" style={{ gap: '0.35rem', minWidth: '12rem' }}>
          <div className="row" style={{ gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="t-pinyin t-h3">{word.pinyin}</span>
            <SpeakerButton hanzi={word.hanzi} rawPinyin={word.rawPinyin} pinyin={word.pinyin} size="lg" />
          </div>
          {word.hanViet ? (
            <p className="t-small">
              <span className="muted">Hán-Việt:</span> {word.hanViet}
            </p>
          ) : null}
          <p className="t-body">{word.meaningVi}</p>
          {word.mnemonic ? <p className="t-small faint">💡 {word.mnemonic}</p> : null}
        </div>
      </div>
      {singleChar ? <StrokeOrder hanzi={word.hanzi} labelVi="Thứ tự nét" compact keyboardEnabled={false} /> : null}
      <div className="row" style={{ gap: '0.5rem' }}>
        <button type="button" className="seg-row" disabled={idx <= 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
          Trước
        </button>
        <button
          type="button"
          className="seg-row"
          disabled={idx >= words.length - 1}
          onClick={() => setIdx((i) => Math.min(words.length - 1, i + 1))}
        >
          Tiếp
        </button>
      </div>
    </div>
  )
}