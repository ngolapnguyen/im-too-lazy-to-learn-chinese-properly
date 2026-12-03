import { useCallback, useEffect, useRef } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { hintLinesForContext } from '../lib/keymap/catalog'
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
  const reviewing = useGameStore((s) => s.reviewing)
  const viewNodeIndex = useGameStore((s) => s.viewNodeIndex)
  const nodeAttempts = useGameStore((s) => s.nodeAttempts)
  const hp = useGameStore((s) => s.hp)
  const bossHp = useGameStore((s) => s.bossHp)
  const settings = useSettingsStore()
  const expiredOnce = useRef(false)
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

  const touchMcNodeAttempt = useGameStore((s) => s.touchMcNodeAttempt)
  const mcSeedPrimed = useRef<string | null>(null)

  useEffect(() => {
    expiredOnce.current = false
    mcSeedPrimed.current = null
  }, [playNode?.id])

  useEffect(() => {
    if (isReviewing || !playNode?.options?.length) return
    if (mcSeedPrimed.current === playNode.id) return
    mcSeedPrimed.current = playNode.id
    touchMcNodeAttempt(playNode.id)
  }, [isReviewing, playNode?.id, playNode?.options?.length, touchMcNodeAttempt])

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

  useKeyLayer(
    'playing.review',
    KEY_LAYER_PRIORITY.playingReview,
    (e) => {
      if (paused) return false
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        useGameStore.getState().goReviewBack()
        return true
      }
      if (e.key === 'ArrowRight' && viewNodeIndex !== null) {
        e.preventDefault()
        useGameStore.getState().goReviewForward()
        return true
      }
      if (e.key === 'Escape' && isReviewing) {
        e.preventDefault()
        useGameStore.getState().exitReview()
        return true
      }
      return false
    },
    !paused,
  )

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
    <div className="screen is-fluid learning-shell game-shell">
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

      <main className="wrap game-stage" data-testid="content-column">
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
          <div
            className={`game-stage__play ${isBoss ? 'answers' : ''}`}
            style={isBoss ? { gap: '0.5rem' } : undefined}
          >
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
            ? hintLinesForContext('playing.quiz')
                .filter((l) => /Space|Enter|Tab|←/.test(l))
                .join(' · ')
            : isReviewing
              ? hintLinesForContext('playing.review').join(' · ')
              : undefined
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