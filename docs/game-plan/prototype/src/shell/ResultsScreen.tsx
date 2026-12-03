import type { GameResult } from '../game/contract'
import { gradesFromResult } from '../game/fsrsMapping'
import { NUMBER_ITEMS } from '../content/levelNumbers'
import { DUEL_ITEMS } from '../content/levelDuel'
import { useKeyLayer } from './useKeyLayer'
import { PRIORITY } from './keyRouter'

const byId = new Map([...NUMBER_ITEMS, ...DUEL_ITEMS].map((i) => [i.id, i]))
const KIND_VI = { tone: 'sai thanh', syllable: 'sai âm', escaped: 'để lọt', unknown_target: 'trượt', timeout: 'chậm, bị đánh', wrong_pick: 'chọn sai', block_fail: 'đỡ hụt chiêu tủ' } as const

export function ResultsScreen(p: { duel?: boolean; result: GameResult; onReplay: () => void; onTheory: () => void; onMenu: () => void }) {
  const r = p.result
  const grades = gradesFromResult(r)
  useKeyLayer('results', PRIORITY.screen, (e) => {
    if (e.key === 'Enter') return p.onReplay(), true
    if (e.key.toLowerCase() === 't') return p.onTheory(), true
    if (e.key === 'Escape') return p.onMenu(), true
    return false
  })
  const again = Object.entries(grades).filter(([, g]) => g === 'Again')
  return (
    <div className="screen" data-testid="results">
      <div className="card">
        <h2 className="px" data-testid="outcome">
          {r.outcome === 'win' ? (p.duel ? 'THẮNG!' : 'Phá ải!') : r.outcome === 'quit' ? 'Đã bỏ trận' : p.duel ? 'BẠI TRẬN' : 'Thất thủ…'}
        </h2>
        <div className="stats">
          <div className="stat">
            Điểm<b data-testid="score">{r.score}</b>
          </div>
          <div className="stat">
            Liên hoàn<b>{r.maxCombo}</b>
          </div>
          <div className="stat">
            {p.duel ? 'Máu còn' : 'Tim còn'}<b>{r.hpLeft}</b>
          </div>
          <div className="stat">
            Thời gian<b>{Math.round(r.durationMs / 1000)}s</b>
          </div>
        </div>
        <div>
          <b>Ôn lại (FSRS: Again):</b>{' '}
          {again.length === 0
            ? 'không có'
            : again.map(([id]) => (
                <span key={id} style={{ marginRight: 12 }}>
                  <span className="hz">{byId.get(id)?.hanzi}</span> <span className="py">{byId.get(id)?.pinyin}</span>
                </span>
              ))}
        </div>
        <ul className="mistakes" data-testid="mistakes">
          {r.mistakes.map((m, i) => (
            <li key={i}>
              <span className="hz">{byId.get(m.itemId)?.hanzi}</span> · {KIND_VI[m.kind]}
              {m.typed ? (
                <>
                  {' '}
                  · {m.kind === "wrong_pick" || m.kind === "block_fail" ? "chọn" : "gõ"} <span className="py">{m.typed}</span>
                </>
              ) : null}{' '}
              · đúng: <span className="py">{m.expected}</span>
            </li>
          ))}
        </ul>
        <div className="keys">
          <span>
            <kbd>Enter</kbd> chơi lại
          </span>
          <span>
            <kbd>T</kbd> mở lại bí kíp
          </span>
          <span>
            <kbd>Esc</kbd> về menu
          </span>
        </div>
      </div>
    </div>
  )
}
