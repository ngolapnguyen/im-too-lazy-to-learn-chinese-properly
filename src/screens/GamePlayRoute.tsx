import { PlayScreen } from '../components/play/PlayScreen'
import { useGameSessionStore } from '../store/gameSessionStore'
export function GamePlayRoute() {
  const cfg = useGameSessionStore((s) => s.currentLaunch())
  return (
    <div className="game-shell viewport-stage" data-testid="game-shell">
      <header className="game-chrome-head row">
        <span className="t-small faint" style={{ marginLeft: 'auto' }}>
          Esc: tạm dừng
        </span>
      </header>
      {cfg ? <PlayScreen key={`${cfg.mode}-${cfg.seed}`} cfg={cfg} /> : null}
    </div>
  )
}