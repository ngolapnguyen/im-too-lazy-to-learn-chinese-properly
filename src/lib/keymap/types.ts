/** Single source of truth: which screen/sub-focus owns the keyboard. */
export type KeymapContext =
  | 'menu'
  | 'settings'
  | 'chapter-select'
  | 'lesson.slide'
  | 'lesson.concept-deck'
  | 'lesson.radical-deck'
  | 'lesson.stroke'
  | 'lesson.tone-chart'
  | 'lesson.vocab-deck'
  | 'lesson.warmup'
  | 'playing.quiz'
  | 'playing.paused'
  | 'playing.review'
  | 'tutorial'
  | 'chapter-results'
  | 'chapter-clear'

/** One verb per key per context — used for docs, validation, and hints. */
export type KeyVerb =
  | 'menu.move-up'
  | 'menu.move-down'
  | 'menu.confirm'
  | 'menu.settings'
  | 'menu.help'
  | 'menu.review-today'
  | 'back.one-level'
  | 'slide.prev'
  | 'slide.next'
  | 'slide.confirm-next'
  | 'deck.card-prev'
  | 'deck.card-next'
  | 'deck.confirm'
  | 'deck.pick-answer'
  | 'audio.play-focused'
  | 'audio.replay-prompt'
  | 'stroke.replay'
  | 'stroke.play-pause'
  | 'stroke.step-back'
  | 'stroke.step-fwd'
  | 'tone.preview'
  | 'map.focus'
  | 'map.confirm'
  | 'quiz.type'
  | 'quiz.confirm'
  | 'quiz.pick'
  | 'quiz.explain'
  | 'pause.toggle'
  | 'pause.menu-up'
  | 'pause.menu-down'
  | 'pause.menu-confirm'
  | 'pause.resume'
  | 'pause.map'
  | 'pause.settings'
  | 'pause.restart-node'
  | 'quiz.backspace'
  | 'chapter.replay'
  | 'review.prev-card'
  | 'review.next-card'
  | 'review.exit'
  | 'node.advance'
  | 'node.reset-dev'

export type KeymapBinding = {
  verb: KeyVerb
  keys: string[]
  labelVi: string
}

export type KeymapContextDoc = {
  id: KeymapContext
  titleVi: string
  bindings: KeymapBinding[]
}