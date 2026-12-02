/**
 * Collects every speakable clip needed by game data + lessons + tone chart.
 * Output: scripts/.audio-catalog.json
 */
import { writeFileSync } from 'node:fs'
import { chapters } from '../src/data/chaptersFull'
import wordsDoc from '../data/curriculum/hsk30-l1-words.json' with { type: 'json' }
import { makeAudioEntryId } from '../src/lib/audioId'
import { introLessons } from '../src/data/lessons'
import { hsk1Lessons } from '../src/data/curriculum/generated/hsk1-bundle'
import pinyinMap from './pinyin-speak-hanzi.json' with { type: 'json' }
import toneChart from './tone-chart-syllables.json' with { type: 'json' }

export type AudioCatalogEntry = {
  id: string
  speakText: string
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  voice: 'female' | 'male'
  rate: string
  source: string
  /** Relative under public/audio, e.g. hsk/l1 */
  subdir?: string
}

const FEMALE = 'zh-CN-XiaoxiaoNeural'
const MALE = 'zh-CN-YunxiNeural'

function add(
  map: Map<string, AudioCatalogEntry>,
  speakText: string,
  source: string,
  opts?: {
    hanzi?: string
    pinyin?: string
    rawPinyin?: string
    voice?: 'female' | 'male'
    subdir?: string
  },
) {
  const text = speakText.trim()
  if (!text) return
  const id = makeAudioEntryId(text, opts?.rawPinyin ?? opts?.pinyin)
  if (map.has(id)) return
  map.set(id, {
    id,
    speakText: text,
    hanzi: opts?.hanzi,
    pinyin: opts?.pinyin,
    rawPinyin: opts?.rawPinyin,
    voice: opts?.voice ?? 'female',
    rate: '-15%',
    source,
    subdir: opts?.subdir,
  })
}

function labelToSpeak(label: string): string {
  if (/[\u4e00-\u9fff]/.test(label)) return label
  const key = label.toLowerCase().replace(/\s+/g, '')
  const mapped = (pinyinMap as Record<string, string>)[key]
  if (mapped) return mapped
  const fromKey = Object.entries(pinyinMap as Record<string, string>).find(
    ([k]) => k.replace(/[0-9]/g, '') === key.replace(/[0-9]/g, ''),
  )?.[1]
  return fromKey ?? label
}

const entries = new Map<string, AudioCatalogEntry>()

for (const t of toneChart) {
  add(entries, t.speakText, `tone:${t.id}`, {
    hanzi: t.hanzi,
    pinyin: t.pinyin,
    rawPinyin: t.rawPinyin,
  })
}

const allLessons = [...introLessons, ...hsk1Lessons]
for (const lesson of allLessons) {
  for (const slide of lesson.slides) {
    if (slide.hanzi) {
      add(entries, slide.hanzi, `lesson:${slide.id}`, {
        hanzi: slide.hanzi,
        pinyin: slide.pinyin,
      })
    }
  }
}

const hskWords = (wordsDoc as { words: { hanzi: string; pinyin: string; rawPinyin: string; exampleHanzi?: string }[] }).words
for (const w of hskWords) {
  add(entries, w.hanzi, `hsk:l1:word:${w.hanzi}`, {
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    rawPinyin: w.rawPinyin,
    subdir: 'hsk/l1',
  })
}

for (const ch of chapters) {
  const hskSub = ch.track === 'hsk' ? 'hsk/l1' : undefined
  for (const node of ch.nodes) {
    const p = node.prompt
    if (p.hanzi) {
      add(entries, p.hanzi, `node:${node.id}:prompt`, {
        hanzi: p.hanzi,
        pinyin: p.pinyin,
        rawPinyin: p.rawPinyin,
        subdir: hskSub,
      })
    } else if (p.rawPinyin || p.pinyin) {
      const speak = labelToSpeak(p.pinyin ?? p.rawPinyin ?? '')
      add(entries, speak, `node:${node.id}:prompt`, {
        pinyin: p.pinyin,
        rawPinyin: p.rawPinyin,
      })
    }
    for (const opt of node.options ?? []) {
      const speak = labelToSpeak(opt.label)
      add(entries, speak, `node:${node.id}:opt:${opt.keyBinding}`, {
        hanzi: /[\u4e00-\u9fff]/.test(opt.label) ? opt.label : speak,
        pinyin: /[\u4e00-\u9fff]/.test(opt.label) ? undefined : opt.label,
      })
    }
    for (const ex of node.explanation.examples) {
      add(entries, ex.hanzi, `node:${node.id}:ex:${ex.hanzi}`, {
        hanzi: ex.hanzi,
        pinyin: ex.pinyin,
      })
    }
    if (node.cloze?.parts.length) {
      const full = node.prompt.hanzi
      if (full) {
        add(entries, full, `node:${node.id}:cloze:sentence`, {
          hanzi: full,
          pinyin: node.prompt.pinyin,
          rawPinyin: node.prompt.rawPinyin,
        })
      }
      const gap = node.cloze.parts[node.cloze.blankIndex]
      if (gap?.hanzi) {
        add(entries, gap.hanzi, `node:${node.id}:cloze:gap`, {
          hanzi: gap.hanzi,
          pinyin: gap.pinyin,
          rawPinyin: node.cloze.answerRaw,
        })
      }
    }
    for (const tok of node.tokens?.bank ?? []) {
      add(entries, tok.hanzi, `node:${node.id}:tok:${tok.id}`, {
        hanzi: tok.hanzi,
        pinyin: tok.pinyin,
      })
    }
    for (const tile of node.syntax?.tiles ?? []) {
      add(entries, tile.hanzi, `node:${node.id}:syntax:${tile.key}`, {
        hanzi: tile.hanzi,
        pinyin: tile.pinyin,
      })
    }
  }
}

for (const base of [...entries.values()]) {
  if (base.voice === 'male') continue
  const maleId = `${base.id}__male`
  if (!entries.has(maleId)) {
    entries.set(maleId, { ...base, id: maleId, voice: 'male' })
  }
}

const list = [...entries.values()].sort((a, b) => a.id.localeCompare(b.id))
const out = {
  generatedAt: new Date().toISOString(),
  voices: { female: FEMALE, male: MALE },
  count: list.length,
  entries: list,
}
writeFileSync(new URL('./.audio-catalog.json', import.meta.url), JSON.stringify(out, null, 2))
console.log(`Wrote ${list.length} audio entries to scripts/.audio-catalog.json`)