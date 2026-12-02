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
import { AppChrome } from '../components/layout/AppChrome'
import { PauseOverlay } from '../components/PauseOverlay'
import { useGameplayCursor } from '../hooks/useGameplayCursor'
import { AcademyShell } from '../components/layout/AcademyShell'
import { themeForChapter } from '../art/SceneBackground'
import { nodeSegment, segmentLabel } from '../lib/chapterFlow'
import { DiscipleSprite } from '../art/sprites/DiscipleSprite'
import { BossArenaSprite } from '../art/sprites/BossArenaSprite'
import { useNodeAudioGate } from '../hooks/useNodeAudioGate'
import { getAudioFallbackHint } from '../lib/audio'
import { shouldReduceMotion } from '../lib/motion'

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
  const settings = useSettingsStore()
  const expiredOnce = useRef(false)
  const gameplayRootRef = useRef<HTMLDivElement>(null)

  const segment = node && ch ? nodeSegment(ch, node) : 'challenge'
  const isWarmup = segment === 'warmup'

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
          isWarmup,
        )
      : undefined

  const gameplayActive = !nodeResolved && !paused && !!node

  useNodeAudioGate(node, paused, nodeResolved)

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

  if (!node || !ch) {
    return <div className="p-8 pixel-plaque m-6">Không tìm thấy ải.</div>
  }

  const showReveal =
    nodeResolved &&
    settings.showPinyinAfterMistake &&
    lastMessage !== null &&
    !lastMessage.startsWith('Chính xác')

  const bossVariant = ch.theme === 'library' ? 'master' : 'beast'
  const screenShake = useGameStore((s) => s.screenShake)
  const shakeClass =
    screenShake && !shouldReduceMotion() ? 'screen-shake' : ''
  const isSuccess = lastMessage?.startsWith('Chính xác')
  const isFail =
    lastMessage && !isSuccess && (lastMessage.includes('Sai') || lastMessage.includes('Hết giờ'))

  return (
    <AcademyShell theme={themeForChapter(selectedChapterId)}>
      <AppChrome
        config={{
          pause: true,
          settings: true,
          back: { label: 'Bản đồ', onClick: () => useGameStore.getState().setScreen('chapter-select') },
        }}
      />
      <Hud timePct={timePct} timeLimitMs={limitMs} />
      <div className="px-4 py-2 text-center text-xs text-[var(--gold)] uppercase tracking-widest">
        {segmentLabel(segment)}
      </div>
      {isBoss ? (
        <CombatArena
          bossState={combatFx.boss}
          playerPose={combatFx.player}
          variant={bossVariant}
        />
      ) : null}
      <div
        ref={gameplayRootRef}
        className={`flex-1 overflow-auto relative gameplay-root ${shakeClass} ${isFail ? 'feedback-bad' : ''} ${isSuccess ? 'feedback-ok' : ''}`}
      >
        <div className="flex justify-around items-end px-4 py-2 max-w-lg mx-auto">
          {!isBoss ? (
            <DiscipleSprite pose={combatFx.player === 'hit' ? 'hit' : combatFx.player === 'celebrate' ? 'celebrate' : 'idle'} />
          ) : null}
        </div>
        <NodeRenderer node={node} timeLimitSec={limitMs ? Math.round(limitMs / 1000) : undefined} paused={paused} />
        {showReveal ? <AnswerReveal node={node} /> : null}
        {getAudioFallbackHint() ? (
          <p className="px-6 text-xs text-[var(--lantern)] font-body mb-1" role="status">
            {getAudioFallbackHint()}
          </p>
        ) : null}
        {lastMessage ? (
          <div
            className={`px-6 pb-2 pixel-plaque mx-4 mb-2 text-sm font-body border-4 ${
              isSuccess ? 'border-[var(--jade)]' : isFail ? 'border-[var(--vermilion)]' : 'border-[var(--gold)]'
            }`}
            role="status"
            aria-live="polite"
          >
            <span aria-hidden>{isSuccess ? '✓ ' : isFail ? '✕ ' : ''}</span>
            {lastMessage}
          </div>
        ) : null}
        <SuccessBurstWatcher />
      </div>
      <ExplanationPanel node={node} open={explanationOpen} />
      <PauseOverlay />
    </AcademyShell>
  )
}

function CombatArena({
  bossState,
  playerPose,
  variant,
}: {
  bossState: 'idle' | 'hit' | 'attack' | 'defeat'
  playerPose: 'idle' | 'hit' | 'celebrate'
  variant: 'beast' | 'master'
}) {
  return (
    <div className="flex items-center justify-between px-8 py-3 border-y-4 border-[var(--vermilion-dark)] bg-[#1a1030]/80">
      <DiscipleSprite pose={playerPose} />
      <BossArenaSprite state={bossState} variant={variant} />
    </div>
  )
}