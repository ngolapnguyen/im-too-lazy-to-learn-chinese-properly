import { describe, expect, it } from 'vitest'
import { splitPinyinTokens, tokenizePinyinCompact } from './pinyinTokenizer'
import { multiSyllableLayout } from './pinyinSlots'

describe('pinyinTokenizer', () => {
  it('splits compact syllables by tone digits', () => {
    expect(tokenizePinyinCompact('ni3hao3')).toEqual(['ni3', 'hao3'])
    expect(tokenizePinyinCompact('ni3hao')).toEqual(['ni3', 'hao'])
  })

  it('keeps spaced input', () => {
    expect(splitPinyinTokens('zhong1 guo2')).toEqual(['zhong1', 'guo2'])
  })

  it('lays out active syllable for 你好', () => {
    const a = multiSyllableLayout('ni3hao', 'ni3 hao3')
    expect(a.displayCount).toBe(2)
    expect(a.activeIndex).toBe(1)
    expect(a.tokens).toEqual(['ni3', 'hao'])
    const b = multiSyllableLayout('ni3hao3', 'ni3 hao3')
    expect(b.activeIndex).toBe(1)
  })
})