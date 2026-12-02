import type { NodeType } from '../types/game'
import {
  IconArrow,
  IconCheck,
  IconLock,
  IconSpeaker,
  IconX,
} from '../ds/icons'

export const NODE_LABEL_VI: Record<NodeType, string> = {
  AUDIO_MINIMAL_PAIR: 'Nghe phân biệt',
  STRICT_PINYIN_TYPING: 'Gõ pinyin',
  RADICAL_CRAFTING: 'Ghép bộ thủ',
  VISUAL_DISCRIMINATION: 'Nhận mặt chữ',
  TONE_SPEAKING_CHECK: 'Luyện nói',
  CLOZE_CONTEXT_TYPING: 'Điền chỗ trống',
  TOKEN_REORDER: 'Sắp xếp câu',
  SYNTAX_BUG_HUNT: 'Bắt lỗi ngữ pháp',
}

export function nodeTypeLabel(type: NodeType): string {
  return NODE_LABEL_VI[type] ?? type.replace(/_/g, ' ')
}

/** Decorative chip icon per node type (stroke icons). */
export function NodeTypeIcon({ type }: { type: NodeType }) {
  const common = { width: 16, height: 16, fill: 'none' as const, stroke: 'currentColor', strokeWidth: 3 }
  switch (type) {
    case 'AUDIO_MINIMAL_PAIR':
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden>
          <path d="M7 10a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 1" />
        </svg>
      )
    case 'STRICT_PINYIN_TYPING':
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden>
          <rect x="2" y="6" width="20" height="12" strokeWidth={2.5} />
          <path d="M6 10h2M11 10h2M16 10h2M7 14h10" strokeWidth={2.5} />
        </svg>
      )
    case 'TONE_SPEAKING_CHECK':
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden>
          <rect x="9" y="3" width="6" height="11" fill="currentColor" strokeWidth={2} />
          <path d="M5 11v2a7 7 0 0014 0v-2M12 20v2" />
        </svg>
      )
    case 'SYNTAX_BUG_HUNT':
      return (
        <svg viewBox="0 0 24 24" {...common} aria-hidden>
          <rect x="7" y="8" width="10" height="12" fill="currentColor" strokeWidth={2} />
          <path d="M9 8V5l-2-2M15 8V5l2-2M3 12h4M17 12h4" strokeWidth={2.5} />
        </svg>
      )
    default:
      return <IconSpeaker className="" />
  }
}

export { IconArrow, IconCheck, IconLock, IconX }