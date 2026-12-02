import { IconCheck, IconX } from '../../ds/icons'
import {
  activeSlotFromInput,
  multiSyllableLayout,
  splitSyllableParts,
} from '../../lib/pinyinSlots'
import { comparePinyinInput, syllableHasTone } from '../../lib/pinyinParser'

type SlotKind = 'initial' | 'final' | 'tone'

const SLOT_LABELS: Record<SlotKind, string> = {
  initial: 'Âm đầu',
  final: 'Vần',
  tone: 'Thanh (1–5)',
}

function slotClass(
  kind: SlotKind,
  active: SlotKind,
  filled: boolean,
  state?: 'ok' | 'bad',
  syllableActive?: boolean,
): string {
  const parts = ['slot']
  if (state === 'ok') parts.push('ok')
  else if (state === 'bad') parts.push('bad')
  else if (kind === active && syllableActive) parts.push('active')
  if (!filled && kind !== active) parts.push('empty')
  return parts.join(' ')
}

function TripleSlots({
  token,
  active,
  syllableActive,
  slotFeedback,
}: {
  token: string
  active: SlotKind
  syllableActive: boolean
  slotFeedback?: Partial<Record<SlotKind, 'ok' | 'bad'>>
}) {
  const { initial, final, tone } = splitSyllableParts(token)
  const cells: { kind: SlotKind; val: string }[] = [
    { kind: 'initial', val: initial },
    { kind: 'final', val: final },
    { kind: 'tone', val: tone },
  ]
  return (
    <div className="slots" role="group" aria-label="Âm tiết">
      {cells.map(({ kind, val }) => {
        const filled = val !== '_' && val !== '∅'
        const display = val === '_' ? '_' : val === '∅' ? '∅' : val
        const feedback = slotFeedback?.[kind]
        return (
          <div key={kind} className={slotClass(kind, active, filled, feedback, syllableActive)}>
            {feedback === 'ok' || feedback === 'bad' ? (
              <span className="s-mark">{feedback === 'ok' ? <IconCheck /> : <IconX />}</span>
            ) : null}
            <span className="s-val">{display}</span>
            <span className="s-lbl">{SLOT_LABELS[kind]}</span>
          </div>
        )
      })}
    </div>
  )
}

function feedbackForSyllable(
  token: string,
  expectedToken: string | undefined,
  resolved: boolean,
): Partial<Record<SlotKind, 'ok' | 'bad'>> | undefined {
  if (!resolved || !expectedToken || !syllableHasTone(token)) return undefined
  const cmp = comparePinyinInput(token, { rawPinyin: expectedToken })
  if (cmp.ok) return { initial: 'ok', final: 'ok', tone: 'ok' }
  if (cmp.kind === 'tone_mismatch') return { tone: 'bad' }
  return { initial: 'bad', final: 'bad', tone: 'bad' }
}

export function PinyinSlots({
  inputValue,
  expectedRaw,
  showFeedback,
  variant = 'triple',
}: {
  inputValue: string
  expectedRaw?: string
  showFeedback?: boolean
  slotFeedback?: Partial<Record<SlotKind, 'ok' | 'bad'>>
  variant?: 'triple' | 'single'
}) {
  if (variant === 'single') {
    return (
      <div
        className={`slot active ${inputValue ? '' : 'empty'}`}
        style={{
          minHeight: '5rem',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          padding: '0 1.25rem',
          gap: '.1rem',
          width: '100%',
        }}
      >
        <span className="s-val" style={{ fontSize: '2.5rem' }}>
          {inputValue || '_'}
        </span>
      </div>
    )
  }

  const { tokens, expected, activeIndex, displayCount, activeSlot } = multiSyllableLayout(
    inputValue,
    expectedRaw,
  )

  return (
    <div className="slots-multi" data-testid="pinyin-slots-multi">
      {Array.from({ length: displayCount }, (_, si) => {
        const token = tokens[si] ?? ''
        const syllableActive = si === activeIndex
        const slotActive = syllableActive ? activeSlot : activeSlotFromInput(inputValue, si)
        const fb = showFeedback
          ? feedbackForSyllable(token, expected[si], !!showFeedback)
          : undefined
        return (
          <div
            key={si}
            className={`syllable-card${syllableActive ? ' active' : ''}${token && syllableHasTone(token) ? ' done' : ''}`}
            data-syllable-index={si}
          >
            <span className="t-cap faint" style={{ display: 'block', marginBottom: '.35rem' }}>
              Âm tiết {si + 1}
            </span>
            <TripleSlots
              token={token}
              active={slotActive}
              syllableActive={syllableActive}
              slotFeedback={fb}
            />
          </div>
        )
      })}
    </div>
  )
}