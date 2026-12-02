import type { Chapter, PuzzleNode } from '../types/game'
import pinyinMap from './pinyinSpeakHanzi.json'
import manifest from '../data/audioManifest.json'
import { makeAudioEntryId } from './audioId'

type VoiceMap = Record<string, string>
type Manifest = {
  files: Record<string, string>
  bySpeakText: VoiceMap | { female: VoiceMap; male: VoiceMap }
  byHanziRaw: VoiceMap | { female: VoiceMap; male: VoiceMap }
}

const m = manifest as Manifest

function pickVoiceMap(field: Manifest['bySpeakText'] | Manifest['byHanziRaw']): VoiceMap {
  if (
    typeof field === 'object' &&
    field !== null &&
    'female' in field &&
    'male' in field &&
    typeof (field as { female: unknown }).female === 'object'
  ) {
    return (field as { female: VoiceMap }).female
  }
  return field as VoiceMap
}

const bySpeakText = pickVoiceMap(m.bySpeakText)
const byHanziRaw = pickVoiceMap(m.byHanziRaw)

function labelToSpeak(label: string): string {
  if (/[\u4e00-\u9fff]/.test(label)) return label
  const key = label.toLowerCase().replace(/\s+/g, '')
  const mapped = (pinyinMap as Record<string, string>)[key]
  return mapped ?? label
}

function urlForSpeak(speakText: string, rawPinyin?: string, hanzi?: string): string | undefined {
  const id = makeAudioEntryId(speakText, rawPinyin)
  if (m.files[id]) return m.files[id]
  if (hanzi && rawPinyin && byHanziRaw[`${hanzi}|${rawPinyin}`]) {
    return byHanziRaw[`${hanzi}|${rawPinyin}`]
  }
  if (hanzi && byHanziRaw[hanzi]) return byHanziRaw[hanzi]
  if (bySpeakText[speakText]) return bySpeakText[speakText]
  return undefined
}

function patchNode(node: PuzzleNode): PuzzleNode {
  const p = { ...node.prompt }
  if (!p.audioUrl && p.hanzi) {
    p.audioUrl = urlForSpeak(p.hanzi, p.rawPinyin, p.hanzi)
  } else if (!p.audioUrl && (p.pinyin || p.rawPinyin)) {
    const speak = labelToSpeak(p.pinyin ?? p.rawPinyin ?? '')
    p.audioUrl = urlForSpeak(speak, p.rawPinyin, p.hanzi)
  }

  const options = node.options?.map((opt) => {
    const speak = labelToSpeak(opt.label)
    const audioUrl =
      opt.audioUrl ?? urlForSpeak(speak, undefined, /[\u4e00-\u9fff]/.test(opt.label) ? opt.label : speak)
    return { ...opt, audioUrl }
  })

  let cloze = node.cloze
  if (cloze && p.hanzi && !cloze.contextAudio) {
    const url = urlForSpeak(p.hanzi, p.rawPinyin, p.hanzi)
    if (url) cloze = { ...cloze, contextAudio: url }
  }

  return { ...node, prompt: p, options, cloze }
}

export function applyAudioUrls(chapterList: Chapter[]): Chapter[] {
  return chapterList.map((ch) => ({
    ...ch,
    nodes: ch.nodes.map(patchNode),
  }))
}