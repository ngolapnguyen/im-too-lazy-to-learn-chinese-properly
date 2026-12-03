import { PlayScreen } from '../components/play/PlayScreen'
import { useGameSessionStore } from '../store/gameSessionStore'
import { SceneBackdrop } from '../art/SceneBackdrop'
import { useGameStore } from '../store/gameStore'

export function GamePlayRoute() {
  const cfg = useGameSessionStore((s) => s.currentLaunch())
  const chapterId = useGameSessionStore((s) => s.chapterId)
  const selected = useGameStore((s) => s.selectedChapterId)
  return (
    <div className="game-shell viewport-stage" data-testid="game-shell">
      <SceneBackdrop className="game-scene-bg" pagoda moon />
      <header className="game-chrome-head row" style={{ justifyContent: 'space-between', padding: '0.5rem 1rem' }}>
        <span className="chip sky">Võ đường · {chapterId ?? selected ?? '—'}</span>
        <span className="t-small faint">Esc: tạm dừng</span>
      </header>
      {cfg ? <PlayScreen key={`${cfg.mode}-${cfg.seed}`} cfg={cfg} /> : null}
    </div>
  )
}