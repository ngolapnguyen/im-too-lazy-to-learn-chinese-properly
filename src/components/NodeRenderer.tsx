import type { PuzzleNode } from '../types/game'
import { AudioMinimalPairNode } from './nodes/AudioMinimalPairNode'
import { StrictPinyinTypingNode } from './nodes/StrictPinyinTypingNode'
import { RadicalCraftingNode } from './nodes/RadicalCraftingNode'
import { VisualDiscriminationNode } from './nodes/VisualDiscriminationNode'
import { ToneSpeakingNode } from './nodes/ToneSpeakingNode'
import { ClozeContextNode } from './nodes/ClozeContextNode'
import { TokenReorderNode } from './nodes/TokenReorderNode'
import { SyntaxBugHuntNode } from './nodes/SyntaxBugHuntNode'

export function NodeRenderer({
  node,
  timeLimitSec,
  paused = false,
  compactAnswers = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
  compactAnswers?: boolean
}) {
  const compact = compactAnswers
  switch (node.type) {
    case 'AUDIO_MINIMAL_PAIR':
      return (
        <AudioMinimalPairNode node={node} timeLimitSec={timeLimitSec} paused={paused} compact={compact} />
      )
    case 'STRICT_PINYIN_TYPING':
      return <StrictPinyinTypingNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'RADICAL_CRAFTING':
      return <RadicalCraftingNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'VISUAL_DISCRIMINATION':
      return (
        <VisualDiscriminationNode node={node} timeLimitSec={timeLimitSec} paused={paused} compact={compact} />
      )
    case 'TONE_SPEAKING_CHECK':
      return <ToneSpeakingNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'CLOZE_CONTEXT_TYPING':
      return <ClozeContextNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'TOKEN_REORDER':
      return <TokenReorderNode node={node} timeLimitSec={timeLimitSec} paused={paused} />
    case 'SYNTAX_BUG_HUNT':
      return (
        <SyntaxBugHuntNode node={node} timeLimitSec={timeLimitSec} paused={paused} compact={compact} />
      )
    default: {
      const _exhaustive: never = node.type
      return (
        <div className="panel">
          <p className="t-body">Loại câu chưa hỗ trợ: {String(_exhaustive)}</p>
        </div>
      )
    }
  }
}