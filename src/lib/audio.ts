import pinyinMap from './pinyinSpeakHanzi.json'
import { getAudioManifest } from './audioManifestLoader'
import { makeAudioEntryId } from './audioId'
import { useSettingsStore } from '../store/settingsStore'

type VoiceMap = Record<string, string>
type Manifest = {
  files: Record<string, string>
  bySpeakText: VoiceMap | { female: VoiceMap; male: VoiceMap }
  byHanziRaw: VoiceMap | { female: VoiceMap; male: VoiceMap }
}

function m(): Manifest {
  return getAudioManifest() as Manifest
}

const audioBase = (import.meta.env.VITE_AUDIO_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

function withBase(url: string | undefined): string | undefined {
  if (!url) return undefined
  if (url.startsWith('http') || !audioBase) return url
  return `${audioBase}${url}`
}

function activeVoice(): 'female' | 'male' {
  return useSettingsStore.getState().voiceGender ?? 'female'
}

function isNestedVoiceMap(
  field: Manifest['bySpeakText'] | Manifest['byHanziRaw'],
): field is { female: VoiceMap; male: VoiceMap } {
  return (
    typeof field === 'object' &&
    field !== null &&
    'female' in field &&
    'male' in field &&
    typeof (field as { female: unknown }).female === 'object' &&
    typeof (field as { male: unknown }).male === 'object'
  )
}

function voiceMap(
  field: Manifest['bySpeakText'] | Manifest['byHanziRaw'],
): VoiceMap | undefined {
  if (!field) return undefined
  if (isNestedVoiceMap(field)) {
    const g = activeVoice()
    return field[g] ?? field.female
  }
  return field as VoiceMap
}

const cache = new Map<string, HTMLAudioElement>()
let lastFallbackHintAt = 0

export type AudioPlayResult = {
  usedFallback: boolean
}

function labelToSpeak(label: string): string {
  if (/[\u4e00-\u9fff]/.test(label)) return label
  const key = label.toLowerCase().replace(/\s+/g, '')
  const mapped = (pinyinMap as Record<string, string>)[key]
  return mapped ?? label
}

export function resolveAudioUrl(opts: {
  audioUrl?: string
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  label?: string
}): string | undefined {
  if (opts.audioUrl) return withBase(opts.audioUrl)
  const speak =
    opts.hanzi ??
    (opts.label ? labelToSpeak(opts.label) : labelToSpeak(opts.pinyin ?? opts.rawPinyin ?? ''))
  if (!speak) return undefined
  const id = makeAudioEntryId(speak, opts.rawPinyin ?? opts.pinyin)
  const man = m()
  const byHanzi = voiceMap(man.byHanziRaw)
  const bySpeak = voiceMap(man.bySpeakText)
  const maleId = `${id}__male`
  const files = man.files
  const pick =
    (activeVoice() === 'male' ? files[maleId] : undefined) ??
    files[id] ??
    (opts.hanzi && opts.rawPinyin ? byHanzi?.[`${opts.hanzi}|${opts.rawPinyin}`] : undefined) ??
    (opts.hanzi ? byHanzi?.[opts.hanzi] : undefined) ??
    bySpeak?.[speak]
  return withBase(pick)
}

function volumeScale(): number {
  const { soundMuted, voiceVolume } = useSettingsStore.getState()
  return soundMuted ? 0 : voiceVolume
}

function playbackRateScale(override?: number): number {
  const { voiceRate } = useSettingsStore.getState()
  return override ?? voiceRate ?? 1
}

function getOrCreateAudio(url: string): HTMLAudioElement {
  let el = cache.get(url)
  if (!el) {
    el = new Audio(url)
    el.preload = 'auto'
    cache.set(url, el)
  }
  return el
}

/** Preload clip; resolves when enough data to play without delay. */
export async function preloadAudioUrl(url: string): Promise<void> {
  if (typeof window === 'undefined') return
  const audio = getOrCreateAudio(url)
  audio.volume = volumeScale()
  if (audio.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) return

  return new Promise((resolve, reject) => {
    const done = () => {
      cleanup()
      resolve()
    }
    const fail = () => {
      cleanup()
      reject(new Error(`preload failed: ${url}`))
    }
    const cleanup = () => {
      audio.removeEventListener('canplaythrough', done)
      audio.removeEventListener('error', fail)
    }
    audio.addEventListener('canplaythrough', done, { once: true })
    audio.addEventListener('error', fail, { once: true })
    audio.load()
  })
}

export async function preloadNodePrompt(node: {
  prompt: { audioUrl?: string; hanzi?: string; pinyin?: string; rawPinyin?: string }
}): Promise<AudioPlayResult> {
  const url = resolveAudioUrl(node.prompt)
  if (!url) return { usedFallback: true }
  try {
    await preloadAudioUrl(url)
    return { usedFallback: false }
  } catch {
    return { usedFallback: true }
  }
}

let speechVoices: SpeechSynthesisVoice[] = []

function refreshVoices(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    speechVoices = window.speechSynthesis.getVoices()
  }
}

if (typeof window !== 'undefined') {
  refreshVoices()
  window.speechSynthesis?.addEventListener('voiceschanged', refreshVoices)
}

function pickZhVoice(): SpeechSynthesisVoice | undefined {
  return (
    speechVoices.find((v) => v.lang === 'zh-CN') ??
    speechVoices.find((v) => v.lang.startsWith('zh'))
  )
}

export function getAudioFallbackHint(): string | null {
  if (Date.now() - lastFallbackHintAt > 8000) return null
  return 'Đang dùng giọng máy (Web Speech) — file MP3 thiếu. Chạy npm run generate-audio.'
}

async function playSpeechFallback(text: string): Promise<void> {
  lastFallbackHintAt = Date.now()
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  return new Promise((resolve) => {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    const voice = pickZhVoice()
    if (voice) utter.voice = voice
    utter.rate = 0.85
    utter.onend = () => resolve()
    utter.onerror = () => resolve()
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  })
}

export async function playNodeAudio(opts: {
  audioUrl?: string
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  label?: string
  playbackRate?: number
}): Promise<AudioPlayResult> {
  const url = resolveAudioUrl(opts)
  const vol = volumeScale()
  const rate = playbackRateScale(opts.playbackRate)

  if (url && typeof window !== 'undefined') {
    try {
      const audio = getOrCreateAudio(url)
      audio.volume = vol
      audio.playbackRate = rate
      audio.currentTime = 0
      await audio.play()
      return { usedFallback: false }
    } catch {
      /* fall through */
    }
  }

  const text = opts.hanzi ?? labelToSpeak(opts.pinyin ?? '')
  if (text) await playSpeechFallback(text)
  return { usedFallback: true }
}

export async function playOptionAudio(
  audioUrl: string | undefined,
  label: string,
  opts?: { playbackRate?: number },
): Promise<AudioPlayResult> {
  return playNodeAudio({ audioUrl, label, pinyin: label, playbackRate: opts?.playbackRate })
}

export function speakLabelVi(label: string): string {
  return `Nghe: ${label}`
}