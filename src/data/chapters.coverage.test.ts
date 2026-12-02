import { describe, expect, it } from 'vitest'
import type { NodeType } from '../types/game'
import { chaptersRaw } from './chapters'

const ALL: NodeType[] = [
  'AUDIO_MINIMAL_PAIR',
  'STRICT_PINYIN_TYPING',
  'RADICAL_CRAFTING',
  'VISUAL_DISCRIMINATION',
  'TONE_SPEAKING_CHECK',
  'CLOZE_CONTEXT_TYPING',
  'TOKEN_REORDER',
  'SYNTAX_BUG_HUNT',
]

describe('chapter data coverage', () => {
  it('chapters 1–2 include every node type with payload', () => {
    for (const ch of chaptersRaw) {
      const types = new Set(ch.nodes.map((n) => n.type))
      for (const t of ALL) {
        expect(types.has(t), `${ch.id} missing ${t}`).toBe(true)
      }
    }
    const cloze = chaptersRaw.flatMap((c) => c.nodes.filter((n) => n.cloze))
    const tokens = chaptersRaw.flatMap((c) => c.nodes.filter((n) => n.tokens))
    const tone = chaptersRaw.flatMap((c) => c.nodes.filter((n) => n.toneSpeaking))
    const syntax = chaptersRaw.flatMap((c) => c.nodes.filter((n) => n.syntax))
    expect(cloze.length).toBeGreaterThanOrEqual(2)
    expect(tokens.length).toBeGreaterThanOrEqual(2)
    expect(tone.length).toBeGreaterThanOrEqual(2)
    expect(syntax.length).toBeGreaterThanOrEqual(2)
  })

  it('visual nodes use four 1–4 tiles', () => {
    for (const n of chaptersRaw.flatMap((c) => c.nodes).filter((x) => x.type === 'VISUAL_DISCRIMINATION')) {
      expect(n.options?.length).toBe(4)
      expect(n.options?.map((o) => o.keyBinding).sort()).toEqual(['1', '2', '3', '4'])
    }
  })
})