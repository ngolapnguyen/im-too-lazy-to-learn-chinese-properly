import { describe, expect, it } from 'vitest'
import { assertLayoutDisjoint, boxesOverlap } from './layoutProbe'

describe('layoutProbe', () => {
  it('detects overlap', () => {
    expect(boxesOverlap({ id: 'a', x: 0, y: 0, w: 10, h: 10 }, { id: 'b', x: 5, y: 5, w: 10, h: 10 })).toBe(true)
    expect(boxesOverlap({ id: 'a', x: 0, y: 0, w: 10, h: 10 }, { id: 'b', x: 10, y: 0, w: 10, h: 10 })).toBe(false)
  })

  it('assertLayoutDisjoint', () => {
    const boxes = [
      { id: 'stage', x: 0, y: 0, w: 100, h: 200 },
      { id: 'input', x: 0, y: 210, w: 100, h: 50 },
    ]
    expect(assertLayoutDisjoint(boxes, [['stage', 'input']])).toEqual([])
  })
})