import { describe, expect, it } from 'vitest'
import {
  applyToneMark,
  comparePinyinInput,
  formatCompareMessageVi,
  parsePinyinInput,
  renderMarkedPinyin,
} from './pinyinParser'

describe('pinyinParser', () => {
  it('maps v to ü', () => {
    expect(renderMarkedPinyin('nv3')).toBe('nǚ')
    expect(renderMarkedPinyin('lv4')).toBe('lǜ')
  })

  it('keeps u after j/q/x/y', () => {
    expect(renderMarkedPinyin('ju1')).toBe('jū')
    expect(renderMarkedPinyin('qu4')).toBe('qù')
    expect(renderMarkedPinyin('xue2')).toBe('xué')
    expect(renderMarkedPinyin('yu3')).toBe('yǔ')
  })

  it('places tone on a/o/e priority', () => {
    expect(applyToneMark('ma', 1)).toBe('mā')
    expect(applyToneMark('hao', 3)).toBe('hǎo')
    expect(applyToneMark('xue', 2)).toBe('xué')
  })

  it('iu and ui rules', () => {
    expect(applyToneMark('liu', 2)).toBe('liú')
    expect(applyToneMark('dui', 4)).toBe('duì')
  })

  it('multi-syllable live render', () => {
    expect(renderMarkedPinyin('ni3 hao3')).toBe('nǐ hǎo')
  })

  it('neutral tone 5', () => {
    expect(renderMarkedPinyin('ma5')).toBe('ma')
    expect(parsePinyinInput('ma5')[0]?.tone).toBe(5)
  })

  it('compares tone mismatch with vi message', () => {
    const result = comparePinyinInput('xue1 xi1', {
      rawPinyin: 'xue2 xi2',
      pinyin: 'xué xí',
    })
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.kind).toBe('tone_mismatch')
      const msg = formatCompareMessageVi(result)
      expect(msg).toContain('Thanh 1')
      expect(msg).toContain('Thanh 2')
      expect(msg).toContain('xué')
    }
  })

  it('compares syllable mismatch', () => {
    const result = comparePinyinInput('shi4', { rawPinyin: 'si4' })
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.kind).toBe('syllable_mismatch')
  })

  it('accepts correct input', () => {
    const result = comparePinyinInput('ni3 hao3', { rawPinyin: 'ni3 hao3' })
    expect(result.ok).toBe(true)
  })

  it('tokenizes concatenated multi-syllable input', () => {
    expect(renderMarkedPinyin('ni3hao')).toBe('nǐ hao')
    expect(renderMarkedPinyin('ni3hao3')).toBe('nǐ hǎo')
    const result = comparePinyinInput('ni3hao3', { rawPinyin: 'ni3 hao3' })
    expect(result.ok).toBe(true)
  })
})