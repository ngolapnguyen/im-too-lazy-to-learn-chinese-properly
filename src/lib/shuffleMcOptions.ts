import type { NodeOption } from '../types/game'
import { createRng, hashString32 } from './seededRng'

const BINDINGS = ['1', '2', '3', '4'] as const

function fisherYates<T>(rng: ReturnType<typeof createRng>, arr: readonly T[]): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = rng.int(i + 1)
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Shuffle MC options and reassign display keys 1–4 (seed = nodeId + attempt ordinal). */
export function shuffleMcOptions<T extends NodeOption>(
  options: readonly T[],
  seedMaterial: string,
): T[] {
  if (options.length <= 1) return [...options]
  const rng = createRng(hashString32(seedMaterial))
  const shuffled = fisherYates(rng, options)
  return shuffled.map((opt, i) => ({
    ...opt,
    keyBinding: BINDINGS[i] ?? opt.keyBinding,
  }))
}

export function correctBindingAfterShuffle(options: readonly NodeOption[]): string | undefined {
  return options.find((o) => o.isCorrect)?.keyBinding
}