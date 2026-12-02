import { parseSyllableToken, type ToneNumber } from './pinyinParser'

const ACCENT_TONES: { chars: string; tone: ToneNumber }[] = [
  { chars: 'āēīōūǖĀĒĪŌŪǕ', tone: 1 },
  { chars: 'áéíóúǘÁÉÍÓÚǗ', tone: 2 },
  { chars: 'ǎěǐǒǔǚǍĚǏǑǓǙ', tone: 3 },
  { chars: 'àèìòùǜÀÈÌÒÙǛ', tone: 4 },
]

function detectToneFromMarked(label: string): ToneNumber {
  for (const row of ACCENT_TONES) {
    for (const ch of label) {
      if (row.chars.includes(ch)) return row.tone
    }
  }
  const digit = label.match(/([1-5])$/)
  if (digit) return Number(digit[1]) as ToneNumber
  return 5
}

const TONE_NAME: Record<ToneNumber, string> = {
  1: 'thanh 1 · cao bằng',
  2: 'thanh 2 · lên',
  3: 'thanh 3 · xuống rồi lên',
  4: 'thanh 4 · xuống',
  5: 'thanh nhẹ',
}

export function toneFromPinyin(label: string): ToneNumber {
  const withDigit = parseSyllableToken(label).tone
  if (withDigit !== 5 || /[1-5]$/.test(label)) return withDigit
  return detectToneFromMarked(label)
}

export function toneSubText(label: string): string {
  const tone = toneFromPinyin(label)
  return TONE_NAME[tone]
}