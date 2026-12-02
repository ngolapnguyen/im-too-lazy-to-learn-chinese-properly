import pinyinMap from './pinyinSpeakHanzi.json'
import { getAudioManifest } from './audioManifestLoader'
import { makeAudioEntryId } from './audioId'

type VoiceMap = Record<string, string>
type Manifest = {
  files: Record<string, string>
  bySpeakText: VoiceMap | { female: VoiceMap; male: VoiceMap }
  byHanziRaw: VoiceMap | { female: VoiceMap; male: VoiceMap }
}

function manifest(): Manifest {
  return getAudioManifest() as Manifest
}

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

function maps() {
  const m = manifest()
  return {
    bySpeakText: pickVoiceMap(m.bySpeakText),
    byHanziRaw: pickVoiceMap(m.byHanziRaw),
    files: m.files,
  }
}

export function labelToSpeakText(label: string): string {
  if (/[\u4e00-\u9fff]/.test(label)) return label
  const key = label.toLowerCase().replace(/\s+/g, '')
  const mapped = (pinyinMap as Record<string, string>)[key]
  return mapped ?? label
}

function normalizeRaw(raw?: string): string | undefined {
  if (!raw) return undefined
  return raw.replace(/\s+/g, '').replace(/'/g, '')
}

/** Resolves a playable URL from manifest (female default). */
export function resolveAudioUrl(opts: {
  speakText?: string
  hanzi?: string
  rawPinyin?: string
  pinyin?: string
  label?: string
}): string | undefined {
  const fromLabel = opts.label ? labelToSpeakText(opts.label) : undefined
  const speak = opts.speakText ?? opts.hanzi ?? fromLabel ?? opts.pinyin ?? ''
  if (!speak) return undefined
  const rawKey = normalizeRaw(opts.rawPinyin)
  const { files, byHanziRaw, bySpeakText } = maps()
  const id = makeAudioEntryId(speak, rawKey)
  if (files[id]) return files[id]
  if (opts.hanzi && rawKey && byHanziRaw[`${opts.hanzi}|${rawKey}`]) {
    return byHanziRaw[`${opts.hanzi}|${rawKey}`]
  }
  if (opts.hanzi && byHanziRaw[opts.hanzi]) return byHanziRaw[opts.hanzi]
  if (bySpeakText[speak]) return bySpeakText[speak]
  if (fromLabel && bySpeakText[fromLabel]) return bySpeakText[fromLabel]
  return undefined
}

export function audioUrlIsPlayable(url: string | undefined): boolean {
  return typeof url === 'string' && url.length > 0 && (url.startsWith('/audio/') || url.startsWith('http'))
}