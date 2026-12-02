import type { ReactElement } from 'react'

/** Rasterize ASCII pixel grids to crisp SVG rects (design lib.py port). */
export function renderPixelSvg(
  rows: string[],
  palette: Record<string, string>,
  className = '',
  _extraAttrs: Record<string, string> = {},
): ReactElement {
  const h = rows.length
  const w = Math.max(...rows.map((r) => r.length))
  const rects: ReactElement[] = []
  for (let y = 0; y < rows.length; y++) {
    const r = rows[y]!
    let x = 0
    while (x < r.length) {
      const c = r[x]!
      if (c in palette) {
        let x2 = x
        while (x2 < r.length && r[x2] === c) x2++
        rects.push(
          <rect key={`${y}-${x}`} x={x} y={y} width={x2 - x} height={1} fill={palette[c]} />,
        )
        x = x2
      } else {
        x++
      }
    }
  }
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {rects}
    </svg>
  )
}

export function mirrorRows(half: string[]): string[] {
  return half.map((r) => r + [...r].reverse().join(''))
}