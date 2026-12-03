import { describe, expect, it } from 'vitest'
import { createRng } from './rng'

describe('game sim rng', () => {
  it('same seed is deterministic', () => {
    const a = createRng(42)
    const b = createRng(42)
    const pick = (r: ReturnType<typeof createRng>) => [r.next(), r.next(), r.int(10)]
    expect(pick(a)).toEqual(pick(b))
  })
})