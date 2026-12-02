import { useCallback, useEffect, useRef } from 'react'
import { useGameStore } from '../store/gameStore'
import { Hud } from '../components/Hud'
import { NodeRenderer } from '../components/NodeRenderer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { AnswerReveal } from '../components/AnswerReveal'
import { useTimer } from '../hooks/useTimer'
import { getEffectiveTimeLimitMs } from '../lib/gameLogic'
import { playCorrectAnswerForNode } from '../lib/nodeResolution'
import { sfxError } from '../lib/sfx'
import { useSettingsStore } from '../store/settingsStore'
import { SuccessBurstWatcher } from '../components/effects/PixelBurst'
import { BossSprite } from '../components/BossSprite'
import { AppChrome } from '../components/layout/AppChrome'
import { PauseOverlay } from '../components/PauseOverlay'
import { useGameplayCursor } from '../hooks/useGameplayCursor'

export function GameScreen() {
  const node = useGameStore((s) => s.currentNode())
  const explanationOpen = useGameStore((s) => s.explanationOpen)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const timerStartedAt = useGameStore((s) => s.timerStartedAt)
  const timerCarryMs = useGameStore((s) => s.timerCarryMs)
  const paused = useGameStore((s) => s.paused)
  const advanceNode = useGameStore((s) => s.advanceNode)
  const onNodeFail = useGameStore((s) => s.onNodeFail)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const lastMessage = useGameStore((s) => s.lastMessage)
  const openPause = useGameStore((s) => s.openPause)
  const resumeFromPause = useGameStore((s) => s.resumeFromPause)
  const resetCurrentNode = useGameStore((s) => s.resetCurrentNode)
  const settings = useSettingsStore()
  const expiredOnce = useRef(false)
  const gameplayRootRef = useRef<HTMLDivElement>(null)

  const limitMs =
    node && !nodeResolved
      ? getEffectiveTimeLimitMs(
          node,
          {
            difficulty: settings.difficulty,
            timeMultiplier: settings.timeMultiplier,
            timerEnabled: settings.timerEnabled,
            practiceMode: settings.practiceMode,
          },
          isBoss,
        )
      : undefined

  const gameplayActive = !nodeResolved && !paused && !!node

  useGameplayCursor(gameplayActive && !!limitMs, gameplayRootRef)

  useEffect(() => {
    expiredOnce.current = false
  }, [node?.id])

  const onExpire = useCallback(() => {
    if (!node || nodeResolved || expiredOnce.current || paused) return
    expiredOnce.current = true
    sfxError()
    void playCorrectAnswerForNode(node)
    onNodeFail(node, 'timeout')
  }, [node, nodeResolved, onNodeFail, paused])

  const timePct = useTimer(
    limitMs,
    timerStartedAt,
    timerCarryMs,
    !nodeResolved && !!limitMs && !paused,
    onExpire,
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused) {
        if (e.key === 'Enter') {
          e.preventDefault()
          resumeFromPause()
        }
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
          e.preventDefault()
          resumeFromPause()
        }
        return
      }
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if ((e.target as HTMLElement).closest('[data-ui-chrome]')) return
        e.preventDefault()
        openPause()
        return
      }
      if (e.shiftKey && e.key === 'Escape') {
        e.preventDefault()
        resetCurrentNode()
      }
      if (e.key === 'Enter' && nodeResolved) {
        e.preventDefault()
        advanceNode()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paused, nodeResolved, advanceNode, openPause, resumeFromPause, resetCurrentNode])

  if (!node) {
    return <div className="p-8 pixel-panel m-6">Không tìm thấy nút puzzle.</div>
  }

  const showReveal =
    nodeResolved &&
    settings.showPinyinAfterMistake &&
    lastMessage !== null &&
    !lastMessage.startsWith('Chính xác')

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome
        config={{
          pause: true,
          settings: true,
          back: { label: 'Bản đồ', onClick: () => useGameStore.getState().setScreen('chapter-select') },
        }}
      />
      <Hud timePct={timePct} timeLimitMs={limitMs} />
      <div
        ref={gameplayRootRef}
        className="flex-1 overflow-auto relative gameplay-root"
        data-gameplay-root=""
      >
        {isBoss ? <BossBanner /> : null}
        <NodeRenderer
          node={node}
          timeLimitSec={limitMs ? Math.round(limitMs / 1000) : undefined}
          paused={paused}
        />
        {showReveal ? <AnswerReveal node={node} /> : null}
        {lastMessage ? (
          <div className="px-6 pb-2 pixel-banner mx-4 mb-2 text-sm">{lastMessage}</div>
        ) : null}
        <SuccessBurstWatcher />
      </div>
      <ExplanationPanel node={node} open={explanationOpen} />
      <PauseOverlay />
    </div>
  )
}

function BossBanner() {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b-4 border-[var(--pixel-danger)] bg-[#2a1030]">
      <span className="text-[var(--pixel-danger)] text-xs">⚔ BOSS</span>
      <BossSprite />
    </div>
  )
}