import { describe, expect, it } from 'vitest'
import { contrastRatioFromRgb, parseCssColor } from './contrast'

describe('contrast', () => {
  it('t-1 on bg-2 meets AA for body text', () => {
    const fg = parseCssColor('#F6F0E4')!
    const bg = parseCssColor('#1E1830')!
    expect(contrastRatioFromRgb(fg, bg)).toBeGreaterThanOrEqual(4.5)
  })
})