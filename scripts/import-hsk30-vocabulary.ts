/**
 * Download MIT Complete HSK Vocabulary exclusive wordlist for HSK 3.0 level N.
 * Usage: npx tsx scripts/import-hsk30-vocabulary.ts 1
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const LEVEL = Number(process.argv[2] ?? '1')
if (!Number.isFinite(LEVEL) || LEVEL < 1 || LEVEL > 9) {
  console.error('Level must be 1–9 (3.0 lists 1–7 in dataset; 8–9 use level 7 superset later)')
  process.exit(1)
}

const DATA_LEVEL = Math.min(LEVEL, 7)
const URL = `https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/wordlists/exclusive/new/${DATA_LEVEL}.json`

type RawEntry = {
  simplified: string
  radical?: string
  pos?: string[]
  forms?: {
    traditional?: string
    transcriptions?: { pinyin?: string; numeric?: string }
    meanings?: string[]
  }[]
}

export type HskWordRecord = {
  hanzi: string
  traditional: string
  pinyin: string
  rawPinyin: string
  english: string
  pos: string[]
  radical: string
  frequency?: number
  hskLevel: number
  meaningVi?: string
  meaningViSource?: 'cedict' | 'llm' | 'pending' | 'manual' | 'hanzi-sv' | 'cvdict' | 'agent-draft'
  hanViet?: string
  hanVietSource?: 'hanzi-sv' | 'hanviet-compose' | 'none'
  showHanViet?: boolean
  mnemonic?: string
  strokeHint?: string
  radicals?: string[]
  matchConfidence?: 'high' | 'low'
  exampleHanzi?: string
  examplePinyin?: string
  exampleVi?: string
}

async function main() {
  const res = await fetch(URL)
  if (!res.ok) throw new Error(`Fetch failed ${res.status} ${URL}`)
  const raw = (await res.json()) as RawEntry[]
  const words: HskWordRecord[] = raw.map((e) => {
    const form = e.forms?.[0]
    const tr = form?.transcriptions
    const numeric = (tr?.numeric ?? '').trim()
    const pinyin = (tr?.pinyin ?? numeric).trim()
    const english = (form?.meanings?.[0] ?? '').trim()
    return {
      hanzi: e.simplified,
      traditional: form?.traditional ?? e.simplified,
      pinyin,
      rawPinyin: numeric.replace(/\s+/g, ' '),
      english,
      pos: e.pos ?? [],
      radical: e.radical ?? '',
      hskLevel: LEVEL,
      meaningViSource: 'pending' as const,
    }
  })

  const outDir = resolve(process.cwd(), 'data/curriculum')
  mkdirSync(outDir, { recursive: true })
  const outPath = resolve(outDir, `hsk30-l${LEVEL}-words.json`)
  writeFileSync(
    outPath,
    JSON.stringify(
      {
        meta: {
          source: 'drkameleon/complete-hsk-vocabulary',
          license: 'MIT',
          url: URL,
          level: LEVEL,
          count: words.length,
          importedAt: new Date().toISOString(),
        },
        words,
      },
      null,
      2,
    ),
  )
  console.log(`Wrote ${words.length} words → ${outPath}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})