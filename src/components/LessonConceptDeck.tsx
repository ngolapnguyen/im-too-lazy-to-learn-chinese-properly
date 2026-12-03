import { useEffect, useState } from 'react'
import type { LessonConceptCard } from '../data/lessons'
import { VocabRow } from '../ds/VocabRow'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { IconCheck } from '../ds/icons'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'

type Props = {
  cards: LessonConceptCard[]
  title?: string
  deckLayerId?: string
  /** Parent marked deck complete — release Enter/→ so lesson.slide can Vào ải */
  deckFinished?: boolean
  onDeckComplete?: () => void
}

export function LessonConceptDeck({
  cards,
  title,
  deckLayerId = 'lesson.concept-deck',
  deckFinished = false,
  onDeckComplete,
}: Props) {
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

  useKeyLayer(
    deckLayerId,
    KEY_LAYER_PRIORITY.conceptDeck,
    (e) => {
      if (!card) return false
      const key = e.key.toLowerCase()
      if (card.quickCheck && !checkDone[card.id]) {
        const keys = card.quickCheck.acceptKeys.map((k) => k.toLowerCase())
        const isAccept = keys.includes(key) || (e.code === 'Space' && keys.includes(' '))
        if (isAccept) {
          e.preventDefault()
          sfxSuccess()
          setCheckDone((d) => ({ ...d, [card.id]: true }))
          if (idx >= cards.length - 1) onDeckComplete?.()
          return true
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Enter') {
          e.preventDefault()
          return true
        }
        return false
      }
      const quizOk = !card.quickCheck || checkDone[card.id]
      if (!quizOk) return false
      const onLastCard = idx >= cards.length - 1
      if (deckFinished && onLastCard && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        return false
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (idx < cards.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          onDeckComplete?.()
        }
        return true
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        if (idx < cards.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          onDeckComplete?.()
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
    Boolean(card) && !deckFinished,
  )

  if (!card) return null

  if (deckFinished) {
    return (
      <div
        className="panel lesson-deck-panel concept-deck-compact concept-deck-collapsed"
        data-testid="lesson-concept-deck"
      >
        <p className="t-small muted" style={{ margin: 0, display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
          <IconCheck /> Đã xem xong ý chính ({cards.length} thẻ) · Tiếp / Enter ở dock.
        </p>
      </div>
    )
  }

  const quizOk = !card.quickCheck || checkDone[card.id]
  const onLastCard = idx >= cards.length - 1
  const navHint =
    card.quickCheck && !quizOk
      ? `Gõ [${card.quickCheck.acceptKeys.join(', ')}] trước · rồi → / Enter`
      : onLastCard && deckFinished
        ? 'Enter — Vào ải (dock)'
        : onLastCard
          ? '→ / Enter xong deck · sau đó Enter Vào ải'
          : '← → thẻ · Enter thẻ sau'

  return (
    <div className="panel stack lesson-deck-panel concept-deck-compact" data-testid="lesson-concept-deck">
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <span className="chip sky">{title ?? 'Ý chính'}</span>
        <span className="t-small muted" data-testid="slide-deck-nav-hint">
          <span data-testid="slide-deck-counter">
            {idx + 1}/{cards.length}
          </span>
          {` · ${navHint}`}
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
      <div className="row concept-deck-nav" style={{ gap: '0.5rem' }}>
        <button
          type="button"
          className="btn ghost sm"
          data-testid="concept-deck-prev"
          disabled={idx <= 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
        >
          Trước
        </button>
        <button
          type="button"
          className="btn ghost sm"
          data-testid="concept-deck-next"
          disabled={!quizOk}
          title={!quizOk ? `Trả lời nhanh trước (${card.quickCheck?.acceptKeys.join(', ')})` : undefined}
          onClick={() => {
            if (!quizOk) return
            if (idx < cards.length - 1) setIdx((i) => i + 1)
            else onDeckComplete?.()
          }}
        >
          {onLastCard ? 'Xong deck' : 'Tiếp'}
        </button>
      </div>
      <p className="t-small faint" data-testid="concept-deck-keyboard-hints" style={{ margin: 0 }}>
        {hintLinesForContext('lesson.concept-deck').join(' · ')}
      </p>
    </div>
  )
}