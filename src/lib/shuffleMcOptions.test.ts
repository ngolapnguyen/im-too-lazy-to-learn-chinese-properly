import { describe, expect, it } from 'vitest'
import { hsk1Chapters } from '../data/curriculum/generated/hsk1-bundle'
import { introChaptersRaw } from '../data/introChapters'
import type { NodeOption, PuzzleNode } from '../types/game'
import { correctBindingAfterShuffle, shuffleMcOptions } from './shuffleMcOptions'
import { mcShuffleSeed } from '../hooks/useShuffledMcOptions'

function mcNodes(nodes: PuzzleNode[]): PuzzleNode[] {
  return nodes.filter((n) => n.options?.some((o) => o.isCorrect))
}

const allMc = [
  ...introChaptersRaw.flatMap((c) => mcNodes(c.nodes)),
  ...hsk1Chapters.flatMap((c) => mcNodes(c.nodes)),
]

describe('shuffleMcOptions', () => {
  it('reassigns keys 1–4 and preserves one correct option', () => {
    const base: NodeOption[] = [
      { keyBinding: '1', label: 'a', isCorrect: true },
      { keyBinding: '2', label: 'b', isCorrect: false },
      { keyBinding: '3', label: 'c', isCorrect: false },
      { keyBinding: '4', label: 'd', isCorrect: false },
    ]
    const out = shuffleMcOptions(base, 'test-seed')
    expect(out.map((o) => o.keyBinding).sort().join()).toBe('1,2,3,4')
    expect(out.filter((o) => o.isCorrect)).toHaveLength(1)
  })

  it('no MC node keeps correct answer on the same key across 20 attempt seeds', () => {
    for (const node of allMc) {
      const bindings = new Set<string>()
      for (let attempt = 0; attempt < 20; attempt++) {
        const shuffled = shuffleMcOptions(node.options!, mcShuffleSeed(node.id, attempt))
        const bind = correctBindingAfterShuffle(shuffled)
        expect(bind, node.id).toBeTruthy()
        bindings.add(bind!)
      }
      expect(bindings.size, `${node.id} correct index frozen`).toBeGreaterThan(1)
    }
  })
})