/** CPython-compatible MT19937 (random.Random) for deterministic scene stars/ridges. */
const N = 624
const M = 397
const MATRIX_A = 0x9908b0df
const UPPER_MASK = 0x80000000
const LOWER_MASK = 0x7fffffff

const u32 = (n: number) => n >>> 0
const imul = (a: number, b: number) => Math.imul(a, b)

export class PyRandom {
  private mt = new Uint32Array(N)
  private mti = N + 1

  constructor(seed: number) {
    const init_key = [u32(seed)]
    this.mt[0] = 19650218
    for (let i = 1; i < N; i++) {
      const x = u32(this.mt[i - 1]! ^ (this.mt[i - 1]! >>> 30))
      this.mt[i] = u32(imul(1812433253, x) + i)
    }

    let i = 1
    let j = 0
    let k = N > init_key.length ? N : init_key.length
    for (; k > 0; k--) {
      const x = u32(this.mt[i - 1]! ^ (this.mt[i - 1]! >>> 30))
      this.mt[i] = u32(u32(this.mt[i]! ^ imul(1664525, x)) + init_key[j]! + j)
      i++
      j++
      if (i >= N) {
        this.mt[0] = this.mt[N - 1]!
        i = 1
      }
      if (j >= init_key.length) j = 0
    }

    for (k = N - 1; k > 0; k--) {
      const x = u32(this.mt[i - 1]! ^ (this.mt[i - 1]! >>> 30))
      this.mt[i] = u32(u32(this.mt[i]! ^ imul(1566083941, x)) - i)
      i++
      if (i >= N) {
        this.mt[0] = this.mt[N - 1]!
        i = 1
      }
    }

    this.mt[0] = 0x80000000
    this.mti = N
  }

  private twist(): void {
    for (let i = 0; i < N; i++) {
      const y = u32((this.mt[i]! & UPPER_MASK) + (this.mt[(i + 1) % N]! & LOWER_MASK))
      this.mt[i] = this.mt[(i + M) % N]! ^ (y >>> 1) ^ (y & 1 ? MATRIX_A : 0)
    }
    this.mti = 0
  }

  private genrandInt32(): number {
    if (this.mti >= N) this.twist()

    let y = this.mt[this.mti]!
    this.mti++
    y ^= y >>> 11
    y ^= (y << 7) & 0x9d2c5680
    y ^= (y << 15) & 0xefc60000
    y ^= y >>> 18
    return y >>> 0
  }

  random(): number {
    return this.genrandInt32() / 4294967296
  }

  getrandbits(k: number): number {
    if (k <= 0) return 0
    if (k <= 32) return this.genrandInt32() >>> (32 - k)
    throw new Error('getrandbits > 32 not needed for scene')
  }

  randbelow(n: number): number {
    const k = 32 - Math.clz32(n)
    let r = this.getrandbits(k)
    while (r >= n) r = this.getrandbits(k)
    return r
  }

  randrange(n: number): number {
    return this.randbelow(n)
  }

  choice<T>(items: readonly T[]): T {
    return items[this.randbelow(items.length)]!
  }
}