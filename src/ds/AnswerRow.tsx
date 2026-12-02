import type { ReactNode } from 'react'
import type { AnswerRowState } from './types'
import { KeyBadge } from './KeyBadge'
import { SpeakerButton } from './SpeakerButton'
import type { KeyStyle } from '../types/settings'
import { IconArrow, IconCheck, IconLock, IconX } from './icons'
import { ToneGlyph } from './ToneGlyph'

const STATE_CLASS: Record<AnswerRowState, string> = {
  default: '',
  selected: 'is-selected',
  correct: 'is-correct',
  wrong: 'is-wrong',
  locked: 'is-locked',
  dim: 'is-dim',
}

const STATE_LABEL: Partial<Record<AnswerRowState, { text: string; icon: ReactNode }>> = {
  selected: { text: 'Đã chọn', icon: <IconArrow /> },
  correct: { text: 'Đúng', icon: <IconCheck /> },
  wrong: { text: 'Sai', icon: <IconX /> },
  locked: { text: 'Đã khoá', icon: <IconLock /> },
}

export function AnswerRow({
  binding,
  keyStyle,
  state,
  mainText,
  pinyinText,
  subText,
  hanzi = false,
  tone,
  disabled,
  pressed,
  onSelect,
  speaker,
  compact,
  'data-testid': testId,
}: {
  binding: string
  keyStyle: KeyStyle
  state: AnswerRowState
  mainText: string
  pinyinText?: string
  subText?: string
  hanzi?: boolean
  tone?: 1 | 2 | 3 | 4 | 5
  disabled?: boolean
  pressed?: boolean
  onSelect: () => void
  speaker?: { label: string; audioUrl?: string; locked?: boolean }
  compact?: boolean
  'data-testid'?: string
}) {
  const stateCls = STATE_CLASS[state]
  const stateMeta = STATE_LABEL[state]
  const rowLocked = state === 'locked' || state === 'correct' || state === 'wrong' || state === 'dim'
  const btnDisabled = disabled || rowLocked

  return (
    <div
      className={`ans ${stateCls} ${compact ? 'compact' : ''}`}
      role="group"
      data-testid={testId ?? 'answer-row'}
    >
      <button
        type="button"
        className="ans-btn"
        onClick={onSelect}
        disabled={btnDisabled}
        aria-pressed={pressed ?? state === 'selected'}
        aria-disabled={btnDisabled}
      >
        <KeyBadge binding={binding} keyStyle={keyStyle} rowState={state} />
        <span className="a-main">
          {tone ? <ToneGlyph tone={tone} /> : null}
          <span className={`a-text ${hanzi ? 'hz' : ''}`} lang={hanzi ? 'zh-Hans' : 'zh-Latn-pinyin'}>
            {mainText}
          </span>
          {pinyinText ? (
            <span className="a-pinyin" lang="zh-Latn-pinyin">
              {pinyinText}
            </span>
          ) : null}
          {subText ? <span className="a-sub">{subText}</span> : null}
        </span>
        {stateMeta ? (
          <span className="a-state">
            {stateMeta.icon}
            {stateMeta.text}
          </span>
        ) : null}
      </button>
      {speaker ? (
        <SpeakerButton
          label={speaker.label}
          audioUrl={speaker.audioUrl}
          locked={speaker.locked ?? state === 'locked'}
        />
      ) : null}
    </div>
  )
}