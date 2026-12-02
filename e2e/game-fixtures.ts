import type { NodeType } from '../src/types/game'

/** ch1-zh-z-tones node indices (must match src/data/chapters.ts order) */
export const CH1_NODE_INDEX: Record<string, number> = {
  'ch1-n01': 0,
  'ch1-n03': 2,
  'ch1-n07': 7,
  'ch1-n08': 8,
  'ch1-n06b': 6,
  'ch1-n09b': 10,
  'ch1-n10b': 12,
  'ch1-n11b': 14,
  'ch1-boss-1': 16,
}

export function chapterNodeIndex(_chapterId: string, nodeId: string): number {
  const i = CH1_NODE_INDEX[nodeId]
  if (i === undefined) throw new Error(`unknown fixture node ${nodeId}`)
  return i
}

export const CH1_LAYOUT_NODES: { type: NodeType; nodeId: string }[] = [
  { type: 'AUDIO_MINIMAL_PAIR', nodeId: 'ch1-n01' },
  { type: 'STRICT_PINYIN_TYPING', nodeId: 'ch1-n03' },
  { type: 'RADICAL_CRAFTING', nodeId: 'ch1-n07' },
  { type: 'VISUAL_DISCRIMINATION', nodeId: 'ch1-n08' },
  { type: 'TONE_SPEAKING_CHECK', nodeId: 'ch1-n09b' },
  { type: 'CLOZE_CONTEXT_TYPING', nodeId: 'ch1-n06b' },
  { type: 'TOKEN_REORDER', nodeId: 'ch1-n10b' },
  { type: 'SYNTAX_BUG_HUNT', nodeId: 'ch1-n11b' },
]