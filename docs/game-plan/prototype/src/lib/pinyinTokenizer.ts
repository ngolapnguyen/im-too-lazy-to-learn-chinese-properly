/** Split raw pinyin input into syllable tokens (letters + optional tone digit). */

export function tokenizePinyinCompact(compact: string): string[] {
  const s = compact.trim().toLowerCase()
  if (!s) return []
  const tokens: string[] = []
  let i = 0
  while (i < s.length) {
    const start = i
    while (i < s.length && /[a-zv]/.test(s[i]!)) i++
    const letters = s.slice(start, i)
    let tone = ''
    if (i < s.length && '12345'.includes(s[i]!)) {
      tone = s[i]!
      i++
    }
    if (letters || tone) tokens.push(letters + tone)
    else i++
  }
  return tokens
}

/**
 * Accepts spaced (`ni3 hao3`) or concatenated (`ni3hao3`) input.
 */
export function splitPinyinTokens(input: string): string[] {
  const trimmed = input.trim().toLowerCase()
  if (!trimmed) return []
  if (/\s/.test(trimmed)) {
    return trimmed.split(/\s+/).filter(Boolean)
  }
  return tokenizePinyinCompact(trimmed)
}

export function syllableHasTone(token: string): boolean {
  const last = token.at(-1)
  return !!last && '12345'.includes(last)
}