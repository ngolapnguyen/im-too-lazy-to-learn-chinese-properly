type LexWord = {
  hanzi: string
  pinyin: string
  rawPinyin: string
  meaningVi: string
}

let wordsByHanzi: Map<string, LexWord> | null = null
let loadPromise: Promise<Map<string, LexWord>> | null = null

export async function loadHskLexiconMap(): Promise<Map<string, LexWord>> {
  if (wordsByHanzi) return wordsByHanzi
  if (!loadPromise) {
    loadPromise = import('../../data/curriculum/hsk30-l1-words.json').then((mod) => {
      const words = (mod.default as { words: LexWord[] }).words
      wordsByHanzi = new Map(words.map((w) => [w.hanzi, w]))
      return wordsByHanzi
    })
  }
  return loadPromise
}

export function lookupHskWord(hanzi: string): LexWord | undefined {
  return wordsByHanzi?.get(hanzi)
}