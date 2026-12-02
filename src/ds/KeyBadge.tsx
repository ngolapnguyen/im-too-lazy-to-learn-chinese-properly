import type { AnswerRowState } from './types'
import { KEY_LETTERS } from './types'
import type { KeyStyle } from '../types/settings'

export function KeyBadge({
  binding,
  keyStyle,
  rowState = 'default',
  className = '',
}: {
  binding: string
  keyStyle: KeyStyle
  rowState?: AnswerRowState
  className?: string
}) {
  const letter = KEY_LETTERS[binding]
  const showNum = keyStyle === 'num' || keyStyle === 'both'
  const showLetter = (keyStyle === 'hjkl' || keyStyle === 'both') && !!letter
  const main = showLetter && !showNum ? letter : binding.toUpperCase()

  return (
    <span className={`key ${className}`} data-row-state={rowState} aria-hidden>
      {main}
      {showNum && showLetter && letter ? <i>{letter}</i> : null}
    </span>
  )
}