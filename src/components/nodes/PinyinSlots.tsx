import { IconCheck, IconX } from '../../ds/icons'
import { activeSlotFromInput, currentSyllableToken, splitSyllableParts } from '../../lib/pinyinSlots'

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
): string {
  const parts = ['slot']
  if (state === 'ok') parts.push('ok')
  else if (state === 'bad') parts.push('bad')
  else if (kind === active) parts.push('active')
  if (!filled && kind !== active) parts.push('empty')
  return parts.join(' ')
}

export function PinyinSlots({
  inputValue,
  slotFeedback,
  variant = 'triple',
}: {
  inputValue: string
  slotFeedback?: Partial<Record<SlotKind, 'ok' | 'bad'>>
  variant?: 'triple' | 'single'
}) {
  const token = currentSyllableToken(inputValue)
  const active = activeSlotFromInput(inputValue)
  const { initial, final, tone } = splitSyllableParts(token)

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

  const cells: { kind: SlotKind; val: string }[] = [
    { kind: 'initial', val: initial },
    { kind: 'final', val: final },
    { kind: 'tone', val: tone },
  ]

  return (
    <div className="slots" role="group" aria-label="Pinyin">
      {cells.map(({ kind, val }) => {
        const filled = val !== '_' && val !== '∅'
        const display = val === '_' ? '_' : val === '∅' ? '∅' : val
        const feedback = slotFeedback?.[kind]
        return (
          <div key={kind} className={slotClass(kind, active, filled, feedback)}>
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