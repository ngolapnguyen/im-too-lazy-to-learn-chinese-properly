import { useMemo } from 'react'
import type { GameResult, MistakeKind } from '../game/contract'
import { useGameSessionStore } from '../store/gameSessionStore'
import { useGameStore } from '../store/gameStore'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'

const KIND_VI: Record<MistakeKind, string> = {
  tone: 'sai thanh',
  syllable: 'sai vần',
  escaped: 'để lọt',
  unknown_target: 'không nhận ra mục tiêu',
  timeout: 'chậm, bị đánh',
  wrong_pick: 'chọn sai',
  block_fail: 'đỡ hụt chiêu tủ',
}

export function GameResultsScreen() {
  const results = useGameSessionStore((s) => s.results)
  const setScreen = useGameStore((s) => s.setScreen)
  const enterLesson = useGameStore((s) => s.enterLesson)
  const sessionChapterId = useGameSessionStore((s) => s.chapterId)
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const chapterId = sessionChapterId ?? selectedChapterId

  const merged = useMemo(() => summarize(results), [results])

  useKeyLayer('game.results', KEY_LAYER_PRIORITY.chapterResults, (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const ch = chapters.find((c) => c.id === chapterId)
      if (ch) void useGameSessionStore.getState().startSlice(ch)
      return true
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      setScreen('chapter-select')
      return true
    }
    if (e.key.toLowerCase() === 't' && chapterId) {
      e.preventDefault()
      enterLesson(chapterId)
      return true
    }
    return false
  })

  return (
    <div className="viewport-stage stack" data-testid="game-results" style={{ padding: '1rem', gap: '0.75rem', maxWidth: '52rem', margin: '0 auto' }}>
      <h1 className="t-h2">Kết quả võ đường</h1>
      {merged.map((r, i) => (
        <section key={i} className="panel stack">
          <p className="t-h3">
            {r.outcome === 'win' ? 'THẮNG' : r.outcome === 'lose' ? 'THUA' : 'Thoát'} · combo {r.maxCombo} · HP {r.hpLeft}
          </p>
          <p className="t-small">
            Điểm {r.score} · {(r.durationMs / 1000).toFixed(1)}s
          </p>
          {r.mistakes.length ? (
            <ul className="t-body" style={{ margin: 0, paddingLeft: '1.2rem' }}>
              {r.mistakes.slice(0, 8).map((m, j) => (
                <li key={j}>
                  <span className="mono">{m.expected}</span> — {KIND_VI[m.kind] ?? m.kind}
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-small faint">Không có lỗi ghi nhận.</p>
          )}
        </section>
      ))}
      <p className="t-small faint">
        Enter chơi lại · T mở bí kíp · Esc về bản đồ
      </p>
    </div>
  )
}

function summarize(results: GameResult[]): GameResult[] {
  return results.length ? results : []
}