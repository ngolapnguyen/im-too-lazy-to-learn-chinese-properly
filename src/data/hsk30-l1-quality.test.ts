import { describe, expect, it } from 'vitest'
import catalog from '../../scripts/.audio-catalog.json'
import wordsDoc from '../../data/curriculum/hsk30-l1-words.json'
import { makeAudioEntryId } from '../lib/audioId'

type WordRow = { hanzi: string; pinyin: string; rawPinyin: string; meaningVi?: string }

const words = (wordsDoc as { words: WordRow[] }).words
const catalogIds = new Set(
  ((catalog as { entries: { id: string }[] }).entries ?? []).map((e) => e.id),
)

describe('HSK 3.0 Level 1 lexicon quality', () => {
  it('all 506 words have Vietnamese meaning (no EN placeholder)', () => {
    expect(words).toHaveLength(506)
    for (const w of words) {
      expect(w.meaningVi?.trim(), w.hanzi).toBeTruthy()
      expect(w.meaningVi).not.toMatch(/\[xem EN\]/i)
    }
  })

  it('each L1 word has catalog clips (word + male)', () => {
    for (const w of words) {
      const id = makeAudioEntryId(w.hanzi, w.rawPinyin)
      expect(catalogIds.has(id), `${w.hanzi} female`).toBe(true)
      expect(catalogIds.has(`${id}__male`), `${w.hanzi} male`).toBe(true)
    }
  })
})