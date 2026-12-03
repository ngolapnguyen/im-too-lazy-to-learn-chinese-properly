export type LayoutBox = { id: string; x: number; y: number; w: number; h: number }

export function boxesOverlap(a: LayoutBox, b: LayoutBox, pad = 2): boolean {
  return a.x + a.w - pad > b.x + pad && b.x + b.w - pad > a.x + pad && a.y + a.h - pad > b.y + pad && b.y + b.h - pad > a.y + pad
}

export function assertLayoutDisjoint(boxes: LayoutBox[], forbidPairs: [string, string][]): string[] {
  const byId = Object.fromEntries(boxes.map((b) => [b.id, b]))
  const errs: string[] = []
  for (const [a, b] of forbidPairs) {
    const A = byId[a]
    const B = byId[b]
    if (A && B && boxesOverlap(A, B)) errs.push(`${a} overlaps ${b}`)
  }
  return errs
}