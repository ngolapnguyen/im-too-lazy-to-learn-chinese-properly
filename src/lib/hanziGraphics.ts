/** Make Me a Hanzi graphics.txt line format (ARPHIC / skishore/makemeahanzi). */

export type HanziGraphicsRecord = {
  character: string
  strokes: string[]
  medians: number[][][]
}

export function parseGraphicsLine(line: string): HanziGraphicsRecord | null {
  const trimmed = line.trim()
  if (!trimmed) return null
  const row = JSON.parse(trimmed) as HanziGraphicsRecord
  if (!row.character || !Array.isArray(row.strokes) || !Array.isArray(row.medians)) return null
  return row
}

/** SVG path `d` from one median polyline (coordinates in makemeahanzi space). */
export function medianPolylineToPath(median: number[][]): string {
  if (!median.length) return ''
  const [first, ...rest] = median
  let d = `M ${first![0]} ${first![1]}`
  for (const [x, y] of rest) d += ` L ${x} ${y}`
  return d
}

/** Approximate polyline length for stroke-dash animation. */
export function polylineLength(median: number[][]): number {
  let len = 0
  for (let i = 1; i < median.length; i++) {
    const a = median[i - 1]
    const b = median[i]
    if (!a || !b || a.length < 2 || b.length < 2) continue
    const dx = b[0]! - a[0]!
    const dy = b[1]! - a[1]!
    len += Math.hypot(dx, dy)
  }
  return len
}

export function medianPaths(record: HanziGraphicsRecord): string[] {
  return record.medians.map((m) => medianPolylineToPath(m))
}

export const HANZI_GRAPHICS_VIEWBOX = '0 0 1024 900'