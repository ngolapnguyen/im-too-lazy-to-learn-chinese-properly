import type { NodeType } from '../../types/game'

export const NODE_ICON: Record<NodeType, string> = {
  AUDIO_MINIMAL_PAIR: 'ear',
  STRICT_PINYIN_TYPING: 'keyboard',
  RADICAL_CRAFTING: 'puzzle',
  VISUAL_DISCRIMINATION: 'eye',
  TONE_SPEAKING_CHECK: 'mic',
  CLOZE_CONTEXT_TYPING: 'cloze',
  TOKEN_REORDER: 'reorder',
  SYNTAX_BUG_HUNT: 'bug',
}

export const NODE_VN: Record<NodeType, string> = {
  AUDIO_MINIMAL_PAIR: 'Nghe phân biệt',
  STRICT_PINYIN_TYPING: 'Gõ pinyin',
  RADICAL_CRAFTING: 'Ghép bộ thủ',
  VISUAL_DISCRIMINATION: 'Nhận mặt chữ',
  TONE_SPEAKING_CHECK: 'Luyện nói',
  CLOZE_CONTEXT_TYPING: 'Điền chỗ trống',
  TOKEN_REORDER: 'Sắp xếp câu',
  SYNTAX_BUG_HUNT: 'Bắt lỗi ngữ pháp',
}