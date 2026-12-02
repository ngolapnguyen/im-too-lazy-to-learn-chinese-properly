/** Normalized pitch level 1 (low) – 5 (high), x ∈ [0, 1]. */
export const TONE_PATH: Record<1 | 2 | 3 | 4 | 5, [number, number][]> = {
  1: [
    [0, 5],
    [1, 5],
  ],
  2: [
    [0, 3],
    [1, 5],
  ],
  3: [
    [0, 2],
    [0.45, 1],
    [1, 4],
  ],
  4: [
    [0, 5],
    [1, 1],
  ],
  5: [
    [0, 3],
    [1, 3],
  ],
}

export const PITCH_PASS_THRESHOLD = 75

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function yAt(path: [number, number][], x: number): number {
  if (path.length === 0) return 3
  if (x <= path[0]![0]) return path[0]![1]
  const last = path[path.length - 1]!
  if (x >= last[0]) return last[1]
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i]!
    const b = path[i + 1]!
    if (x >= a[0] && x <= b[0]) {
      const t = (x - a[0]) / (b[0] - a[0] || 1)
      return lerp(a[1], b[1], t)
    }
  }
  return last[1]
}

/** Resample a tone contour to n evenly spaced points (x, y). */
export function sampleToneEnvelope(tone: 1 | 2 | 3 | 4 | 5, n = 8): [number, number][] {
  const path: [number, number][] =
    tone === 3
      ? [
          [0, 2],
          [0.25, 1.4],
          [0.5, 1.2],
          [0.75, 2.6],
          [1, 4],
        ]
      : TONE_PATH[tone]
  const out: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1 || 1)
    out.push([x, yAt(path, x)] as [number, number])
  }
  return out
}

/** Simple DTW between two equal-length y sequences; returns mean path cost. */
function dtwDistance(a: number[], b: number[]): number {
  const n = a.length
  const m = b.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(Infinity))
  dp[0]![0] = 0
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = Math.abs(a[i - 1]! - b[j - 1]!)
      dp[i]![j] = cost + Math.min(dp[i - 1]![j]!, dp[i]![j - 1]!, dp[i - 1]![j - 1]!)
    }
  }
  return dp[n]![m]! / (n + m)
}

/**
 * Map user pitch envelope to similarity 0–100 vs reference tone.
 * Falls back to MSE on resampled envelopes when lengths differ.
 */
export function comparePitchSimilarity(
  user: [number, number][],
  tone: 1 | 2 | 3 | 4 | 5,
): number {
  if (user.length < 2) return 0
  const ref = sampleToneEnvelope(tone, 8)
  const userY = user.map((p) => p[1])
  const refY = ref.map((p) => p[1])

  let uy = userY
  if (userY.length !== refY.length) {
    const resampled: number[] = []
    for (let i = 0; i < refY.length; i++) {
      const x = i / (refY.length - 1 || 1)
      const srcIdx = x * (user.length - 1)
      const lo = Math.floor(srcIdx)
      const hi = Math.min(user.length - 1, lo + 1)
      const t = srcIdx - lo
      resampled.push(lerp(user[lo]![1], user[hi]![1], t))
    }
    uy = resampled
  }

  const dtw = dtwDistance(uy, refY)
  const mse = uy.reduce((s, y, i) => s + (y - refY[i]!) ** 2, 0) / uy.length
  const blend = dtw * 0.55 + Math.sqrt(mse) * 0.45
  const maxErr = 4
  const pct = Math.round(Math.max(0, Math.min(100, 100 * (1 - blend / maxErr))))
  return pct
}

/** Map RMS / pitch estimates (Hz) into 1–5 scale using relative min–max. */
export function normalizePitchSamples(freqs: number[]): [number, number][] {
  const valid = freqs.filter((f) => f > 60 && f < 500)
  if (valid.length === 0) {
    return freqs.map((_, i, arr) => [i / Math.max(1, arr.length - 1), 3] as [number, number])
  }
  const lo = Math.min(...valid)
  const hi = Math.max(...valid)
  const span = hi - lo || 1
  return freqs.map((f, i) => {
    const t = i / Math.max(1, freqs.length - 1)
    if (f < 60) return [t, 3] as [number, number]
    const norm = 1 + ((f - lo) / span) * 4
    return [t, Math.max(1, Math.min(5, norm))] as [number, number]
  })
}