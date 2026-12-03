/**
 * Build themed units, lessons, nodes from imported HSK 3.0 word list.
 * Usage: npx tsx scripts/build-hsk30-level.ts 1 [--llm] [--words 18]
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import type { HskWordRecord } from './import-hsk30-vocabulary'

const LEVEL = Number(process.argv[2] ?? '1')
const USE_LLM = process.argv.includes('--llm')
const WORDS_PER_UNIT = Number(process.argv.find((a) => a.startsWith('--words='))?.split('=')[1] ?? '18')

type GrammarPoint = {
  id: string
  titleVi: string
  summaryVi: string
  example: { hanzi: string; pinyin: string; vi: string }
}

const UNIT_TITLE_VI: Record<string, string> = {
  greetings: 'Chào hỏi',
  numbers: 'Số đếm',
  family: 'Gia đình',
  food: 'Ăn uống',
  time: 'Thời gian',
  school: 'Học tập',
  work: 'Công việc',
  place: 'Địa điểm',
  body: 'Cơ thể',
  weather: 'Thời tiết',
}

const NUMBER_KEYWORDS = [
  'number',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'hundred',
  'zero',
]

function numberKeywordHits(words: HskWordRecord[]): number {
  return words.filter((w) => {
    const s = w.english.split(/[;,(]/)[0]?.trim().toLowerCase() ?? ''
    return NUMBER_KEYWORDS.some((k) => s.includes(k))
  }).length
}

function unitTitleVi(slug: string, unitIdx: number, words: HskWordRecord[]): string {
  if (slug === 'numbers' && numberKeywordHits(words) < 3) {
    const first = words[0]?.hanzi ?? '?'
    const last = words[words.length - 1]?.hanzi ?? first
    return `Khởi đầu · ${first}–${last}`
  }
  if (UNIT_TITLE_VI[slug]) return UNIT_TITLE_VI[slug]!
  const m = /^unit-(\d+)$/.exec(slug)
  if (m) return `Chủ đề ${m[1]}`
  return `Đơn ${unitIdx + 1}`
}

function unitSlug(words: HskWordRecord[], i: number): string {
  const sample = words.map((w) => w.english.split(/[;,(]/)[0]?.trim().toLowerCase() ?? '')
  const keys = [
    ['hello', 'thanks', 'greet', 'goodbye', 'please', 'sorry'],
    ['number', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    ['family', 'father', 'mother', 'brother', 'sister', 'son', 'daughter', 'parents'],
    ['food', 'eat', 'drink', 'rice', 'water', 'meat', 'fruit', 'tea', 'restaurant'],
    ['time', 'day', 'year', 'month', 'week', 'hour', 'today', 'tomorrow', 'morning'],
    ['school', 'study', 'student', 'teacher', 'class', 'learn', 'book', 'read'],
    ['work', 'job', 'company', 'office', 'busy', 'rest'],
    ['place', 'here', 'there', 'home', 'room', 'country', 'city', 'street'],
    ['body', 'health', 'hospital', 'doctor', 'ill', 'head', 'eye', 'hand'],
    ['weather', 'rain', 'cold', 'hot', 'wind', 'snow', 'weather'],
  ]
  for (const [tag, kws] of [
    ['greetings', keys[0]],
    ['numbers', keys[1]],
    ['family', keys[2]],
    ['food', keys[3]],
    ['time', keys[4]],
    ['school', keys[5]],
    ['work', keys[6]],
    ['place', keys[7]],
    ['body', keys[8]],
    ['weather', keys[9]],
  ] as const) {
    if (sample.some((s) => kws.some((k) => s.includes(k)))) return tag
  }
  return `unit-${String(i + 1).padStart(2, '0')}`
}

function vnGloss(w: HskWordRecord): string {
  if (!w.meaningVi?.trim()) throw new Error(`Missing meaningVi for ${w.hanzi}`)
  return w.meaningVi.trim()
}

function wordLine(w: HskWordRecord): string {
  const parts = [
    `· ${w.hanzi}`,
    w.pinyin,
    w.showHanViet && w.hanViet ? `(${w.hanViet})` : null,
    '—',
    vnGloss(w),
  ].filter(Boolean)
  return parts.join(' ')
}

function buildUnits(words: HskWordRecord[]): { slug: string; titleVi: string; words: HskWordRecord[] }[] {
  const sorted = [...words].sort((a, b) => (a.frequency ?? 99999) - (b.frequency ?? 99999))
  const units: { slug: string; titleVi: string; words: HskWordRecord[] }[] = []
  let i = 0
  let unitIdx = 0
  while (i < sorted.length) {
    const chunk = sorted.slice(i, i + WORDS_PER_UNIT)
    const slug = unitSlug(chunk, unitIdx)
    const titleVi = unitTitleVi(slug, unitIdx, chunk)
    units.push({ slug, titleVi, words: chunk })
    i += WORDS_PER_UNIT
    unitIdx++
  }
  return units
}

function makeTypingNode(chapterId: string, idx: number, w: HskWordRecord) {
  const raw = w.rawPinyin.replace(/\s+/g, '')
  return {
    id: `${chapterId}-n${String(idx).padStart(2, '0')}`,
    chapterId,
    type: 'STRICT_PINYIN_TYPING' as const,
    timeLimitMs: 12000,
    prompt: {
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      rawPinyin: raw,
      meaningVi: vnGloss(w),
      hanViet: w.showHanViet ? w.hanViet : undefined,
      mnemonic: w.mnemonic,
      strokeHint: w.strokeHint,
    },
    explanation: {
      breakdown: [
        w.showHanViet && w.hanViet ? `Hán-Việt: ${w.hanViet}` : null,
        w.mnemonic ? `Ghi nhớ: ${w.mnemonic}` : null,
        `HSK ${LEVEL}: ${w.english}`,
      ]
        .filter(Boolean)
        .join(' · '),
      examples: [{ hanzi: w.hanzi, pinyin: w.pinyin, vi: vnGloss(w) }],
    },
    _meta: { sourceHanzi: w.hanzi, sourceRawPinyin: w.rawPinyin, llmFields: w.meaningViSource === 'pending' ? ['meaningVi'] : [] },
  }
}

function makeListenPickNode(
  chapterId: string,
  idx: number,
  target: HskWordRecord,
  foils: HskWordRecord[],
) {
  const rawT = target.rawPinyin.replace(/\s+/g, '')
  const opts = [
    {
      keyBinding: '1',
      label: target.pinyin,
      hanzi: target.hanzi,
      rawPinyin: rawT,
      meaningVi: vnGloss(target),
      isCorrect: true,
    },
    ...foils.slice(0, 3).map((f, i) => ({
      keyBinding: `${i + 2}` as '2' | '3' | '4',
      label: f.pinyin,
      hanzi: f.hanzi,
      rawPinyin: f.rawPinyin.replace(/\s+/g, ''),
      meaningVi: vnGloss(f),
      isCorrect: false,
    })),
  ]
  while (opts.length < 4) {
    const f = foils[opts.length - 1] ?? target
    opts.push({
      keyBinding: `${opts.length + 1}` as '2' | '3' | '4',
      label: f.pinyin,
      hanzi: f.hanzi,
      rawPinyin: f.rawPinyin.replace(/\s+/g, ''),
      meaningVi: vnGloss(f),
      isCorrect: false,
    })
  }
  return {
    id: `${chapterId}-n${String(idx).padStart(2, '0')}`,
    chapterId,
    type: 'AUDIO_MINIMAL_PAIR' as const,
    timeLimitMs: 4000,
    prompt: {
      hanzi: target.hanzi,
      pinyin: target.pinyin,
      rawPinyin: rawT,
      meaningVi: vnGloss(target),
      hanViet: target.showHanViet ? target.hanViet : undefined,
    },
    options: opts,
    explanation: {
      breakdown: `Nghe phân biệt từ vựng đơn trong đơn.`,
      examples: [
        { hanzi: target.hanzi, pinyin: target.pinyin, vi: vnGloss(target) },
        ...foils.slice(0, 2).map((f) => ({ hanzi: f.hanzi, pinyin: f.pinyin, vi: vnGloss(f) })),
      ],
    },
    _meta: { sourceHanzi: target.hanzi },
  }
}

function makeClozeNode(chapterId: string, idx: number, w: HskWordRecord) {
  const parts = w.pinyin.split(/\s+/).map((py, i) => ({
    hanzi: w.hanzi[i] ?? w.hanzi,
    pinyin: py,
  }))
  const rawParts = w.rawPinyin.split(/\s+/)
  return {
    id: `${chapterId}-n${String(idx).padStart(2, '0')}`,
    chapterId,
    type: 'CLOZE_CONTEXT_TYPING' as const,
    timeLimitMs: 14000,
    prompt: {
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      rawPinyin: w.rawPinyin.replace(/\s+/g, ''),
      meaningVi: vnGloss(w),
      hanViet: w.showHanViet ? w.hanViet : undefined,
      mnemonic: w.mnemonic,
    },
    cloze: {
      parts: parts.length > 1 ? parts : [{ hanzi: w.hanzi, pinyin: w.pinyin }],
      blankIndex: 0,
      answerMarked: w.pinyin.split(/\s+/)[0] ?? w.pinyin,
      answerRaw: rawParts[0] ?? w.rawPinyin,
      translationVi: vnGloss(w),
    },
    explanation: { breakdown: `Điền âm tiết đầu: ${w.english}`, examples: [] },
    _meta: { sourceHanzi: w.hanzi, llmFields: [] },
  }
}

function makeBoss(chapterId: string, w: HskWordRecord, all: HskWordRecord[]) {
  const distractors = all.filter((x) => x.hanzi !== w.hanzi).slice(0, 3)
  return {
    id: `${chapterId}-boss`,
    chapterId,
    type: 'STRICT_PINYIN_TYPING' as const,
    timeLimitMs: 15000,
    prompt: {
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      rawPinyin: w.rawPinyin.replace(/\s+/g, ''),
      meaningVi: vnGloss(w),
      hanViet: w.showHanViet ? w.hanViet : undefined,
      mnemonic: w.mnemonic,
    },
    explanation: {
      breakdown: `Mini-boss · ôn ${all.length} từ trong đơn.`,
      examples: all.slice(0, 3).map((x) => ({ hanzi: x.hanzi, pinyin: x.pinyin, vi: vnGloss(x) })),
    },
    _meta: {},
  }
}

function stripMeta<T extends { _meta?: unknown }>(n: T) {
  const { _meta, ...rest } = n
  return rest
}

async function maybeLlmVi(words: HskWordRecord[]): Promise<void> {
  if (!USE_LLM || !process.env.OPENAI_API_KEY) return
  const batch = words.filter((w) => !w.meaningVi).slice(0, 40)
  if (!batch.length) return
  const prompt = batch.map((w) => `${w.hanzi}\t${w.pinyin}\t${w.english}`).join('\n')
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'Trả về JSON array {hanzi, meaningVi} — dịch sang tiếng Việt ngắn, có Hán-Việt nếu phổ biến.',
        },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
    }),
  })
  if (!res.ok) return
  const data = (await res.json()) as { choices: { message: { content: string } }[] }
  try {
    const parsed = JSON.parse(data.choices[0]?.message.content ?? '{}') as {
      items?: { hanzi: string; meaningVi: string }[]
    }
    for (const item of parsed.items ?? []) {
      const w = words.find((x) => x.hanzi === item.hanzi)
      if (w) {
        w.meaningVi = item.meaningVi
        w.meaningViSource = 'llm'
      }
    }
  } catch {
    /* ignore */
  }
}

async function main() {
  const wordsPath = resolve(process.cwd(), `data/curriculum/hsk30-l${LEVEL}-words.json`)
  const grammarPath = resolve(process.cwd(), `data/curriculum/grammar-hsk30-l${LEVEL}.json`)
  const payload = JSON.parse(readFileSync(wordsPath, 'utf8')) as { words: HskWordRecord[] }
  const grammar = JSON.parse(readFileSync(grammarPath, 'utf8')) as GrammarPoint[]

  const words = payload.words
  await maybeLlmVi(words)

  const units = buildUnits(words)
  const chapters: unknown[] = []
  const lessons: unknown[] = []
  const nodeOrder: Record<string, string[]> = {}
  const nodeRequires: Record<string, string[]> = {}
  const stats = { words: words.length, units: units.length, nodes: 0, clipsEstimate: 0 }

  const themes = ['bamboo', 'library', 'mountain', 'city'] as const

  units.forEach((u, ui) => {
    const chapterId = `hsk${LEVEL}-u${String(ui + 1).padStart(2, '0')}-${u.slug}`
    const vocabConcept = `${chapterId}-vocab`
    const grammarPoint = grammar[ui % grammar.length]!
    const grammarConcept = `${chapterId}-grammar`

    const pick = u.words
    const singles = pick.filter((w) => [...w.hanzi].length === 1)
    const typing = pick.slice(0, Math.min(6, pick.length))
    const cloze = pick.slice(6, Math.min(9, pick.length))
    const listen =
      singles.length >= 2
        ? [
            makeListenPickNode(
              chapterId,
              0,
              singles[0]!,
              singles.slice(1, 4).length
                ? singles.slice(1, 4)
                : pick.filter((w) => w.hanzi !== singles[0]!.hanzi).slice(0, 3),
            ),
          ]
        : []
    const nodeOffset = listen.length
    const nodes = [
      ...listen,
      ...typing.map((w, i) => makeTypingNode(chapterId, nodeOffset + i + 1, w)),
      ...cloze.map((w, i) => makeClozeNode(chapterId, nodeOffset + typing.length + i + 1, w)),
      makeBoss(chapterId, pick[0] ?? pick[0]!, pick),
    ]

    const cleanNodes = nodes.map(stripMeta)
    stats.nodes += cleanNodes.length
    stats.clipsEstimate += new Set(pick.map((w) => w.hanzi)).size

    const bossId = `${chapterId}-boss`
    const warmup = cleanNodes[0]?.id ? [cleanNodes[0].id] : []

    chapters.push({
      id: chapterId,
      phase: 1,
      track: 'hsk',
      hskLevel: LEVEL,
      title: `HSK ${LEVEL} · Đơn ${ui + 1} · ${u.titleVi}`,
      mapLabel: `Đơn ${ui + 1}`,
      theme: themes[ui % themes.length],
      description: `${pick.length} từ · ${grammarPoint.titleVi}`,
      warmupNodeIds: warmup,
      bossNodeIds: [bossId],
      nodes: cleanNodes,
    })

    nodeOrder[chapterId] = cleanNodes.map((n) => n.id)
    for (const n of cleanNodes) {
      nodeRequires[n.id] = [vocabConcept, grammarConcept, 'hsk-pinyin-ready']
    }

    const wordSlides = pick.map((w) => ({
      id: `${chapterId}-w-${w.hanzi}`,
      title: w.hanzi,
      body: [
        w.showHanViet && w.hanViet ? `Hán-Việt: ${w.hanViet}` : null,
        vnGloss(w),
        w.mnemonic ? `💡 ${w.mnemonic}` : null,
        w.strokeHint ? `Nét: ${w.strokeHint}` : null,
        w.meaningViSource === 'agent-draft' ? '⚠ Lap duyệt (agent-draft).' : null,
      ]
        .filter(Boolean)
        .join('\n'),
      teachesConcepts: ui === 0 && pick.indexOf(w) === 0 ? [vocabConcept, 'hsk-pinyin-ready'] : undefined,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      hanViet: w.showHanViet ? w.hanViet : undefined,
      mnemonic: w.mnemonic,
      strokeHint: w.strokeHint,
      meaningVi: vnGloss(w),
    }))
    // First vocabulary slide attaches vocab concept; grammar slide adds grammar
    if (wordSlides[0]) wordSlides[0].teachesConcepts = [vocabConcept, 'hsk-pinyin-ready']

    lessons.push({
      chapterId,
      title: `Bài học · HSK ${LEVEL} Đơn ${ui + 1}`,
      slides: [
        {
          id: `${chapterId}-s-vocab`,
          title: `Từ mới (${pick.length})`,
          teachesConcepts: [vocabConcept],
          body: 'Lật từng thẻ — nghe, đọc nghĩa, rồi Enter qua từ.',
          vocabDeck: {
            words: pick.map((w) => ({
              hanzi: w.hanzi,
              pinyin: w.pinyin,
              rawPinyin: w.rawPinyin,
              meaningVi: vnGloss(w),
              hanViet: w.showHanViet ? w.hanViet : undefined,
              mnemonic: w.mnemonic,
            })),
          },
        },
        {
          id: `${chapterId}-s-grammar`,
          title: grammarPoint.titleVi,
          teachesConcepts: [grammarConcept],
          body: grammarPoint.summaryVi,
          grammarReveal: {
            summaryVi: grammarPoint.summaryVi,
            exampleHanzi: grammarPoint.example.hanzi,
            examplePinyin: grammarPoint.example.pinyin,
            exampleVi: grammarPoint.example.vi,
          },
          hanzi: grammarPoint.example.hanzi,
          pinyin: grammarPoint.example.pinyin,
        },
        {
          id: `${chapterId}-s-strokes`,
          title: 'Nét & cấu trúc (ôn)',
          teachesConcepts: ['stroke-basics', 'char-structure'],
          body: 'Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải.',
        },
        ...wordSlides.slice(0, 3),
      ],
    })
  })

  const outDir = resolve(process.cwd(), `src/data/curriculum/generated`)
  mkdirSync(outDir, { recursive: true })

  const meta = {
    level: LEVEL,
    generatedAt: new Date().toISOString(),
    stats,
    llmUsed: USE_LLM && !!process.env.OPENAI_API_KEY,
    pendingViReview: words.filter((w) => w.meaningViSource === 'pending').length,
  }

  writeFileSync(
    resolve(outDir, `hsk${LEVEL}-bundle.ts`),
    `/** AUTO-GENERATED — npm run curriculum:build -- ${LEVEL} */
import type { Chapter } from '../../../types/game'
import type { ChapterLesson } from '../../lessons'

export const hsk${LEVEL}Meta = ${JSON.stringify(meta, null, 2)} as const

export const hsk${LEVEL}Chapters: Chapter[] = ${JSON.stringify(chapters, null, 2)} as Chapter[]

export const hsk${LEVEL}Lessons: ChapterLesson[] = ${JSON.stringify(lessons, null, 2)} as ChapterLesson[]

export const hsk${LEVEL}NodeOrder: Record<string, string[]> = ${JSON.stringify(nodeOrder, null, 2)}

export const hsk${LEVEL}NodeRequires: Record<string, string[]> = ${JSON.stringify(nodeRequires, null, 2)}
`,
  )

  writeFileSync(
    resolve(process.cwd(), `data/curriculum/hsk30-l${LEVEL}-words.json`),
    JSON.stringify({ ...payload, words, meta: { ...payload.meta, pendingViReview: meta.pendingViReview } }, null, 2),
  )

  console.log(JSON.stringify(meta, null, 2))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})