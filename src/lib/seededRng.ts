/** mulberry32 — tiny deterministic PRNG. Same seed => same sequence. */
export function createRng(seed: number) {
  let a = seed >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    int: (maxExclusive: number) => Math.floor(next() * maxExclusive),
    pick<T>(arr: readonly T[]): T {
      if (arr.length === 0) throw new Error('pick from empty')
      return arr[Math.floor(next() * arr.length)] as T
    },
  }
}

export type Rng = ReturnType<typeof createRng>

/** FNV-1a 32-bit string hash for stable seeds. */
export function hashString32(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}