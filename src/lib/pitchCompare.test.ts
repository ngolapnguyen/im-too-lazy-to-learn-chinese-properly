import { describe, expect, it } from 'vitest'
import { comparePitchSimilarity, sampleToneEnvelope } from './pitchCompare'

describe('pitchCompare', () => {
  it('scores identical reference envelope highly', () => {
    const ref = sampleToneEnvelope(3, 8)
    expect(comparePitchSimilarity(ref, 3)).toBeGreaterThanOrEqual(90)
  })

  it('scores flat line lower than tone 3 reference', () => {
    const flat: [number, number][] = Array.from({ length: 8 }, (_, i) => [i / 7, 3])
    expect(comparePitchSimilarity(flat, 3)).toBeLessThan(comparePitchSimilarity(sampleToneEnvelope(3), 3))
  })
})