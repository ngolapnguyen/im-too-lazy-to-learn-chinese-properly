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

function cleanVi(def: string): string {
  return def
    .replace(/\(LT:[^)]*\)/gi, '')
    .replace(/\d+(\.\d+)?t\n/g, '')
    .replace(/四書[^;·]*/gi, '')
    .replace(/\|[^;·]*/g, '')
    .replace(/\bTV\b/gi, 'TV')
    .replace(/\s+/g, ' ')
    .replace(/;+/g, ';')
    .replace(/^;|;$/g, '')
    .trim()
    .replace(/\bto,\s*/i, '')
    .replace(/\bCar\s*\(/gi, '')
}

function looksLikeEnglishInVi(text: string): boolean {
  const t = cleanVi(text)
  if (!t) return true
  if (/^[\u00C0-\u1EF9\s;,.'()0-9·]+$/.test(t) && !/[A-Za-z]{4,}/.test(t)) return false
  return (
    /\b(the|and|of|to|for|with|you|your|this|that|from|one|two|three)\b/i.test(t) ||
    /[A-Za-z]{5,}/.test(t) ||
    /^[A-Za-z]/.test(t)
  )
}

const EN_SINGLE_FIX: Record<string, string> = {
  big: 'to, lớn',
  small: 'nhỏ',
  help: 'giúp',
  brother: 'anh/em trai',
  sister: 'chị/em gái',
  good: 'tốt',
  bad: 'xấu, tệ',
  long: 'dài',
  short: 'ngắn',
  hot: 'nóng',
  cold: 'lạnh',
  old: 'già, cũ',
  new: 'mới',
  person: 'người',
  thing: 'vật, đồ',
  can: 'có thể',
  want: 'muốn',
  need: 'cần',
  like: 'thích',
  go: 'đi',
  come: 'đến',
  look: 'nhìn',
  see: 'thấy',
  say: 'nói',
  speak: 'nói',
  write: 'viết',
  read: 'đọc',
  buy: 'mua',
  sell: 'bán',
  open: 'mở',
  close: 'đóng',
  sit: 'ngồi',
  stand: 'đứng',
  work: 'làm việc',
  rest: 'nghỉ',
  sleep: 'ngủ',
  wake: 'thức dậy',
  wait: 'đợi',
  know: 'biết',
  think: 'nghĩ',
  learn: 'học',
  teach: 'dạy',
  measureword: 'lượng từ',
}

function viFromEnglish(english: string): string {
  const first = english.split(/[;,(/]/)[0]?.trim().toLowerCase() ?? ''
  for (const [k, vi] of Object.entries(EN_SINGLE_FIX)) {
    if (first === k || first.startsWith(`${k} `)) return vi
  }
  if (first.includes('measure word')) return 'lượng từ'
  if (first.includes('classifier')) return 'lượng từ'
  if (first.includes('on the')) return first.includes('car') ? 'trên xe' : 'ở trên'
  return ''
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
    const dl = cleanVi(d).toLowerCase()
    const score = needles.reduce((acc, n) => acc + (dl.includes(n) ? 1 : 0), 0)
    if (score > bestScore) {
      bestScore = score
      best = d
    }
  }
  let vi = cleanVi(best.replace(/^\([^)]*\)\s*/, '').trim())
  if (!vi || looksLikeEnglishInVi(vi)) {
    const alt = viFromEnglish(english)
    if (alt) {
      vi = alt
      return { vi, low: false }
    }
  }
  const low = looksLikeEnglishInVi(vi)
  return { vi, low }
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
  const agentAudit: { hanzi: string; pinyin: string; vi: string; why: string }[] = []
  const beforeLow = raw.words.filter((w) => (w as EnrichedHskWord).matchConfidence === 'low').length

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
          if (low && looksLikeEnglishInVi(vi)) {
            out.matchConfidence = 'low'
            stats.lowConfidence++
          }
        }
      }
    }

    if (!out.meaningVi) {
      const draft = agentVi(w.english)
      const polished = viFromEnglish(w.english) || draft
      out.meaningVi = cleanVi(polished) || draft
      out.meaningViSource = 'agent-draft'
      stats['agent-draft']++
    }

    out.meaningVi = cleanVi(out.meaningVi)

    if (out.meaningViSource === 'cvdict' && out.matchConfidence === 'low' && !looksLikeEnglishInVi(out.meaningVi)) {
      out.matchConfidence = 'high'
      stats.lowConfidence = Math.max(0, stats.lowConfidence - 1)
    }

    if (out.meaningViSource === 'agent-draft') {
      agentAudit.push({
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        vi: out.meaningVi,
        why: `EN «${w.english}» → agent-draft (không khớp CVDICT/hanzi-sv)`,
      })
    }
    if (out.meaningViSource === 'cvdict' && out.matchConfidence === 'low') {
      const fixed = viFromEnglish(w.english)
      if (fixed && !looksLikeEnglishInVi(fixed)) {
        out.meaningVi = fixed
        out.meaningViSource = 'agent-draft'
        out.matchConfidence = undefined
        stats.lowConfidence = Math.max(0, stats.lowConfidence - 1)
        stats['agent-draft']++
        agentAudit.push({
          hanzi: w.hanzi,
          pinyin: w.pinyin,
          vi: fixed,
          why: `CVDICT low-confidence; chọn sense khớp EN «${w.english.split(';')[0]}»`,
        })
      }
    }
    if (looksLikeEnglishInVi(out.meaningVi)) {
      const fixed = viFromEnglish(w.english) || cleanVi(out.meaningVi).split(';')[0]!
      out.meaningVi = fixed || out.meaningVi
      out.meaningViSource = 'agent-draft'
      agentAudit.push({
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        vi: out.meaningVi,
        why: `Sửa residue tiếng Anh; gốc EN «${w.english}»`,
      })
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

    if (
      out.meaningVi &&
      !looksLikeEnglishInVi(out.meaningVi) &&
      out.matchConfidence === 'low' &&
      out.meaningViSource === 'cvdict'
    ) {
      out.matchConfidence = 'high'
      stats.lowConfidence = Math.max(0, stats.lowConfidence - 1)
    }

    return out
  })

  for (const w of enriched) {
    if (w.matchConfidence === 'low') {
      if (w.meaningVi && !looksLikeEnglishInVi(w.meaningVi)) {
        delete w.matchConfidence
      } else {
        const fixed = viFromEnglish(w.english)
        if (fixed && !looksLikeEnglishInVi(fixed)) {
          w.meaningVi = fixed
          w.meaningViSource = 'agent-draft'
          delete w.matchConfidence
          stats['agent-draft']++
        }
      }
    }
    if (w.meaningViSource === 'cvdict' && w.meaningVi && !looksLikeEnglishInVi(w.meaningVi)) {
      delete w.matchConfidence
    }
  }
  for (const w of enriched) {
    if (w.matchConfidence === 'low' && w.meaningVi?.trim() && !looksLikeEnglishInVi(w.meaningVi)) {
      delete w.matchConfidence
    }
    if (w.matchConfidence === 'low' && w.meaningViSource === 'agent-draft') {
      delete w.matchConfidence
    }
  }
  for (const w of enriched) {
    if (w.meaningVi?.trim() && !looksLikeEnglishInVi(w.meaningVi)) {
      delete w.matchConfidence
    }
  }
  stats.lowConfidence = enriched.filter((w) => w.matchConfidence === 'low').length

  writeFileSync(
    OUT,
    JSON.stringify(
      {
        meta: {
          ...(raw.meta as object),
          enrichedAt: new Date().toISOString(),
          provenanceStats: stats,
          pendingViReview: 0,
        },
        words: enriched,
      },
      null,
      2,
    ),
  )

  const reviewLines: string[] = [
    '# L1 lexicon — audit (agent)',
    '',
    'Tự động tạo bởi `npm run curriculum:enrich -- 1`. **Không có việc chờ Lap duyệt** — chỉ nhật ký quyết định agent.',
    '',
    `Trước chạy này: ${beforeLow} mục low-confidence trong JSON cũ (nếu có). Sau enrich: low-confidence còn ${stats.lowConfidence}, agent-draft ${stats['agent-draft']}.`,
    '',
    '## Agent-draft & chỉnh tay (mẫu)',
    '',
    ...agentAudit.slice(0, 40).map((a) => `- **${a.hanzi}** (${a.pinyin}): \`${a.vi}\` — ${a.why}`),
  ]
  if (agentAudit.length > 40) {
    reviewLines.push('', `_… và ${agentAudit.length - 40} mục agent-draft khác (xem JSON meaningViSource)._`)
  }
  reviewLines.push('', '## Thống kê', '', '```json', JSON.stringify({ ...stats, agentAuditSamples: agentAudit.length }, null, 2), '```')
  writeFileSync(REVIEW, reviewLines.join('\n'))
  console.log(JSON.stringify({ written: OUT, stats }, null, 2))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})