import type { NodeType } from '../src/types/game'

/** ch1-zh-z-tones node indices (must match CHAPTER_NODE_ORDER in src/data/nodeConcepts.ts) */
export const CH1_NODE_INDEX: Record<string, number> = {
  'ch1-n09': 0,
  'ch1-n03': 1,
  'ch1-n09b': 2,
  'ch1-n01': 3,
  'ch1-n02': 4,
  'ch1-n05': 5,
  'ch1-n12': 6,
  'ch1-n06': 7,
  'ch1-n04': 8,
  'ch1-n07': 9,
  'ch1-n08': 10,
  'ch1-n06b': 11,
  'ch1-n10': 12,
  'ch1-n10b': 13,
  'ch1-n11': 14,
  'ch1-n11b': 15,
  'ch1-boss-1': 16,
  'ch1-boss-2': 17,
  'ch1-boss-3': 18,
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