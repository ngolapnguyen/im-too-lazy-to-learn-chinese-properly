export type PixelPalette = Record<string, string>

export function mirror(half: string[]): string[] {
  return half.map((r) => r + [...r].reverse().join(''))
}

export type PixelRect = { x: number; y: number; width: number; height: number; fill: string }

export function gridRects(rows: string[], palette: PixelPalette): PixelRect[] {
  const out: PixelRect[] = []
  for (let y = 0; y < rows.length; y++) {
    const r = rows[y]!
    let x = 0
    while (x < r.length) {
      const c = r[x]!
      const fill = palette[c]
      if (fill) {
        let x2 = x
        while (x2 < r.length && r[x2] === c) x2++
        out.push({ x, y, width: x2 - x, height: 1, fill })
        x = x2
      } else {
        x++
      }
    }
  }
  return out
}

export function gridViewBox(rows: string[]): { w: number; h: number } {
  const widths = rows.map((r) => r.length)
  return { w: widths.length ? Math.max(...widths) : 0, h: rows.length }
}