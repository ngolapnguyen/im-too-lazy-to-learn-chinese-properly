/**
 * Extract Make Me a Hanzi graphics.txt rows into src/data/hanzi/strokes-bundle.json
 * Source: https://github.com/skishore/makemeahanzi (ARPHIC — see SOURCES)
 */
import { createReadStream, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import wordsDoc from '../data/curriculum/hsk30-l1-words.json' with { type: 'json' }
import { parseGraphicsLine, type HanziGraphicsRecord } from '../src/lib/hanziGraphics.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cachePath = join(root, 'data/hanzi/cache/graphics.txt')
const outPath = join(root, 'src/data/hanzi/strokes-bundle.json')

const LESSON_CHARS = ['一', '丨', '丿', '丶', '乛', '木', '十', '人', '水', '永', '明', '休']

/** Intro radical deck + common variants */
const RADICAL_CHARS = [
  '人',
  '木',
  '日',
  '月',
  '水',
  '火',
  '土',
  '女',
  '子',
  '口',
  '目',
  '手',
  '心',
  '竹',
  '糸',
  '纟',
  '言',
  '讠',
  '金',
  '钅',
  '足',
  '⻊',
  '马',
  '馬',
  '车',
  '車',
]

function wantedSet(): Set<string> {
  const s = new Set([...LESSON_CHARS, ...RADICAL_CHARS])
  for (const w of (wordsDoc as { words: { hanzi: string }[] }).words) {
    if ([...w.hanzi].length === 1) s.add(w.hanzi)
  }
  return s
}

async function main() {
  if (!existsSync(cachePath)) {
    console.error(`Missing ${cachePath}. Run: curl -fsSL -o ${cachePath} https://raw.githubusercontent.com/skishore/makemeahanzi/master/graphics.txt`)
    process.exit(1)
  }
  const want = wantedSet()
  const out: Record<string, HanziGraphicsRecord> = {}
  const rl = createInterface({ input: createReadStream(cachePath, { encoding: 'utf8' }), crlfDelay: Infinity })
  for await (const line of rl) {
    const row = parseGraphicsLine(line)
    if (!row || !want.has(row.character)) continue
    out[row.character] = row
    if (Object.keys(out).length === want.size) break
  }
  const missing = [...want].filter((c) => !out[c])
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(
    outPath,
    JSON.stringify({ meta: { source: 'makemeahanzi/graphics.txt', count: Object.keys(out).length, missing }, strokes: out }, null, 0),
  )
  console.log(JSON.stringify({ written: outPath, count: Object.keys(out).length, missing }, null, 2))
  if (missing.length) process.exitCode = 1
}

void main()