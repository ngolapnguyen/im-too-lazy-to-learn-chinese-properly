import { useMemo } from 'react'
import type { NodeOption, PuzzleNode } from '../types/game'
import { shuffleMcOptions } from '../lib/shuffleMcOptions'
import { useGameStore } from '../store/gameStore'

/** Plan seed material: node id + attempt ordinal (per chapter session visits). */
export function mcShuffleSeed(nodeId: string, attemptOrdinal: number) {
  return `${nodeId}:${attemptOrdinal}`
}

export function useShuffledMcOptions(node: PuzzleNode): NodeOption[] | undefined {
  const attemptOrdinal = useGameStore((s) => s.nodeMcAttempt[node.id] ?? 0)
  return useMemo(() => {
    if (!node.options?.length) return undefined
    return shuffleMcOptions(node.options, mcShuffleSeed(node.id, attemptOrdinal))
  }, [node.id, node.options, attemptOrdinal])
}