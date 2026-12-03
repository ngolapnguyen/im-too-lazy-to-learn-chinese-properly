/**
 * Collects every speakable clip needed by game data + lessons + tone chart.
 * Output: scripts/.audio-catalog.json
 */
import { writeFileSync } from 'node:fs'
import { chapters } from '../src/data/chaptersFull'
import type { NodeType } from '../src/types/game'

const SYLLAB_NODE: NodeType[] = ['AUDIO_MINIMAL_PAIR', 'TONE_SPEAKING_CHECK', 'STRICT_PINYIN_TYPING']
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
  rate: string
  source: string
  /** Relative under public/audio, e.g. hsk/l1 */
  subdir?: string
  /** Resolution hint for integrate-audio-cmn */
  audioPrefer?: 'syllab' | 'hsk' | 'sentence' | 'tatoeba'
}

const TTS_VOICE = 'zh-CN-XiaoxiaoNeural'

function add(
  map: Map<string, AudioCatalogEntry>,
  speakText: string,
  source: string,
  opts?: {
    hanzi?: string
    pinyin?: string
    rawPinyin?: string
    subdir?: string
    audioPrefer?: AudioCatalogEntry['audioPrefer']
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
    rate: '-10%',
    source,
    subdir: opts?.subdir,
    audioPrefer: opts?.audioPrefer,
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
    audioPrefer: 'syllab',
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
    const preferSyllab = SYLLAB_NODE.includes(node.type)
    const p = node.prompt
    if (p.hanzi) {
      add(entries, p.hanzi, `node:${node.id}:prompt`, {
        hanzi: p.hanzi,
        pinyin: p.pinyin,
        rawPinyin: p.rawPinyin,
        subdir: hskSub,
        audioPrefer: preferSyllab ? 'syllab' : undefined,
      })
    } else if (p.rawPinyin || p.pinyin) {
      const speak = labelToSpeak(p.pinyin ?? p.rawPinyin ?? '')
      add(entries, speak, `node:${node.id}:prompt`, {
        pinyin: p.pinyin,
        rawPinyin: p.rawPinyin,
        audioPrefer: preferSyllab ? 'syllab' : undefined,
      })
    }
    for (const opt of node.options ?? []) {
      const speak = labelToSpeak(opt.label)
      add(entries, speak, `node:${node.id}:opt:${opt.keyBinding}`, {
        hanzi: opt.hanzi ?? (/[\u4e00-\u9fff]/.test(opt.label) ? opt.label : speak),
        pinyin: /[\u4e00-\u9fff]/.test(opt.label) ? undefined : opt.label,
        rawPinyin: opt.rawPinyin,
        audioPrefer: preferSyllab ? 'syllab' : undefined,
      })
    }
    for (const ex of node.explanation.examples) {
      add(entries, ex.hanzi, `node:${node.id}:ex:${ex.hanzi}`, {
        hanzi: ex.hanzi,
        pinyin: ex.pinyin,
        audioPrefer: 'tatoeba',
      })
    }
    if (node.cloze?.parts.length) {
      const full = node.prompt.hanzi
      if (full) {
        add(entries, full, `node:${node.id}:cloze:sentence`, {
          hanzi: full,
          pinyin: node.prompt.pinyin,
          rawPinyin: node.prompt.rawPinyin,
          audioPrefer: 'tatoeba',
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

const list = [...entries.values()].sort((a, b) => a.id.localeCompare(b.id))
const out = {
  generatedAt: new Date().toISOString(),
  voices: { fallback: TTS_VOICE },
  count: list.length,
  entries: list,
}
writeFileSync(new URL('./.audio-catalog.json', import.meta.url), JSON.stringify(out, null, 2))
console.log(`Wrote ${list.length} audio entries to scripts/.audio-catalog.json`)