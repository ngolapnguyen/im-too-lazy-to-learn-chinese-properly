import type { KeymapContext, KeymapContextDoc, KeyVerb } from './types'

/** Redesigned keymap: one physical key → one verb per context (no overlaps). */
export const KEYMAP_CATALOG: KeymapContextDoc[] = [
  {
    id: 'menu',
    titleVi: 'Menu chính',
    bindings: [
      { verb: 'menu.move-up', keys: ['ArrowUp'], labelVi: 'Mục trước' },
      { verb: 'menu.move-down', keys: ['ArrowDown'], labelVi: 'Mục sau' },
      { verb: 'menu.confirm', keys: ['Enter'], labelVi: 'Chọn mục' },
      { verb: 'menu.settings', keys: ['s', 'S'], labelVi: 'Cài đặt' },
      { verb: 'menu.review-today', keys: ['y', 'Y'], labelVi: 'Review hôm nay' },
      { verb: 'menu.help', keys: ['?', '/'], labelVi: 'Bảng phím' },
    ],
  },
  {
    id: 'settings',
    titleVi: 'Màn hình cài đặt',
    bindings: [
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Về menu' },
      { verb: 'slide.confirm-next', keys: ['Enter'], labelVi: 'Xong' },
    ],
  },
  {
    id: 'chapter-select',
    titleVi: 'Bản đồ chương',
    bindings: [
      { verb: 'menu.move-up', keys: ['ArrowUp'], labelVi: 'Chương trước' },
      { verb: 'menu.move-down', keys: ['ArrowDown'], labelVi: 'Chương sau' },
      { verb: 'map.focus', keys: ['ArrowLeft', 'ArrowRight', '1', '2', '3', '4', '5'], labelVi: 'Chọn nút ải' },
      { verb: 'map.confirm', keys: ['Enter'], labelVi: 'Vào ải / bài' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Menu' },
    ],
  },
  {
    id: 'lesson.slide',
    titleVi: 'Bài học (khung trang)',
    bindings: [
      { verb: 'slide.prev', keys: ['[', 'PageUp'], labelVi: 'Slide trước' },
      { verb: 'slide.next', keys: [']', 'PageDown'], labelVi: 'Slide sau' },
      { verb: 'slide.confirm-next', keys: ['Enter'], labelVi: 'Tiếp / vào ải (khi xong phần con)' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Bản đồ' },
    ],
  },
  {
    id: 'lesson.concept-deck',
    titleVi: 'Thẻ ý (concept deck)',
    bindings: [
      { verb: 'deck.card-prev', keys: ['ArrowLeft'], labelVi: 'Thẻ trước' },
      { verb: 'deck.card-next', keys: ['ArrowRight'], labelVi: 'Thẻ sau' },
      { verb: 'deck.confirm', keys: ['Enter'], labelVi: 'Thẻ tiếp / xong deck' },
    ],
  },
  {
    id: 'lesson.radical-deck',
    titleVi: 'Flashcard bộ thủ',
    bindings: [
      { verb: 'deck.card-prev', keys: ['ArrowLeft'], labelVi: 'Bộ trước' },
      { verb: 'deck.card-next', keys: ['ArrowRight', 'Enter'], labelVi: 'Bộ sau / xong quiz' },
      { verb: 'deck.pick-answer', keys: ['1', '2', '3', '4'], labelVi: 'Chọn đáp án quiz' },
    ],
  },
  {
    id: 'lesson.stroke',
    titleVi: 'Thứ tự nét',
    bindings: [
      { verb: 'stroke.replay', keys: ['r', 'R'], labelVi: 'Phát lại animation nét' },
      { verb: 'stroke.play-pause', keys: [' '], labelVi: 'Tạm dừng / chạy' },
      { verb: 'stroke.step-back', keys: [','], labelVi: 'Lùi một nét' },
      { verb: 'stroke.step-fwd', keys: ['.'], labelVi: 'Tiến một nét' },
    ],
  },
  {
    id: 'lesson.tone-chart',
    titleVi: 'Biểu đồ thanh',
    bindings: [{ verb: 'tone.preview', keys: ['1', '2', '3', '4', '5'], labelVi: 'Nghe mẫu thanh' }],
  },
  {
    id: 'lesson.vocab-deck',
    titleVi: 'Từ vựng (flashcard)',
    bindings: [
      { verb: 'deck.card-prev', keys: ['ArrowLeft'], labelVi: 'Từ trước' },
      { verb: 'deck.card-next', keys: ['ArrowRight', 'Enter'], labelVi: 'Từ sau' },
    ],
  },
  {
    id: 'tutorial',
    titleVi: 'Hướng dẫn / bảng phím',
    bindings: [
      { verb: 'slide.prev', keys: ['ArrowLeft', '[', 'PageUp'], labelVi: 'Trang trước' },
      { verb: 'slide.next', keys: ['ArrowRight', ']', 'PageDown'], labelVi: 'Trang sau' },
      { verb: 'slide.confirm-next', keys: ['Enter'], labelVi: 'Trang sau / bắt đầu' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Bỏ qua → bài học' },
    ],
  },
  {
    id: 'playing.quiz',
    titleVi: 'Ải / boss',
    bindings: [
      { verb: 'deck.pick-answer', keys: ['1', '2', '3', '4', 'h', 'j', 'k', 'l', 'q', 'w', 'e', 'a', 's', 'd', 'z', 'x', 'c'], labelVi: 'Chọn đáp án' },
      { verb: 'quiz.confirm', keys: ['Enter'], labelVi: 'Nộp đáp án hoặc tiếp nút (sau chấm)' },
      { verb: 'audio.replay-prompt', keys: [' '], labelVi: 'Nghe lại câu hỏi' },
      { verb: 'quiz.explain', keys: ['Tab'], labelVi: 'Giải thích' },
      { verb: 'quiz.backspace', keys: ['Backspace'], labelVi: 'Hoàn tác token (sắp xếp câu)' },
      { verb: 'pause.toggle', keys: ['p', 'P'], labelVi: 'Tạm dừng' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Tạm dừng' },
    ],
  },
  {
    id: 'playing.paused',
    titleVi: 'Menu tạm dừng',
    bindings: [
      { verb: 'pause.menu-up', keys: ['ArrowUp'], labelVi: 'Mục trước' },
      { verb: 'pause.menu-down', keys: ['ArrowDown'], labelVi: 'Mục sau' },
      { verb: 'pause.menu-confirm', keys: ['Enter'], labelVi: 'Chọn' },
      { verb: 'pause.resume', keys: ['Escape', 'p', 'P'], labelVi: 'Tiếp tục' },
      { verb: 'pause.map', keys: ['m', 'M'], labelVi: 'Về bản đồ' },
      { verb: 'pause.settings', keys: ['s', 'S'], labelVi: 'Cài đặt' },
      { verb: 'pause.restart-node', keys: ['n', 'N'], labelVi: 'Chơi lại node' },
    ],
  },
  {
    id: 'playing.review',
    titleVi: 'Xem lại câu',
    bindings: [
      { verb: 'review.prev-card', keys: ['ArrowLeft'], labelVi: 'Thẻ trước' },
      { verb: 'review.next-card', keys: ['ArrowRight'], labelVi: 'Thẻ sau' },
      { verb: 'review.exit', keys: ['Escape'], labelVi: 'Thoát xem lại' },
    ],
  },
  {
    id: 'chapter-results',
    titleVi: 'Kết quả chương',
    bindings: [
      { verb: 'slide.confirm-next', keys: ['Enter'], labelVi: 'Về bản đồ' },
      { verb: 'chapter.replay', keys: ['n', 'N'], labelVi: 'Chơi lại chương' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Về bản đồ' },
    ],
  },
  {
    id: 'chapter-clear',
    titleVi: 'Hoàn thành chương',
    bindings: [
      { verb: 'slide.confirm-next', keys: ['Enter'], labelVi: 'Chọn chương' },
      { verb: 'back.one-level', keys: ['Escape'], labelVi: 'Menu chính' },
    ],
  },
]

export function bindingsByContext(id: KeymapContext): KeymapContextDoc | undefined {
  return KEYMAP_CATALOG.find((c) => c.id === id)
}

/** Map each key → single verb inside one context (throws in tests if ambiguous). */
export function keyToVerbInContext(ctx: KeymapContext): Map<string, KeyVerb> {
  const doc = bindingsByContext(ctx)
  const map = new Map<string, KeyVerb>()
  if (!doc) return map
  for (const b of doc.bindings) {
    for (const key of b.keys) {
      const norm = key.length === 1 ? key.toLowerCase() : key
      const prev = map.get(norm)
      if (prev && prev !== b.verb) {
        throw new Error(`keymap conflict in ${ctx}: key ${key} → ${prev} and ${b.verb}`)
      }
      map.set(norm, b.verb)
    }
  }
  return map
}

export function validateFullKeymap(): string[] {
  const errors: string[] = []
  for (const doc of KEYMAP_CATALOG) {
    const seen = new Map<string, KeyVerb>()
    for (const b of doc.bindings) {
      for (const key of b.keys) {
        const norm = key.length === 1 ? key.toLowerCase() : key
        const prev = seen.get(norm)
        if (prev && prev !== b.verb) {
          errors.push(`${doc.id}: "${norm}" bound to both ${prev} and ${b.verb}`)
        } else if (prev === b.verb) {
          continue
        } else {
          seen.set(norm, b.verb)
        }
      }
    }
  }
  // playing.quiz: Enter on both confirm and advance is same verb family — split in runtime, one key two phases
  return errors
}

export function hintLinesForContext(ctx: KeymapContext): string[] {
  const doc = bindingsByContext(ctx)
  if (!doc) return []
  const out: string[] = []
  for (const b of doc.bindings) {
    const keys = b.keys.map((k) => (k === ' ' ? 'Space' : k)).join(' / ')
    out.push(`${keys} — ${b.labelVi}`)
  }
  return out
}