/** WCAG relative luminance + contrast ratio (sRGB). */

function channel(c: number) {
  const x = c / 255
  return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(r: number, g: number, b: number): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

export function contrastRatio(l1: number, l2: number): number {
  const [a, b] = l1 >= l2 ? [l1, l2] : [l2, l1]
  return (a + 0.05) / (b + 0.05)
}

const NAMED: Record<string, string> = {
  '#0D0A14': '#0D0A14',
  '#1E1830': '#1E1830',
  '#2B2347': '#2B2347',
  '#F6F0E4': '#F6F0E4',
}

export function parseCssColor(input: string): [number, number, number] | null {
  const trimmed = input.trim().toLowerCase()
  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1)
    if (hex.length === 3) {
      const r = parseInt(hex[0]! + hex[0], 16)
      const g = parseInt(hex[1]! + hex[1], 16)
      const b = parseInt(hex[2]! + hex[2], 16)
      return [r, g, b]
    }
    if (hex.length === 6) {
      return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)]
    }
  }
  const m = trimmed.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/)
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])]
  const named = NAMED[trimmed.toUpperCase()]
  if (named) return parseCssColor(named)
  return null
}

export function contrastRatioFromRgb(fg: [number, number, number], bg: [number, number, number]): number {
  return contrastRatio(relativeLuminance(...fg), relativeLuminance(...bg))
}