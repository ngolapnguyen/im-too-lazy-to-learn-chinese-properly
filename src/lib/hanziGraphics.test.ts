import { describe, expect, it } from 'vitest'
import { medianPolylineToPath, parseGraphicsLine, polylineLength } from './hanziGraphics'
import bundle from '../data/hanzi/strokes-bundle.json'

describe('hanziGraphics', () => {
  it('parses graphics.txt line', () => {
    const row = parseGraphicsLine(
      '{"character":"木","strokes":["M 0 0"],"medians":[[[1,2],[3,4]]]}',
    )
    expect(row?.character).toBe('木')
    expect(row?.strokes).toHaveLength(1)
  })

  it('builds median path', () => {
    expect(medianPolylineToPath([[10, 20], [30, 40]])).toBe('M 10 20 L 30 40')
    expect(polylineLength([[0, 0], [3, 4]])).toBe(5)
  })

  it('bundle has 木 with 4 strokes', () => {
    const rec = (bundle as { strokes: Record<string, { strokes: string[] }> }).strokes['木']
    expect(rec?.strokes).toHaveLength(4)
  })
})