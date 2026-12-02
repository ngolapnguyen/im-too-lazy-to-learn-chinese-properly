import type { PuzzleNode } from '../types/game'
import { AudioMinimalPairNode } from './nodes/AudioMinimalPairNode'
import { StrictPinyinTypingNode } from './nodes/StrictPinyinTypingNode'
import { RadicalCraftingNode } from './nodes/RadicalCraftingNode'
import { VisualDiscriminationNode } from './nodes/VisualDiscriminationNode'

export function NodeRenderer({
  node,
  timeLimitSec,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  switch (node.type) {
    case 'AUDIO_MINIMAL_PAIR':
      return <AudioMinimalPairNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'STRICT_PINYIN_TYPING':
      return <StrictPinyinTypingNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'RADICAL_CRAFTING':
      return <RadicalCraftingNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'VISUAL_DISCRIMINATION':
      return <VisualDiscriminationNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    default:
      return (
        <div className="p-6 pixel-panel m-6 text-[var(--pixel-danger)]">
          Loại nút chưa có trong Phase 1: {node.type}
        </div>
      )
  }
}