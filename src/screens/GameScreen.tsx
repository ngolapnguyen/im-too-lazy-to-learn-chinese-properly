import { useCallback, useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { Hud } from '../components/Hud'
import { NodeRenderer } from '../components/NodeRenderer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { useTimer } from '../hooks/useTimer'
import { sfxError } from '../lib/sfx'

export function GameScreen() {
  const node = useGameStore((s) => s.currentNode())
  const explanationOpen = useGameStore((s) => s.explanationOpen)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const timerStartedAt = useGameStore((s) => s.timerStartedAt)
  const advanceNode = useGameStore((s) => s.advanceNode)
  const onNodeFail = useGameStore((s) => s.onNodeFail)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const lastMessage = useGameStore((s) => s.lastMessage)

  const onExpire = useCallback(() => {
    if (!node || nodeResolved) return
    sfxError()
    onNodeFail(node, 'timeout')
  }, [node, nodeResolved, onNodeFail])

  const timePct = useTimer(node?.timeLimitMs, timerStartedAt, !nodeResolved, onExpire)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || !nodeResolved) return
      e.preventDefault()
      advanceNode()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nodeResolved, advanceNode])

  if (!node) {
    return <MissingNode />
  }

  return (
    <div className="min-h-full flex flex-col">
      <Hud timePct={timePct} />
      <div className="flex-1 overflow-auto">
        {isBoss ? (
          <div className="bg-[#2a1010] border-b border-red-900 px-4 py-2 text-red-400 text-sm">
            ⚠ BOSS — không gợi ý · thời gian ngắn hơn
          </div>
        ) : null}
        <NodeRenderer node={node} />
        {lastMessage && !lastMessage.includes('Bạn gõ') ? (
          <div className="px-6 pb-2 text-[var(--success)]">{lastMessage}</div>
        ) : null}
      </div>
      <ExplanationPanel node={node} open={explanationOpen} />
    </div>
  )
}

function MissingNode() {
  return <div className="p-8">Không tìm thấy nút puzzle.</div>
}