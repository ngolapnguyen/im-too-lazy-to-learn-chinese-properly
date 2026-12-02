import { splitPinyinTokens, syllableHasTone } from './pinyinTokenizer'

export type ToneNumber = 1 | 2 | 3 | 4 | 5

export { splitPinyinTokens, syllableHasTone, tokenizePinyinCompact } from './pinyinTokenizer'

export interface ParsedSyllable {
  /** Lowercase letters with ü as v internally before display */
  nucleus: string
  tone: ToneNumber
  raw: string
  marked: string
}

export type CompareResult =
  | { ok: true }
  | {
      ok: false
      kind: 'syllable_mismatch' | 'tone_mismatch' | 'length_mismatch'
      userMarked: string
      expectedMarked: string
      syllableIndex: number
      userSyllable?: ParsedSyllable
      expectedSyllable?: ParsedSyllable
    }

const VOWELS = 'aeiouüv' as const

/** index = tone number 1–5 */
const TONE_MAP: Record<string, [string, string, string, string, string, string]> = {
  a: ['', 'ā', 'á', 'ǎ', 'à', 'a'],
  e: ['', 'ē', 'é', 'ě', 'è', 'e'],
  i: ['', 'ī', 'í', 'ǐ', 'ì', 'i'],
  o: ['', 'ō', 'ó', 'ǒ', 'ò', 'o'],
  u: ['', 'ū', 'ú', 'ǔ', 'ù', 'u'],
  ü: ['', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
  v: ['', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
}

function toneLabelVi(tone: ToneNumber): string {
  if (tone === 5) return 'Thanh nhẹ (5)'
  return `Thanh ${tone}`
}

/** j/q/x/y + u uses plain u; elsewhere v → ü in marked output */
function normalizeNucleus(nucleus: string): string {
  const lower = nucleus.toLowerCase()
  if (/^[jqxy]u/.test(lower) || /^[jqxy]u$/.test(lower)) {
    return lower.replace(/v/g, 'u')
  }
  return lower.replace(/v/g, 'ü')
}

function splitToneDigit(s: string): { letters: string; tone: ToneNumber } {
  const trimmed = s.trim().toLowerCase()
  if (!trimmed) return { letters: '', tone: 5 }
  const last = trimmed.at(-1)
  if (last && '12345'.includes(last)) {
    return { letters: trimmed.slice(0, -1), tone: Number(last) as ToneNumber }
  }
  return { letters: trimmed, tone: 5 }
}

function findToneVowelIndex(nucleus: string): number {
  const n = nucleus
  const hasA = n.includes('a')
  const hasO = n.includes('o')
  const hasE = n.includes('e')
  if (hasA) return n.indexOf('a')
  if (hasO) return n.indexOf('o')
  if (hasE) return n.indexOf('e')

  const iIdx = n.indexOf('i')
  const uIdx = n.indexOf('u')
  const üIdx = n.indexOf('ü')

  if (iIdx !== -1 && uIdx !== -1) {
    if (iIdx < uIdx) return uIdx // iu → mark u
    return iIdx // ui → mark i
  }
  if (üIdx !== -1) return üIdx
  if (uIdx !== -1) return uIdx
  if (iIdx !== -1) return iIdx
  return -1
}

export function applyToneMark(nucleus: string, tone: ToneNumber): string {
  const n = normalizeNucleus(nucleus)
  if (!n) return ''
  if (tone === 5) return n

  const idx = findToneVowelIndex(n)
  if (idx === -1) return n

  const ch = n[idx]!
  const mapKey = ch === 'ü' ? 'ü' : ch
  const map = TONE_MAP[mapKey]
  if (!map) return n

  const marked = map[tone] ?? map[0]!
  return n.slice(0, idx) + marked + n.slice(idx + 1)
}

export function parseSyllableToken(token: string): ParsedSyllable {
  const { letters, tone } = splitToneDigit(token)
  const nucleus = normalizeNucleus(letters)
  const marked = applyToneMark(letters, tone)
  return { nucleus, tone, raw: token.trim().toLowerCase(), marked }
}

export function parsePinyinInput(input: string): ParsedSyllable[] {
  return splitPinyinTokens(input).map(parseSyllableToken)
}

/** Marked preview; incomplete syllable (no tone digit) shown as raw letters. */
export function renderMarkedPinyin(input: string): string {
  return splitPinyinTokens(input)
    .map((token) => {
      if (!syllableHasTone(token)) return token.replace(/[1-5]/g, '')
      return parseSyllableToken(token).marked
    })
    .join(' ')
}

/** Compare user raw input (with tone numbers) to expected marked or raw pinyin */
export function comparePinyinInput(
  userInput: string,
  expected: { rawPinyin?: string; pinyin?: string },
): CompareResult {
  const expectedRaw =
    expected.rawPinyin ??
    markedToRawWithTones(expected.pinyin ?? '') ??
    ''

  const userSyllables = parsePinyinInput(userInput)
  const expectedSyllables = parsePinyinInput(expectedRaw)

  if (userSyllables.length !== expectedSyllables.length) {
    return {
      ok: false,
      kind: 'length_mismatch',
      userMarked: renderMarkedPinyin(userInput),
      expectedMarked: expectedSyllables.map((s) => s.marked).join(' '),
      syllableIndex: 0,
    }
  }

  for (let i = 0; i < expectedSyllables.length; i++) {
    const u = userSyllables[i]!
    const e = expectedSyllables[i]!
    const uBase = stripToneForCompare(u.nucleus)
    const eBase = stripToneForCompare(e.nucleus)
    if (uBase !== eBase) {
      return {
        ok: false,
        kind: 'syllable_mismatch',
        userMarked: renderMarkedPinyin(userInput),
        expectedMarked: expectedSyllables.map((s) => s.marked).join(' '),
        syllableIndex: i,
        userSyllable: u,
        expectedSyllable: e,
      }
    }
    if (u.tone !== e.tone) {
      return {
        ok: false,
        kind: 'tone_mismatch',
        userMarked: renderMarkedPinyin(userInput),
        expectedMarked: expectedSyllables.map((s) => s.marked).join(' '),
        syllableIndex: i,
        userSyllable: u,
        expectedSyllable: e,
      }
    }
  }

  return { ok: true }
}

function stripToneForCompare(nucleus: string): string {
  return nucleus
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

/** Best-effort: nǐ hǎo → ni3 hao3 */
export function markedToRawWithTones(marked: string): string {
  const tokens = marked.trim().split(/\s+/)
  return tokens
    .map((t) => {
      const tone = detectToneFromMarkedSyllable(t)
      const bare = stripToneForCompare(
        t.replace(/ü/g, 'v').replace(/ǖ|ǘ|ǚ|ǜ/g, 'v'),
      )
      const withV = bare.includes('u') && /[jqxy]/.test(bare) ? bare : bare
      return tone === 5 ? withV : `${withV}${tone}`
    })
    .join(' ')
}

function detectToneFromMarkedSyllable(syl: string): ToneNumber {
  for (const ch of syl) {
    for (const forms of Object.values(TONE_MAP)) {
      const idx = forms.indexOf(ch)
      if (idx >= 2) return idx as ToneNumber
    }
  }
  return 5
}

export function formatCompareMessageVi(result: Extract<CompareResult, { ok: false }>): string {
  if (result.kind === 'length_mismatch') {
    return `Số âm tiết không khớp. Bạn gõ: ${result.userMarked} | Đáp án đúng: ${result.expectedMarked}`
  }
  if (result.kind === 'syllable_mismatch') {
    const u = result.userSyllable
    const e = result.expectedSyllable
    return `Sai âm tiết (vị trí ${result.syllableIndex + 1}). Bạn gõ: ${result.userMarked} | Đáp án đúng: ${result.expectedMarked}${
      u && e ? ` — ${u.marked} (${toneLabelVi(u.tone)}) vs ${e.marked} (${toneLabelVi(e.tone)})` : ''
    }`
  }
  const u = result.userSyllable!
  const e = result.expectedSyllable!
  return `Bạn gõ: ${u.marked} (${toneLabelVi(u.tone)}) | Đáp án đúng: ${e.marked} (${toneLabelVi(e.tone)})`
}

export function isValidPinyinChar(char: string, afterJqxy: boolean): boolean {
  if (char >= 'a' && char <= 'z') return true
  if (char >= '0' && char <= '9') return true
  if (char === ' ' || char === 'v') return true
  if (!afterJqxy && char === 'u') return true
  return false
}

export { toneLabelVi, VOWELS }