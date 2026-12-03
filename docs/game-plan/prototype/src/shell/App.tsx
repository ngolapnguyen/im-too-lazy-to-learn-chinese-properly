import { useEffect, useMemo, useRef, useState } from 'react'
import type { GameResult } from '../game/contract'
import { numbersLevel, NUMBER_ITEMS } from '../content/levelNumbers'
import { duelLevel, DUEL_ITEMS } from '../content/levelDuel'
import { useKeyLayer } from './useKeyLayer'
import { PRIORITY } from './keyRouter'
import { PlayScreen } from './PlayScreen'
import { ResultsScreen } from './ResultsScreen'
import { TextLab } from './TextLab'

type Mode = 'duel' | 'battle'
type Screen = { id: 'menu' } | { id: 'briefing'; mode: Mode } | { id: 'play'; mode: Mode; seed: number } | { id: 'results'; mode: Mode; result: GameResult }

export function App() {
  const params = useMemo(() => new URLSearchParams(location.search), [])
  const [screen, setScreen] = useState<Screen>({ id: 'menu' })
  const seed = Number(params.get('seed') ?? 20261203)
  if (params.has('textlab')) return <TextLab />
  switch (screen.id) {
    case 'menu':
      return <Menu onStart={(mode) => setScreen({ id: 'briefing', mode })} />
    case 'briefing':
      return screen.mode === 'duel' ? (
        <DuelBriefing onPlay={() => setScreen({ id: 'play', mode: 'duel', seed })} onBack={() => setScreen({ id: 'menu' })} />
      ) : (
        <Briefing onPlay={() => setScreen({ id: 'play', mode: 'battle', seed })} onBack={() => setScreen({ id: 'menu' })} />
      )
    case 'play': {
      const mode = screen.mode
      return (
        <PlayScreen
          key={`${mode}-${screen.seed}`}
          kind={mode}
          cfg={mode === 'duel' ? duelLevel(screen.seed) : numbersLevel(screen.seed)}
          onFinished={(result) => setScreen({ id: 'results', mode, result })}
        />
      )
    }
    case 'results': {
      const mode = screen.mode
      return (
        <ResultsScreen
          duel={mode === 'duel'}
          result={screen.result}
          onReplay={() => setScreen({ id: 'play', mode, seed: seed + 1 })}
          onTheory={() => setScreen({ id: 'briefing', mode })}
          onMenu={() => setScreen({ id: 'menu' })}
        />
      )
    }
  }
}

const MENU: { mode: Mode; titleVi: string; subVi: string }[] = [
  { mode: 'duel', titleVi: 'Tỉ võ · Sư huynh Trương', subVi: 'Chế độ chính: đối kháng thời gian thực, đáp nhanh để ra đòn' },
  { mode: 'battle', titleVi: 'Luyện công · Đánh cột gỗ', subVi: 'Bài tập phụ: gõ pinyin + thanh để đánh bùa trên mộc nhân' },
]

function Menu({ onStart }: { onStart: (m: Mode) => void }) {
  const [sel, setSel] = useState(0)
  useKeyLayer('menu', PRIORITY.screen, (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      setSel((v) => (v + (e.key === 'ArrowDown' ? 1 : MENU.length - 1)) % MENU.length)
      return true
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      onStart(MENU[sel]!.mode)
      return true
    }
    if (e.key === '1' || e.key === '2') {
      onStart(MENU[Number(e.key) - 1]!.mode)
      return true
    }
    return false
  })
  return (
    <div className="screen" data-testid="menu">
      <div className="card" style={{ alignItems: 'center', textAlign: 'center' }}>
        <h1 className="px">Hán Võ Quán</h1>
        <div className="dim">Prototype · Phaser chạy phần chơi, React giữ menu và bí kíp</div>
        <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 560 }}>
          {MENU.map((m, i) => (
            <div key={m.mode} className="tile" data-testid={`menu-${m.mode}`} style={{ display: 'block', textAlign: 'left', borderColor: i === sel ? 'var(--gold)' : undefined }}>
              <div className="px" style={{ fontSize: 28, color: i === sel ? 'var(--gold)' : 'var(--paper)' }}>
                <kbd>{i + 1}</kbd> {m.titleVi}
              </div>
              <div className="dim" style={{ fontSize: 13 }}>{m.subVi}</div>
            </div>
          ))}
        </div>
        <div className="keys">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> chọn
          </span>
          <span>
            <kbd>Enter</kbd> vào
          </span>
          <span>
            <kbd>1</kbd>/<kbd>2</kbd> vào thẳng
          </span>
        </div>
      </div>
    </div>
  )
}

function DuelBriefing({ onPlay, onBack }: { onPlay: () => void; onBack: () => void }) {
  useKeyLayer('briefing', PRIORITY.screen, (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onPlay()
      return true
    }
    if (e.key === 'Escape') {
      onBack()
      return true
    }
    return false
  })
  return (
    <div className="screen" data-testid="briefing">
      <div className="card">
        <h2 className="px">Bí kíp · Tỉ võ với Sư huynh Trương</h2>
        <div>
          <b>Sư phụ Lý:</b> Mỗi câu đáp đúng là một đòn của con. Đáp càng nhanh, đòn càng nặng. Chần chừ thì thanh đòn của sư huynh đầy và
          con bị đánh. Đáp sai cũng bị phản đòn. Đúng liền 4 câu thì đầy <b>khí</b>, câu thứ 5 tung <b>Phá Sơn Quyền</b>. Khi sư huynh tụ{' '}
          <span style={{ color: 'var(--red)' }}>chiêu tủ</span> (chữ con hay sai), hãy chọn đúng <b>thanh</b> để đỡ.
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))' }}>
          {DUEL_ITEMS.map((w) => (
            <div className="tile" key={w.id} style={{ padding: '3px 6px' }}>
              <span className="hz" style={{ fontSize: 22 }}>{w.hanzi}</span>
              <span className="py" style={{ fontSize: 13 }}>{w.pinyin}</span>
              <span className="vi" style={{ fontSize: 11 }}>{w.meaningVi}</span>
            </div>
          ))}
        </div>
        <div className="keys">
          <span>
            <kbd>1</kbd>–<kbd>4</kbd> hoặc <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> ra đòn
          </span>
          <span>
            <kbd>Space</kbd> nghe lại
          </span>
          <span>
            <kbd>Enter</kbd> vào trận
          </span>
          <span>
            <kbd>Esc</kbd> quay lại
          </span>
        </div>
      </div>
    </div>
  )
}

/** Theory "scroll" opened by Sư phụ Lý before the level — stays DOM (long Vietnamese text). */
function Briefing({ onPlay, onBack }: { onPlay: () => void; onBack: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  useKeyLayer('briefing', PRIORITY.screen, (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onPlay()
      return true
    }
    if (e.key === 'Escape') {
      onBack()
      return true
    }
    return false
  })
  return (
    <div className="screen" data-testid="briefing">
      <div className="card" ref={ref} tabIndex={-1}>
        <h2 className="px">Bí kíp · Số đếm · Đánh cột gỗ</h2>
        <div>
          <b>Sư phụ Lý:</b> Ta dán bùa chữ số lên các tay của mộc nhân. Gõ đúng pinyin <i>kèm số thanh</i> rồi Enter để ra đòn vào
          lá bùa đó. Vòng nhang quanh bùa cháy hết thì tay gỗ quật lại, con mất một máu. Sai thanh cũng bị quật:{' '}
          <span className="py">sān</span> (thanh 1) khác <span className="py">sǎn</span> (thanh 3). Đánh liền tay không sai để lên liên hoàn.
        </div>
        <div className="grid">
          {NUMBER_ITEMS.map((w) => (
            <div className="tile" key={w.id}>
              <span className="hz">{w.hanzi}</span>
              <span className="py">{w.pinyin}</span>
              <span className="vi">{w.meaningVi}</span>
            </div>
          ))}
        </div>
        <div className="dim" style={{ fontSize: 14 }}>
          Cách gõ: <span className="py">san1</span> → <span className="py">sān</span>, <span className="py">wu3</span> →{' '}
          <span className="py">wǔ</span>. Số 1–4 là thanh. Gõ sai một lá bùa thì pinyin của nó hiện lên để bạn học.
        </div>
        <div className="keys">
          <span>
            <kbd>Enter</kbd> vào tập
          </span>
          <span>
            <kbd>Esc</kbd> quay lại
          </span>
        </div>
      </div>
    </div>
  )
}
