import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import type { LessonRadicalDeck, LessonRadicalQuiz } from '../data/lessons'
import { StrokeOrder } from './StrokeOrder'
import { SpeakerButton } from '../ds/SpeakerButton'
import { AnswerGrid } from '../ds/AnswerGrid'
import { AnswerRow } from '../ds/AnswerRow'
import { sfxError, sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { useSettingsStore } from '../store/settingsStore'

function buildQuizzes(deck: LessonRadicalDeck): LessonRadicalQuiz[] {
  const n = deck.cardsPerQuiz ?? 5
  const quizzes: LessonRadicalQuiz[] = []
  for (let start = 0; start < deck.cards.length; start += n) {
    const slice = deck.cards.slice(start, start + n)
    if (slice.length < 3) continue
    const pick = slice[Math.floor(slice.length / 2)]!
    const choices = [...slice.map((c) => c.hanzi)]
    while (choices.length < 4) {
      const extra = deck.cards.find((c) => !choices.includes(c.hanzi))
      if (!extra) break
      choices.push(extra.hanzi)
    }
    quizzes.push({
      id: `qz-${start + n}`,
      promptVi: `Bộ nào gợi ý «${pick.meaningVi.split(';')[0]}»?`,
      correctHanzi: pick.hanzi,
      choices: choices.slice(0, 4).map((h, i) => ({ keyBinding: `${i + 1}` as '1' | '2' | '3' | '4', hanzi: h })),
    })
  }
  return quizzes
}

export function LessonRadicalDeck({
  deck,
  slideTitle,
  onComplete,
}: {
  deck: LessonRadicalDeck
  slideTitle?: string
  onComplete: () => void
}) {
  const keyStyle = useSettingsStore((s) => s.keyStyle)
  const perSet = deck.cardsPerQuiz ?? 5
  const quizzes = useMemo(() => buildQuizzes(deck), [deck])
  const [cardIdx, setCardIdx] = useState(0)
  const [quizIdx, setQuizIdx] = useState<number | null>(null)
  const [quizPassed, setQuizPassed] = useState(false)
  const [quizWrong, setQuizWrong] = useState<string | null>(null)
  const [finished, setFinished] = useState(false)

  const card = deck.cards[cardIdx]
  const quiz = quizIdx !== null ? quizzes[quizIdx] : null
  const inQuiz = quizIdx !== null

  const completeDeck = useCallback(() => {
    setFinished(true)
    onComplete()
  }, [onComplete])

  const goNext = useCallback(() => {
    if (finished) return
    if (inQuiz) {
      if (!quizPassed) return
      const nextCard = (quizIdx! + 1) * perSet
      if (quizIdx! >= quizzes.length - 1) {
        completeDeck()
        return
      }
      setQuizIdx(null)
      setQuizPassed(false)
      setQuizWrong(null)
      setCardIdx(Math.min(nextCard, deck.cards.length - 1))
      sfxMenuMove()
      return
    }
    const atSetEnd = (cardIdx + 1) % perSet === 0 || cardIdx === deck.cards.length - 1
    const setNum = Math.floor(cardIdx / perSet)
    if (atSetEnd && quizzes[setNum]) {
      setQuizIdx(setNum)
      setQuizPassed(false)
      setQuizWrong(null)
      return
    }
    if (cardIdx >= deck.cards.length - 1) {
      completeDeck()
      return
    }
    sfxMenuMove()
    setCardIdx((i) => i + 1)
  }, [cardIdx, completeDeck, deck.cards.length, finished, inQuiz, perSet, quizIdx, quizPassed, quizzes])

  const goBack = () => {
    if (inQuiz) {
      setQuizIdx(null)
      setQuizPassed(false)
      return
    }
    if (cardIdx > 0) {
      sfxMenuMove()
      setCardIdx((i) => i - 1)
    }
  }

  const pickQuiz = (binding: string) => {
    if (!quiz || quizPassed) return
    const opt = quiz.choices.find((c) => c.keyBinding === binding)
    if (!opt) return
    if (opt.hanzi === quiz.correctHanzi) {
      sfxSuccess()
      setQuizPassed(true)
      setQuizWrong(null)
    } else {
      sfxError()
      setQuizWrong(binding)
    }
  }

  useKeyLayer(
    'lesson.radical-deck',
    KEY_LAYER_PRIORITY.radicalDeck,
    (e) => {
      if (finished) return false
      if (inQuiz && !quizPassed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        pickQuiz(e.key)
        return true
      }
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault()
        goNext()
        return true
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goBack()
        return true
      }
      return false
    },
    !finished,
  )

  const deckShell = (children: ReactNode) => (
    <div className="panel stack" data-testid="lesson-radical-deck" style={{ gap: '1rem' }}>
      <DeckHeader
        chip={slideTitle ?? deck.title}
        introHintVi={deck.introHintVi}
        counter={inQuiz ? `Quiz ${quizIdx! + 1}/${quizzes.length}` : `Bộ ${cardIdx + 1}/${deck.cards.length}`}
        navHint={inQuiz ? '1–4 chọn · Enter xác nhận' : '← → bộ · Enter tiếp'}
      />
      {children}
    </div>
  )

  if (finished) {
    return (
      <div className="panel stack" data-testid="lesson-radical-deck" style={{ gap: '0.75rem' }}>
        <DeckHeader
          chip={slideTitle ?? deck.title}
          introHintVi={deck.introHintVi}
          counter={`Hoàn tất ${deck.cards.length}/${deck.cards.length}`}
          navHint="Enter hoặc Tiếp (dock)"
        />
        <p className="t-body" style={{ color: 'var(--jade)' }} data-testid="radical-deck-complete">
          Xong {deck.cards.length} bộ thủ · Enter hoặc nút Tiếp để sang phần kế.
        </p>
      </div>
    )
  }

  if (inQuiz && quiz) {
    return deckShell(
      <div data-testid="radical-quiz">
        <p className="t-h3">{quiz.promptVi}</p>
        <AnswerGrid variant="grid">
          {quiz.choices.map((c) => (
            <AnswerRow
              key={c.keyBinding}
              binding={c.keyBinding}
              keyStyle={keyStyle}
              state={
                quizPassed && c.hanzi === quiz.correctHanzi
                  ? 'correct'
                  : quizWrong === c.keyBinding
                    ? 'wrong'
                    : 'default'
              }
              mainText={c.hanzi}
              hanzi
              onSelect={() => pickQuiz(c.keyBinding)}
            />
          ))}
        </AnswerGrid>
        {quizWrong ? (
          <p className="t-small" style={{ color: 'var(--rose)' }} role="status">
            Sai — thử lại (phím 1–4).
          </p>
        ) : null}
        {quizPassed ? (
          <p className="t-small" style={{ color: 'var(--jade)' }}>
            Đúng — Enter để tiếp tục.
          </p>
        ) : null}
      </div>,
    )
  }

  if (!card) return null

  return deckShell(
    <div className="stack" style={{ gap: '1.25rem' }} data-testid="radical-card">
      <div className="row" style={{ gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div
          className="hanzi t-hanzi-xl"
          lang="zh-Hans"
          style={{
            fontSize: 'clamp(4rem, 12vw, 6.5rem)',
            lineHeight: 1,
            color: 'var(--gold)',
            minWidth: '5rem',
            textAlign: 'center',
          }}
        >
          {card.hanzi}
        </div>
        <div className="stack grow" style={{ gap: '0.5rem', minWidth: '14rem' }}>
          <div className="row" style={{ gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="t-pinyin t-h3">{card.pinyin}</span>
            <SpeakerButton hanzi={card.hanzi} pinyin={card.pinyin} rawPinyin={card.rawPinyin} size="lg" />
          </div>
          {card.hanViet ? (
            <p>
              <span className="muted">Hán-Việt:</span> <b>{card.hanViet}</b>
            </p>
          ) : null}
          <p className="t-body">{card.meaningVi}</p>
          <p className="t-small faint">{card.mnemonic}</p>
        </div>
      </div>
      <StrokeOrder hanzi={card.hanzi} labelVi="Thứ tự nét" keyboardEnabled />
      <div>
        <p className="t-cap faint" style={{ marginBottom: '0.5rem' }}>
          Chữ có bộ này
        </p>
        <div className="row" style={{ gap: '1rem', flexWrap: 'wrap' }}>
          {card.examples.map((ex) => (
            <div key={ex.hanzi} className="panel inset" style={{ padding: '0.65rem 1rem', minWidth: '7rem' }}>
              <span className="hanzi" style={{ fontSize: '1.75rem' }}>
                {ex.hanzi.split('').map((ch, i) => (
                  <span key={i} style={i === ex.radicalAt ? { color: 'var(--red)' } : undefined}>
                    {ch}
                  </span>
                ))}
              </span>
              <div className="t-small muted">
                {ex.pinyin} · {ex.meaningVi}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
  )
}

function DeckHeader({
  chip,
  introHintVi,
  counter,
  navHint,
}: {
  chip: string
  introHintVi?: string
  counter: string
  navHint: string
}) {
  return (
    <div className="stack" style={{ gap: '0.35rem' }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="chip sky">{chip}</span>
        <span className="t-small muted" data-testid="slide-deck-nav-hint">
          <span data-testid="slide-deck-counter">{counter}</span>
          {' · '}
          {navHint}
        </span>
      </div>
      {introHintVi ? (
        <p className="t-small faint" style={{ margin: 0, maxWidth: '42rem' }}>
          {introHintVi}
        </p>
      ) : null}
    </div>
  )
}