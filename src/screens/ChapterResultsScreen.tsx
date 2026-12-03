import { useMemo } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { useGameStore } from '../store/gameStore'
import { SceneBackdrop } from '../art/SceneBackdrop'
import { PixelStar } from '../art/pixel/PixelArt'
import { DsButton } from '../ds/Button'
import { MenuIcon } from '../ds/MenuIcons'
import { SpeakerButton } from '../ds/SpeakerButton'
import { ToneGlyph } from '../ds/ToneGlyph'
import pinyinMap from '../lib/pinyinSpeakHanzi.json'

export function ChapterResultsScreen() {
  const setScreen = useGameStore((s) => s.setScreen)
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const ch = chapters.find((c) => c.id === selectedChapterId)
  const sessionAttempts = useGameStore((s) => s.sessionAttempts)
  const sessionSuccesses = useGameStore((s) => s.sessionSuccesses)
  const sessionMissed = useGameStore((s) => s.sessionMissed)
  const hp = useGameStore((s) => s.hp)
  const startSessionHp = useGameStore((s) => s.startSessionHp)
  const chapterStars = useGameStore((s) => s.chapterStars)
  const stars = selectedChapterId ? chapterStars[selectedChapterId] ?? 1 : 1
  const startChapter = useGameStore((s) => s.startChapter)

  const accuracy = sessionAttempts > 0 ? Math.round((sessionSuccesses / sessionAttempts) * 100) : 100
  const uniqueMissed = useMemo(() => [...new Set(sessionMissed)].slice(0, 8), [sessionMissed])

  useKeyLayer(
    'chapter-results',
    KEY_LAYER_PRIORITY.chapterResults,
    (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault()
        setScreen('chapter-select')
        return true
      }
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault()
        startChapter()
        return true
      }
      return false
    },
    true,
  )

  return (
    <div className="screen learning-shell pos-rel" style={{ overflow: 'hidden' }}>
      <div className="title-scene" style={{ opacity: 0.55 }}>
        <SceneBackdrop width={320} height={200} pagoda moon={false} />
      </div>

      <main
        className="wrap pos-rel"
        style={{
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: '1.25rem',
          paddingBottom: '1.25rem',
          gap: '1rem',
        }}
      >
        <section className="panel" style={{ padding: '1.5rem 2rem', background: 'rgba(30,24,48,.97)' }}>
          <div style={{ textAlign: 'center' }}>
            <div className="chip gold">{ch?.title ?? 'Chương'} · hoàn thành</div>
            <h1 className="t-h1" style={{ fontSize: '2.5rem', margin: '0.6rem 0 0.8rem' }}>
              Kết ải!
            </h1>
            <span className="results-stars" role="img" aria-label={`${stars} trên 3 sao`}>
              {[1, 2, 3].map((n) => (
                <span key={n} className={n === 2 ? 'mid' : ''}>
                  <PixelStar full={n <= stars} />
                </span>
              ))}
            </span>
            <p className="t-small muted" style={{ marginTop: '0.6rem' }}>
              {'★'.repeat(stars)}
              {'☆'.repeat(3 - stars)} — chính xác {accuracy}%
            </p>
          </div>

          <div className="row" style={{ gap: '0.75rem', margin: '1.1rem 0' }}>
            <div className="stat">
              <b style={{ color: 'var(--jade)' }}>{accuracy}%</b>
              <span>Chính xác</span>
            </div>
            <div className="stat">
              <b>
                {sessionSuccesses}/{sessionAttempts}
              </b>
              <span>Câu đúng</span>
            </div>
            <div className="stat">
              <b style={{ color: 'var(--rose)' }}>
                {hp}/{startSessionHp} ♥
              </b>
              <span>Máu còn</span>
            </div>
            <div className="stat">
              <b style={{ color: 'var(--gold)' }}>+{sessionSuccesses * 10}</b>
              <span>XP</span>
            </div>
          </div>

          <div className="row" style={{ gap: '1.25rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '16rem' }}>
              <div className="cap">Cần ôn lại — đã thêm vào hàng đợi</div>
              {uniqueMissed.length > 0 ? (
                <table className="tbl">
                  <tbody>
                    {uniqueMissed.map((py) => {
                      const tone = Number(py.replace(/[^\d]/g, '').slice(-1)) || 5
                      const hanzi = (pinyinMap as Record<string, string>)[py.replace(/\d/g, '')] ?? py
                      return (
                        <tr key={py}>
                          <td>
                            <span className={`tone-tag t${Math.min(5, tone)}`}>{tone}</span>
                          </td>
                          <td className="t-pinyin">{py}</td>
                          <td className="hanzi" style={{ fontSize: '1.5rem' }}>
                            {hanzi.length <= 4 ? hanzi : '—'}
                          </td>
                          <td className="muted t-small">ôn lại</td>
                          <td style={{ textAlign: 'right' }}>
                            <ToneGlyph tone={Math.min(5, tone) as 1 | 2 | 3 | 4 | 5} />
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <SpeakerButton
                              label={py}
                              hanzi={hanzi.length <= 4 ? hanzi : undefined}
                              pinyin={py}
                            />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              ) : (
                <p className="callout jade t-body" role="status">
                  Không có lỗi — khí lưu thông!
                </p>
              )}
            </div>

            <div className="stack" style={{ width: '19rem', gap: '0.7rem' }}>
              <DsButton variant="primary" className="block lg" onClick={() => setScreen('chapter-select')} keyHint="Enter">
                Chương tiếp / Bản đồ
              </DsButton>
              <DsButton className="block lg" onClick={() => startChapter()} keyHint="N">
                <MenuIcon name="redo" className="" /> Chơi lại
              </DsButton>
              <DsButton variant="ghost" className="block lg" onClick={() => setScreen('chapter-select')} keyHint="Esc">
                <MenuIcon name="map" className="" /> Về bản đồ
              </DsButton>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}