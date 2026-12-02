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
import { NodeHead } from '../ds/NodeHead'
import { BossBar } from '../ds/BossBar'
import { Hearts } from '../ds/Hearts'
import { PixelArt } from '../art/pixel/PixelArt'
import { SceneBackdrop } from '../art/SceneBackdrop'
import type { NodeType } from '../types/game'
import { NodeReviewPanel } from '../components/NodeReviewPanel'
import { useVoiceGenderShortcut, voiceGenderLabel } from '../hooks/useVoiceGenderShortcut'

export function GameScreen() {
  const nodeIndex = useGameStore((s) => s.nodeIndex)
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
  const reviewing = useGameStore((s) => s.reviewing)
  const viewNodeIndex = useGameStore((s) => s.viewNodeIndex)
  const nodeAttempts = useGameStore((s) => s.nodeAttempts)
  const hp = useGameStore((s) => s.hp)
  const bossHp = useGameStore((s) => s.bossHp)
  const settings = useSettingsStore()
  const voiceGender = useSettingsStore((s) => s.voiceGender)
  const expiredOnce = useRef(false)

  useVoiceGenderShortcut(!paused)
  const reviewFocusRef = useRef<HTMLElement>(null)

  const playNode = ch?.nodes[nodeIndex]
  const displayIdx = viewNodeIndex ?? nodeIndex
  const displayNode = ch?.nodes[displayIdx] ?? playNode
  const isReviewing = viewNodeIndex !== null
  const segment = playNode && ch ? nodeSegment(ch, playNode) : 'challenge'
  const isWarmup = segment === 'warmup'

  const limitMs =
    playNode && !nodeResolved
      ? getEffectiveTimeLimitMs(
          playNode,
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

  useNodeAudioGate(isReviewing ? null : playNode ?? null, paused, nodeResolved)

  useEffect(() => {
    expiredOnce.current = false
  }, [playNode?.id])

  useEffect(() => {
    if (viewNodeIndex != null) {
      reviewFocusRef.current?.focus({ preventScroll: true })
    }
  }, [viewNodeIndex])

  const onExpire = useCallback(() => {
    if (!playNode || nodeResolved || expiredOnce.current || paused || isReviewing) return
    expiredOnce.current = true
    sfxError()
    void playCorrectAnswerForNode(playNode)
    onNodeFail(playNode, 'timeout')
  }, [playNode, nodeResolved, onNodeFail, paused, isReviewing])

  const timePct = useTimer(
    limitMs,
    timerStartedAt,
    timerCarryMs,
    !nodeResolved && !!limitMs && !paused && !isReviewing,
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
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        e.stopPropagation()
        useGameStore.getState().goReviewBack()
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        e.stopPropagation()
        useGameStore.getState().goReviewForward()
        return
      }
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        e.preventDefault()
        if (isReviewing) {
          useGameStore.getState().exitReview()
          return
        }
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
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [
    paused,
    nodeResolved,
    advanceNode,
    openPause,
    resumeFromPause,
    resetCurrentNode,
    setScreen,
    isReviewing,
  ])

  if (!displayNode || !ch) {
    return (
      <div className="screen">
        <div className="wrap panel" style={{ margin: '1.5rem' }}>
          Không tìm thấy ải.
        </div>
      </div>
    )
  }

  const isSuccess = lastMessage?.startsWith('Chính xác')
  const isFail =
    lastMessage && !isSuccess && (lastMessage.includes('Sai') || lastMessage.includes('Hết giờ'))
  const dockKind = nodeResolved ? (isSuccess ? 'ok' : isFail ? 'bad' : 'info') : 'neutral'

  const bossStart = ch.nodes.findIndex((n) => ch.bossNodeIds.includes(n.id))
  const progressTotal = bossStart === -1 ? ch.nodes.length : bossStart
  const progressDone = Math.min(nodeIndex, progressTotal - 1)

  return (
    <div className="screen is-fluid">
      <GameHud
        timePct={timePct}
        timeLimitMs={limitMs}
        paused={paused}
        title={isBoss ? `Boss · ${ch.title}` : ch.title}
        subtitle={segmentLabel(segment)}
      />

      {isBoss ? (
        <div className="wrap" style={{ paddingTop: '0.75rem' }}>
          <BossStage
            playerPose={combatFx.player}
            bossLabel={ch.mapLabel}
            hp={hp}
            maxHp={settings.hp}
            bossHp={bossHp}
            maxBoss={settings.bossHp}
          />
        </div>
      ) : null}

      <main className="wrap stack" style={{ flex: 1, paddingTop: '1rem', paddingBottom: '1rem' }} data-testid="content-column">
        <NodeHead
          type={(isReviewing ? displayNode : playNode)!.type as NodeType}
          done={progressDone}
          current={displayIdx}
          total={Math.max(progressTotal, 1)}
          chipVariant={isBoss ? 'red' : 'gold'}
        />
        {isReviewing ? (
          <NodeReviewPanel ref={reviewFocusRef} node={displayNode} attempt={nodeAttempts[displayNode.id]} />
        ) : (
          <div className={isBoss ? 'answers' : undefined} style={isBoss ? { gap: '0.5rem' } : undefined}>
            <NodeRenderer
              node={playNode!}
              timeLimitSec={limitMs ? Math.round(limitMs / 1000) : undefined}
              paused={paused || reviewing}
              compactAnswers={isBoss}
            />
          </div>
        )}
        {reviewing ? (
          <p className="t-small" style={{ color: 'var(--sky)' }} role="status">
            Đang xem lại câu {displayIdx + 1}. Đồng hồ tạm dừng. <kbd className="key inline">→</kbd> quay lại câu hiện tại.
          </p>
        ) : null}
        {getAudioFallbackHint() ? (
          <p className="t-small" style={{ color: 'var(--gold)' }} role="status">
            {getAudioFallbackHint()}
          </p>
        ) : null}
      </main>

      <FeedbackDock
        kind={dockKind}
        title={nodeResolved && lastMessage ? lastMessage.replace(/\s*\[.*$/g, '') : undefined}
        detail={
          nodeResolved
            ? `R nghe · V ${voiceGenderLabel(voiceGender)} · Tab giải · Enter tiếp · ← →`
            : `V ${voiceGenderLabel(voiceGender)} · ← → xem lại`
        }
        primaryAction={
          nodeResolved ? { label: 'Tiếp tục', onClick: () => advanceNode(), keyHint: 'Enter' } : undefined
        }
        secondaryActions={
          <DsButton variant="ghost" onClick={() => openPause()} keyHint="Esc">
            Tạm dừng
          </DsButton>
        }
      />

      <ExplanationPanel node={playNode ?? displayNode} open={explanationOpen && !isReviewing} />
      <PauseOverlay />
    </div>
  )
}

function BossStage({
  playerPose,
  bossLabel,
  hp,
  maxHp,
  bossHp,
  maxBoss,
}: {
  playerPose: 'idle' | 'hit' | 'celebrate'
  bossLabel: string
  hp: number
  maxHp: number
  bossHp: number
  maxBoss: number
}) {
  const filled = Math.round((bossHp / Math.max(1, maxBoss)) * 20)
  return (
    <div className="stage" style={{ height: '11rem' }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <SceneBackdrop width={240} height={90} moon={false} pagoda />
      </div>
      <div className="tag l">
        <div className="t-cap faint">Đệ tử (bạn)</div>
        <Hearts current={hp} max={maxHp} />
      </div>
      <div className="tag r" style={{ width: '46%' }}>
        <div className="row" style={{ marginBottom: '0.3rem' }}>
          <b className="px">{bossLabel}</b>
          <div style={{ flex: 1 }} />
          <span className="mono t-small" style={{ color: 'var(--rose)', fontWeight: 700 }}>
            {bossHp}/{maxBoss} ♥
          </span>
        </div>
        <BossBar filled={filled} />
      </div>
      <div className="actor" style={{ left: '12%', width: '5.5rem' }}>
        <PixelArt name="player" />
      </div>
      <div className="actor" style={{ right: '14%', width: '7rem' }}>
        <PixelArt name="boss" />
      </div>
      {playerPose === 'hit' ? (
        <div className="dmg" style={{ right: '34%', top: '46%' }}>
          −1 ♥ ✦
        </div>
      ) : null}
    </div>
  )
}