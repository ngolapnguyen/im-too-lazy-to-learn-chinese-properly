import { parseSyllableToken, type ToneNumber } from './pinyinParser'

const INITIALS = [
  'zh',
  'ch',
  'sh',
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'z',
  'c',
  's',
  'r',
  'y',
  'w',
] as const

export type SlotPiece = { initial: string; final: string; tone: string }

export function splitSyllableParts(token: string): SlotPiece {
  const trimmed = token.trim().toLowerCase()
  if (!trimmed) return { initial: '_', final: '_', tone: '_' }

  let toneDigit = ''
  let letters = trimmed
  const last = trimmed.at(-1)
  if (last && '12345'.includes(last)) {
    toneDigit = last
    letters = trimmed.slice(0, -1)
  }

  let initial = ''
  let rest = letters
  for (const ini of INITIALS) {
    if (rest.startsWith(ini)) {
      initial = ini
      rest = rest.slice(ini.length)
      break
    }
  }

  const final = rest || '_'
  const tone = toneDigit || '_'
  const displayInitial = initial || (rest ? '∅' : '_')
  return { initial: displayInitial, final, tone }
}

/** Active slot inferred from incomplete syllable at end of input. */
export function activeSlotFromInput(input: string): 'initial' | 'final' | 'tone' {
  const parts = input.trim().split(/\s+/)
  const cur = parts[parts.length - 1] ?? ''
  if (!cur) return 'initial'
  const { final, tone } = splitSyllableParts(cur)
  if (tone === '_') return 'tone'
  if (final === '_' || final === '∅') return 'final'
  return 'initial'
}

export function currentSyllableToken(input: string): string {
  const parts = input.trim().split(/\s+/)
  return parts[parts.length - 1] ?? ''
}

export function toneFromToken(token: string): ToneNumber | undefined {
  const t = parseSyllableToken(token.endsWith(' ') ? token.trim() + '5' : token || 'a5').tone
  return t
}