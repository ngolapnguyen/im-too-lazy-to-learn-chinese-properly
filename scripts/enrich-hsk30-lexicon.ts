/**
 * Enrich HSK word list: Việt + Hán-Việt from free datasets (no LLM).
 * Usage: npx tsx scripts/enrich-hsk30-lexicon.ts 1
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { resolve } from 'node:path'
import { Converter } from 'opencc-js'
import type { HskWordRecord } from './import-hsk30-vocabulary'

const LEVEL = Number(process.argv[2] ?? '1')
const CACHE = resolve(process.cwd(), 'data/curriculum/cache')
const OUT = resolve(process.cwd(), `data/curriculum/hsk30-l${LEVEL}-words.json`)
const REVIEW = resolve(process.cwd(), 'docs/curriculum/REVIEW.md')

mkdirSync(CACHE, { recursive: true })

type CharEntry = {
  hanzi: string
  sinoViet: string
  meaningVi: string
  mnemonic?: string
  strokeHint?: string
  radicals?: string[]
}

type MeaningViSource = HskWordRecord['meaningViSource'] | 'hanzi-sv' | 'cvdict' | 'agent-draft'
type HanVietSource = 'hanzi-sv' | 'hanviet-compose' | 'none'

export type EnrichedHskWord = HskWordRecord & {
  meaningVi: string
  meaningViSource: MeaningViSource
  hanViet?: string
  hanVietSource?: HanVietSource
  showHanViet?: boolean
  mnemonic?: string
  strokeHint?: string
  radicals?: string[]
  matchConfidence?: 'high' | 'low'
  exampleHanzi?: string
  examplePinyin?: string
  exampleVi?: string
}

const s2t = Converter({ from: 'cn', to: 'tw' })

function normNumericPinyin(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[üǖ]/g, 'v')
    .replace(/\s+/g, ' ')
}

function tokenizeEnglish(en: string): string[] {
  return en
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2)
}

function looksLikeEnglishInVi(text: string): boolean {
  return (
    /\b(the|and|of|to|for|with|you|your|this|that|from)\b/i.test(text) ||
    /[A-Za-z]{4,}/.test(text)
  )
}

async function download(url: string, dest: string): Promise<void> {
  if (existsSync(dest) && readFileSync(dest, 'utf8').length > 1000) return
  const res = await fetch(url)
  if (!res.ok) throw new Error(`download ${url}: ${res.status}`)
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
}

async function loadCharMap(): Promise<Map<string, CharEntry>> {
  const dest = resolve(CACHE, 'characters.json')
  await download(
    'https://raw.githubusercontent.com/binhbuithithanh/hanzi-sino-vietnamese/main/data/characters.json',
    dest,
  )
  const rows = JSON.parse(readFileSync(dest, 'utf8')) as CharEntry[]
  return new Map(rows.map((r) => [r.hanzi, r]))
}

type HanvietRow = { char: string; hanviet: string[]; pinyin: string }

async function loadHanviet(): Promise<Map<string, Map<string, string[]>>> {
  const dest = resolve(CACHE, 'hanviet.csv')
  await download(
    'https://raw.githubusercontent.com/ph0ngp/hanviet-pinyin-wordlist/main/hanviet.csv',
    dest,
  )
  const map = new Map<string, Map<string, string[]>>()
  for (const line of readFileSync(dest, 'utf8').split('\n').slice(1)) {
    if (!line.trim()) continue
    const m = line.match(/^([^,]+),(.+),(.+)$/)
    if (!m) continue
    const char = m[1]!
    const hvRaw = m[2]!.replace(/'/g, '"')
    let hanviet: string[] = []
    try {
      hanviet = JSON.parse(hvRaw) as string[]
    } catch {
      hanviet = []
    }
    const py = m[3]!.trim().toLowerCase()
    if (!map.has(char)) map.set(char, new Map())
    map.get(char)!.set(py, hanviet)
  }
  return map
}

type CvEntry = { simplified: string; traditional: string; pinyin: string; defs: string[] }

async function loadCvdict(): Promise<Map<string, CvEntry[]>> {
  const dest = resolve(CACHE, 'CVDICT.u8')
  await download('https://raw.githubusercontent.com/ph0ngp/CVDICT/master/CVDICT.u8', dest)
  const byKey = new Map<string, CvEntry[]>()
  const rl = createInterface({ input: createReadStream(dest, { encoding: 'utf8' }) })
  for await (const line of rl) {
    if (!line || line.startsWith('#')) continue
    const m = line.match(/^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/$/)
    if (!m) continue
    const trad = m[1]!
    const simp = m[2]!
    const pin = normNumericPinyin(m[3]!)
    const defs = m[4]!.split('/').filter(Boolean)
    const key = `${simp}\t${pin}`
    const entry: CvEntry = { simplified: simp, traditional: trad, pinyin: pin, defs }
    const list = byKey.get(key) ?? []
    list.push(entry)
    byKey.set(key, list)
  }
  return byKey
}

function pickCvdef(defs: string[], english: string): { vi: string; low: boolean } {
  const needles = tokenizeEnglish(english)
  let best = defs[0] ?? ''
  let bestScore = -1
  for (const d of defs) {
    const dl = d.toLowerCase()
    const score = needles.reduce((acc, n) => acc + (dl.includes(n) ? 1 : 0), 0)
    if (score > bestScore) {
      bestScore = score
      best = d
    }
  }
  const vi = best.replace(/^\([^)]*\)\s*/, '').trim()
  return { vi, low: looksLikeEnglishInVi(vi) || bestScore === 0 }
}

function agentVi(english: string): string {
  const first = english.split(/[;,(]/)[0]?.trim() ?? english
  const map: Record<string, string> = {
    hello: 'xin chào',
    thank: 'cảm ơn',
    goodbye: 'tạm biệt',
    yes: 'có',
    no: 'không',
    water: 'nước',
    food: 'thức ăn',
    eat: 'ăn',
    drink: 'uống',
    father: 'cha, bố',
    mother: 'mẹ',
    student: 'học sinh',
    teacher: 'giáo viên',
    school: 'trường học',
    book: 'sách',
    china: 'Trung Quốc',
    chinese: 'tiếng Trung',
    today: 'hôm nay',
    tomorrow: 'ngày mai',
    car: 'xe ô tô',
  }
  const k = first.toLowerCase()
  if (k.includes('on') && k.includes('car')) return 'trên xe'
  for (const [en, vi] of Object.entries(map)) {
    if (k.includes(en)) return vi
  }
  return first.charAt(0).toUpperCase() + first.slice(1).replace(/\b\w/g, (c) => c)
}

function syllablesForWord(hanzi: string, rawPinyin: string): string[] {
  const nums = rawPinyin.trim().split(/\s+/)
  const chars = [...hanzi]
  if (nums.length === chars.length) return nums
  if (chars.length === 1) return [rawPinyin.replace(/\s+/g, '')]
  return nums
}

function composeHanViet(
  hanzi: string,
  traditional: string,
  rawPinyin: string,
  charMap: Map<string, CharEntry>,
  hanviet: Map<string, Map<string, string[]>>,
): { hanViet?: string; source: HanVietSource; show: boolean } {
  const chars = [...hanzi]
  const tradChars = [...traditional]
  const syls = syllablesForWord(hanzi, rawPinyin)
  if (chars.length === 1) {
    const c = charMap.get(chars[0]!)
    if (c?.sinoViet) return { hanViet: c.sinoViet, source: 'hanzi-sv', show: true }
    const t = tradChars[0] ?? chars[0]!
    const py = syls[0]?.replace(/\s+/g, '').toLowerCase() ?? ''
    const hv = hanviet.get(t)?.get(py)?.[0]
    if (hv) return { hanViet: hv, source: 'hanviet-compose', show: true }
    return { source: 'none', show: false }
  }

  const parts: string[] = []
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]!
    const tr = tradChars[i] ?? ch
    const py = (syls[i] ?? '').replace(/\s+/g, '').toLowerCase()
    const fromChar = charMap.get(ch)?.sinoViet
    const fromHv = hanviet.get(tr)?.get(py)?.[0]
    const part = fromChar ?? fromHv
    if (!part) return { source: 'none', show: false }
    parts.push(part)
  }

  const composed = parts.join(' ')
  const misleading =
    chars.length === 2 && chars[0] === chars[1]
  return {
    hanViet: composed,
    source: 'hanviet-compose',
    show: !misleading,
  }
}

async function main() {
  const raw = JSON.parse(readFileSync(OUT, 'utf8')) as { words: HskWordRecord[]; meta: unknown }
  const charMap = await loadCharMap()
  const hanviet = await loadHanviet()
  const cvdict = await loadCvdict()

  const stats = {
    'hanzi-sv': 0,
    cvdict: 0,
    'agent-draft': 0,
    hanVietShown: 0,
    lowConfidence: 0,
  }
  const reviewLines: string[] = [
    '# L1 lexicon — cần Lap duyệt',
    '',
    'Tự động tạo bởi `npm run curriculum:enrich -- 1`.',
    '',
  ]

  const enriched: EnrichedHskWord[] = raw.words.map((w) => {
    const traditional = w.traditional || (s2t(w.hanzi) as string)
    const pinKey = normNumericPinyin(w.rawPinyin)
    const pinAlt = normNumericPinyin(w.pinyin.replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, () => ''))
    let out: EnrichedHskWord = { ...w, traditional, meaningVi: '', meaningViSource: 'agent-draft' }

    const isSingle = [...w.hanzi].length === 1
    const ch = charMap.get(w.hanzi)

    if (isSingle && ch?.meaningVi) {
      out.meaningVi = ch.meaningVi
      out.meaningViSource = 'hanzi-sv'
      out.mnemonic = ch.mnemonic
      out.strokeHint = ch.strokeHint
      out.radicals = ch.radicals
      stats['hanzi-sv']++
    } else {
      const cv =
        cvdict.get(`${w.hanzi}\t${pinKey}`)?.[0] ??
        cvdict.get(`${w.hanzi}\t${pinAlt}`)?.[0] ??
        [...cvdict.values()].flat().find((e) => e.simplified === w.hanzi)
      if (cv) {
        const { vi, low } = pickCvdef(cv.defs, w.english)
        if (vi) {
          out.meaningVi = vi
          out.meaningViSource = 'cvdict'
          stats.cvdict++
          if (low) {
            out.matchConfidence = 'low'
            stats.lowConfidence++
            reviewLines.push(`- **${w.hanzi}** (${w.pinyin}): CVDICT low-confidence — \`${vi}\``)
          }
        }
      }
    }

    if (!out.meaningVi) {
      out.meaningVi = agentVi(w.english)
      out.meaningViSource = 'agent-draft'
      stats['agent-draft']++
      reviewLines.push(`- **${w.hanzi}** (${w.pinyin}): agent-draft — \`${out.meaningVi}\` ← EN: ${w.english}`)
    }
    if (looksLikeEnglishInVi(out.meaningVi)) {
      out.matchConfidence = 'low'
      reviewLines.push(`- **${w.hanzi}**: English residue in VI — \`${out.meaningVi}\``)
    }

    const hv = composeHanViet(w.hanzi, traditional, w.rawPinyin, charMap, hanviet)
    if (hv.hanViet && hv.show) {
      out.hanViet = hv.hanViet
      out.hanVietSource = hv.source
      out.showHanViet = true
      stats.hanVietShown++
    } else {
      out.hanVietSource = 'none'
      out.showHanViet = false
    }

    if (!out.mnemonic && ch?.mnemonic) out.mnemonic = ch.mnemonic

    out.exampleHanzi = `${w.hanzi}。`
    out.examplePinyin = `${w.pinyin}.`
    out.exampleVi = out.meaningVi

    return out
  })

  writeFileSync(
    OUT,
    JSON.stringify(
      {
        meta: {
          ...(raw.meta as object),
          enrichedAt: new Date().toISOString(),
          provenanceStats: stats,
        },
        words: enriched,
      },
      null,
      2,
    ),
  )

  reviewLines.push('', '## Thống kê', '', '```json', JSON.stringify(stats, null, 2), '```')
  writeFileSync(REVIEW, reviewLines.join('\n'))
  console.log(JSON.stringify({ written: OUT, stats }, null, 2))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})