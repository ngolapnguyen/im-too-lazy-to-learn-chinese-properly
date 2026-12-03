import { describe, expect, it } from 'vitest'
import wordsDoc from '../../data/curriculum/hsk30-l1-words.json'

type WordRow = { hanzi: string; pinyin: string; rawPinyin: string; meaningVi?: string }

const byHanzi = new Map(
  ((wordsDoc as { words: WordRow[] }).words ?? []).map((w) => [w.hanzi, w] as const),
)

function word(hanzi: string): WordRow {
  const w = byHanzi.get(hanzi)
  if (!w) throw new Error(`missing ${hanzi}`)
  return w
}

describe('HSK1 curriculum data fixes (task 1)', () => {
  it('fixes tone-sensitive readings and glosses', () => {
    expect(word('几').pinyin).toBe('jǐ')
    expect(word('个').pinyin).toBe('gè')
    expect(word('号').pinyin).toBe('hào')
    expect(word('三').pinyin).toBe('sān')
    expect(word('百').pinyin).toBe('bǎi')
    expect(word('年').pinyin).toBe('nián')
    expect(word('多少').pinyin).toBe('duōshao')
    expect(word('中国').pinyin).toBe('zhōngguó')
    expect(word('月').meaningVi).toMatch(/tháng/)
    expect(word('天').meaningVi).toMatch(/ngày/)
  })
})