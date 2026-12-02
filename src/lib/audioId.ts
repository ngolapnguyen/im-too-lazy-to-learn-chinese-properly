/** FNV-1a 32-bit — works in browser and Node (matches catalog ids). */
function fnv1a(str: string): string {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

/** Stable id / filename stem for manifest + MP3. */
export function makeAudioEntryId(speakText: string, rawPinyin?: string): string {
  const py = (rawPinyin ?? 'x').replace(/\s+/g, '-').replace(/'/g, '')
  const hz = speakText.replace(/\s+/g, '')
  const hash = fnv1a(`${py}__${hz}`)
  return `${py}__${hz.slice(0, 12)}__${hash}`
}