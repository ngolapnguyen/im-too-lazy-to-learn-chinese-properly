import { useEffect, useState } from 'react'
import type { LessonConceptCard } from '../data/lessons'
import { VocabRow } from '../ds/VocabRow'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { IconCheck } from '../ds/icons'

type Props = {
  cards: LessonConceptCard[]
  title?: string
  onDeckComplete?: () => void
}

export function LessonConceptDeck({ cards, title, onDeckComplete }: Props) {
  const [idx, setIdx] = useState(0)
  const [checkDone, setCheckDone] = useState<Record<string, boolean>>({})
  const card = cards[idx]

  useEffect(() => {
    setIdx(0)
    setCheckDone({})
    if (cards.length <= 1 && !cards[0]?.quickCheck) {
      onDeckComplete?.()
    }
  }, [cards, onDeckComplete])

  useEffect(() => {
    if (!card?.quickCheck) return
    const onKey = (e: KeyboardEvent) => {
      if (checkDone[card.id]) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const keys = card.quickCheck!.acceptKeys.map((k) => k.toLowerCase())
      if (keys.includes(key) || (e.code === 'Space' && keys.includes(' '))) {
        e.preventDefault()
        sfxSuccess()
        setCheckDone((d) => ({ ...d, [card.id]: true }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [card, checkDone])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const quizOk = !card?.quickCheck || checkDone[card.id]
      if (!quizOk) return
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault()
        if (idx < cards.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          onDeckComplete?.()
        }
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (idx > 0) {
          sfxMenuMove()
          setIdx((i) => i - 1)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [card, checkDone, cards.length, idx, onDeckComplete])

  if (!card) return null

  const quizOk = !card.quickCheck || checkDone[card.id]

  return (
    <div className="panel stack" data-testid="lesson-concept-deck" style={{ gap: '1rem' }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <span className="chip sky">{title ?? 'Ý chính'}</span>
        <span className="t-small muted">
          {idx + 1}/{cards.length} · ← → Enter
        </span>
      </div>
      <h3 className="t-h3">{card.titleVi}</h3>
      <p className="t-body" style={{ whiteSpace: 'pre-line' }}>
        {card.bodyVi}
      </p>
      {card.hanzi && card.pinyin ? (
        <VocabRow
          hanzi={card.hanzi}
          pinyin={card.pinyin}
          rawPinyin={card.rawPinyin}
          meaningVi={card.meaningVi}
        />
      ) : null}
      {card.quickCheck ? (
        <div className={`panel soft ${quizOk ? 'ok' : ''}`} data-testid="concept-quick-check">
          <p className="t-small">{card.quickCheck.promptVi}</p>
          {quizOk ? (
            <p className="t-small" style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              <IconCheck /> {card.quickCheck.successVi}
            </p>
          ) : (
            <p className="t-small faint">Bấm phím [{card.quickCheck.acceptKeys.join(', ')}]</p>
          )}
        </div>
      ) : null}
      <div className="row" style={{ gap: '0.5rem' }}>
        <button type="button" className="seg-row" disabled={idx <= 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
          Trước
        </button>
        <button
          type="button"
          className="seg-row"
          disabled={idx >= cards.length - 1 || !quizOk}
          onClick={() => setIdx((i) => Math.min(cards.length - 1, i + 1))}
        >
          Tiếp
        </button>
      </div>
    </div>
  )
}