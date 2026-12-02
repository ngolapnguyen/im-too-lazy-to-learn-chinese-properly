import { useCallback, useEffect, useRef } from 'react'
import { useGameStore } from '../store/gameStore'
import { NodeRenderer } from '../components/NodeRenderer'
import { ExplanationPanel } from '../components/ExplanationPanel'
import { useTimer } from '../hooks/useTimer'
import { getEffectiveTimeLimitMs } from '../lib/gameLogic'
import { playCorrectAnswerForNode } from '../lib/nodeResolution'
import { sfxError } from '../lib/sfx'
import { useSettingsStore } from '../store/settingsStore'
import { PauseOverlay } from '../components/PauseOverlay'
import { nodeSegment, segmentLabel } from '../lib/chapterFlow'
import { useNodeAudioGate } from '../hooks/useNodeAudioGate'
import { getAudioFallbackHint } from '../lib/audio'
import { GameHud } from '../ds/GameHud'
import { FeedbackDock } from '../ds/FeedbackDock'
import { DsButton } from '../ds/Button'
import { BossArenaSprite } from '../art/sprites/BossArenaSprite'
import { DiscipleSprite } from '../art/sprites/DiscipleSprite'

export function GameScreen() {
  const node = useGameStore((s) => s.currentNode())
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const ch = chapters.find((c) => c.id === selectedChapterId)
  const explanationOpen = useGameStore((s) => s.explanationOpen)
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const timerStartedAt = useGameStore((s) => s.timerStartedAt)
  const timerCarryMs = useGameStore((s) => s.timerCarryMs)
  const paused = useGameStore((s) => s.paused)
  const combatFx = useGameStore((s) => s.combatFx)
  const advanceNode = useGameStore((s) => s.advanceNode)
  const onNodeFail = useGameStore((s) => s.onNodeFail)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const lastMessage = useGameStore((s) => s.lastMessage)
  const openPause = useGameStore((s) => s.openPause)
  const resumeFromPause = useGameStore((s) => s.resumeFromPause)
  const resetCurrentNode = useGameStore((s) => s.resetCurrentNode)
  const setScreen = useGameStore((s) => s.setScreen)
  const settings = useSettingsStore()
  const expiredOnce = useRef(false)

  const segment = node && ch ? nodeSegment(ch, node) : 'challenge'
  const isWarmup = segment === 'warmup'

  const limitMs =
    node && !nodeResolved
      ? getEffectiveTimeLimitMs(
          node,
          {
            difficulty: settings.difficulty,
            timeMultiplier: settings.timeMultiplier,
            timerOn: settings.timerOn,
            practiceMode: settings.practiceMode,
          },
          isBoss,
          isWarmup,
        )
      : undefined

  useNodeAudioGate(node, paused, nodeResolved)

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
        if (e.key === 'm' || e.key === 'M') {
          e.preventDefault()
          useGameStore.getState().closePause()
          setScreen('chapter-select')
        }
        if (e.key === 's' || e.key === 'S') {
          e.preventDefault()
          useGameStore.getState().closePause()
          setScreen('settings')
        }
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
  }, [paused, nodeResolved, advanceNode, openPause, resumeFromPause, resetCurrentNode, setScreen])

  if (!node || !ch) {
    return (
      <div className="screen">
        <div className="wrap panel m-6">Không tìm thấy ải.</div>
      </div>
    )
  }

  const isSuccess = lastMessage?.startsWith('Chính xác')
  const isFail =
    lastMessage && !isSuccess && (lastMessage.includes('Sai') || lastMessage.includes('Hết giờ'))
  const bossVariant = ch.theme === 'library' ? 'master' : 'beast'
  const dockKind = nodeResolved ? (isSuccess ? 'ok' : isFail ? 'bad' : 'info') : 'neutral'

  return (
    <div className="screen">
      <GameHud
        timePct={timePct}
        timeLimitMs={limitMs}
        paused={paused}
        title={ch.title}
        subtitle={segmentLabel(segment)}
      />

      {isBoss ? (
        <div className="wrap" style={{ paddingTop: '0.75rem' }}>
          <div
            className="panel"
            style={{ minHeight: '11rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
          >
            <DiscipleSprite pose={combatFx.player === 'hit' ? 'hit' : combatFx.player === 'celebrate' ? 'celebrate' : 'idle'} />
            <BossArenaSprite state={combatFx.boss} variant={bossVariant} />
          </div>
        </div>
      ) : null}

      <main
        className="wrap stack"
        style={{ flex: 1, paddingTop: '1rem', paddingBottom: '1rem' }}
        data-testid="content-column"
      >
        <div className="node-head row" style={{ justifyContent: 'space-between' }}>
          <span className="chip sky">{node.type.replace(/_/g, ' ')}</span>
          <span className="t-cap faint">{node.id}</span>
        </div>
        <NodeRenderer node={node} timeLimitSec={limitMs ? Math.round(limitMs / 1000) : undefined} paused={paused} />
        {getAudioFallbackHint() ? (
          <p className="t-small" style={{ color: 'var(--gold)' }} role="status">
            {getAudioFallbackHint()}
          </p>
        ) : null}
      </main>

      <FeedbackDock
        kind={dockKind}
        title={nodeResolved && lastMessage ? lastMessage.replace(/\s*\[.*$/g, '') : undefined}
        detail={nodeResolved ? 'R nghe lại · Tab giải thích · Enter tiếp' : undefined}
        primaryAction={
          nodeResolved
            ? { label: 'Tiếp tục', onClick: () => advanceNode(), keyHint: 'Enter' }
            : undefined
        }
        secondaryActions={
          <DsButton variant="ghost" onClick={() => openPause()} keyHint="Esc">
            Tạm dừng
          </DsButton>
        }
      />

      <ExplanationPanel node={node} open={explanationOpen} />
      <PauseOverlay />
    </div>
  )
}