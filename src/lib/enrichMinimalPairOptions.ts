import type { PuzzleNode } from '../types/game'
import pinyinMap from './pinyinSpeakHanzi.json'
import { lookupHskWord } from './hskWordLexicon'

const TONE_WORDS: Record<string, { hanzi: string; rawPinyin: string; meaningVi: string }> = {
  mǎ: { hanzi: '马', rawPinyin: 'ma3', meaningVi: 'ngựa' },
  má: { hanzi: '麻', rawPinyin: 'ma2', meaningVi: 'cây gai' },
  mā: { hanzi: '妈', rawPinyin: 'ma1', meaningVi: 'mẹ' },
  mà: { hanzi: '骂', rawPinyin: 'ma4', meaningVi: 'mắng' },
}

type OptMeta = { hanzi: string; rawPinyin?: string; meaningVi: string }

const BY_CORRECT_LABEL: Record<string, OptMeta[]> = {
  qù: [
    { hanzi: '去', rawPinyin: 'qu4', meaningVi: 'đi' },
    { hanzi: '巨', rawPinyin: 'ju4', meaningVi: 'to lớn' },
    { hanzi: '序', rawPinyin: 'xu4', meaningVi: 'thứ tự' },
    { hanzi: '哭', rawPinyin: 'ku1', meaningVi: 'khóc' },
  ],
  xī: [
    { hanzi: '西', rawPinyin: 'xi1', meaningVi: 'tây' },
    { hanzi: '师', rawPinyin: 'shi1', meaningVi: 'thầy' },
    { hanzi: '思', rawPinyin: 'si1', meaningVi: 'nghĩ' },
    { hanzi: '机', rawPinyin: 'ji1', meaningVi: 'máy' },
  ],
  dà: [
    { hanzi: '大', rawPinyin: 'da4', meaningVi: 'to' },
    { hanzi: '他', rawPinyin: 'ta1', meaningVi: 'anh ấy' },
    { hanzi: '爸', rawPinyin: 'ba4', meaningVi: 'bố' },
    { hanzi: '怕', rawPinyin: 'pa4', meaningVi: 'sợ' },
  ],
  jùtǐ: [
    { hanzi: '具体', rawPinyin: 'ju4ti3', meaningVi: 'cụ thể' },
    { hanzi: '据题', meaningVi: 'đề (ảo)' },
    { hanzi: '去题', meaningVi: 'đề (ảo)' },
    { hanzi: '需体', meaningVi: 'thể (ảo)' },
  ],
  zhōubào: [
    { hanzi: '周报', rawPinyin: 'zhou1bao4', meaningVi: 'báo tuần' },
    { hanzi: '走报', meaningVi: 'báo (ảo)' },
    { hanzi: '周跑', meaningVi: 'chạy (ảo)' },
    { hanzi: '抽报', meaningVi: 'báo (ảo)' },
  ],
}

function syllableKey(label: string): string {
  return label.toLowerCase().replace(/\s+/g, '').replace(/'/g, '')
}

function hanziFromPinyin(label: string): string | undefined {
  const key = syllableKey(label)
  const mapped = (pinyinMap as Record<string, string>)[key]
  if (mapped) return mapped
  return TONE_WORDS[label]?.hanzi
}

function metaFor(node: PuzzleNode, optIndex: number, label: string) {
  const correct = node.options?.find((o) => o.isCorrect)
  const table = correct ? BY_CORRECT_LABEL[syllableKey(correct.label)] : undefined
  const fromTable = table?.[optIndex]
  const tone = TONE_WORDS[label]
  const hanzi = fromTable?.hanzi ?? tone?.hanzi ?? hanziFromPinyin(label)
  const meaningVi =
    fromTable?.meaningVi ??
    tone?.meaningVi ??
    (hanzi ? lookupHskWord(hanzi)?.meaningVi : undefined)
  const rawPinyin = fromTable?.rawPinyin ?? tone?.rawPinyin
  return { hanzi, meaningVi, rawPinyin }
}

export function enrichMinimalPairNode(node: PuzzleNode): PuzzleNode {
  if (node.type !== 'AUDIO_MINIMAL_PAIR' || !node.options?.length) return node
  const options = node.options.map((opt, i) => {
    if (opt.hanzi && opt.meaningVi) return opt
    const meta = metaFor(node, i, opt.label)
    return {
      ...opt,
      hanzi: opt.hanzi ?? meta.hanzi,
      rawPinyin: opt.rawPinyin ?? meta.rawPinyin,
      meaningVi: opt.meaningVi ?? meta.meaningVi,
    }
  })
  return { ...node, options }
}