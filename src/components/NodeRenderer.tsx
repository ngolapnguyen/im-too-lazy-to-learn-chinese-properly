import type { PuzzleNode } from '../types/game'
import { AudioMinimalPairNode } from './nodes/AudioMinimalPairNode'
import { StrictPinyinTypingNode } from './nodes/StrictPinyinTypingNode'
import { RadicalCraftingNode } from './nodes/RadicalCraftingNode'
import { VisualDiscriminationNode } from './nodes/VisualDiscriminationNode'

export function NodeRenderer({ node }: { node: PuzzleNode }) {
  switch (node.type) {
    case 'AUDIO_MINIMAL_PAIR':
      return <AudioMinimalPairNode node={node} />
    case 'STRICT_PINYIN_TYPING':
      return <StrictPinyinTypingNode node={node} />
    case 'RADICAL_CRAFTING':
      return <RadicalCraftingNode node={node} />
    case 'VISUAL_DISCRIMINATION':
      return <VisualDiscriminationNode node={node} />
    default:
      return (
        <div className="p-6 text-[var(--danger)]">
          Loại nút chưa có trong Phase 1: {node.type}
        </div>
      )
  }
}