import { useMemo, useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { DsButton } from '../ds/Button'
import { isChapterUnlocked } from '../lib/chapterFlow'
import { SceneBackdrop } from '../art/SceneBackdrop'
import { chapterMapNodes, mapPathPoints, type ChapterMapNode } from '../lib/chapterMap'
import { loadProgress } from '../lib/storage'
import { MenuIcon } from '../ds/MenuIcons'
import { IconLock } from '../ds/icons'
import { PixelStar } from '../art/pixel/PixelArt'

export function ChapterSelectScreen() {
  const chapters = useGameStore((s) => s.chapters)
  const menuIndex = useGameStore((s) => s.menuIndex)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const selectChapter = useGameStore((s) => s.selectChapter)
  const enterLesson = useGameStore((s) => s.enterLesson)
  const startChapterAt = useGameStore((s) => s.startChapterAt)
  const setScreen = useGameStore((s) => s.setScreen)
  const completed = useGameStore((s) => s.completedChapters)
  const chapterStars = useGameStore((s) => s.chapterStars)
  const lessonsSeen = useSettingsStore((s) => s.lessonsSeen)
  const lessonSlideProgress = useSettingsStore((s) => s.lessonSlideProgress)
  const introFoundationSkipped = useSettingsStore((s) => s.introFoundationSkipped)
  const patchSettings = useSettingsStore((s) => s.patch)
  const practiceMode = useSettingsStore((s) => s.practiceMode)
  const reviewCount = useGameStore((s) => s.reviewQueue.length)

  const [mapFocus, setMapFocus] = useState(0)

  const ch = chapters[menuIndex]

  const progress = loadProgress()
  const progressNodeIndex =
    progress && progress.chapterId === ch?.id
      ? progress.nodeIndex
      : ch && completed.includes(ch.id)
        ? ch.nodes.length
        : 0

  const mapNodes = useMemo(() => {
    if (!ch) return []
    return chapterMapNodes(ch, {
      lessonDone: !!lessonsSeen[ch.id],
      lessonSlideProgress: lessonSlideProgress[ch.id] ?? -1,
      progressNodeIndex,
      focusIndex: mapFocus,
      chapterCompleted: completed.includes(ch.id),
    })
  }, [ch, lessonsSeen, lessonSlideProgress, progressNodeIndex, mapFocus, completed])

  const focusedNode = mapNodes[mapFocus]

  const pickChapter = (i: number) => {
    const c = chapters[i]
    if (!c || !isChapterUnlocked(c, completed)) return
    setMenuIndex(i)
    selectChapter(c.id)
    setMapFocus(0)
  }

  const runMapAction = (node: ChapterMapNode) => {
    if (!ch) return
    if (node.action === 'lesson') {
      enterLesson(ch.id)
      return
    }
    selectChapter(ch.id)
    startChapterAt(node.nodeIndex ?? 0)
  }

  useKeyLayer(
    'chapter-select',
    KEY_LAYER_PRIORITY.chapterSelect,
    (e) => {
      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault()
        sfxMenuMove()
        setMapFocus(Number(e.key) - 1)
        return true
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(1)
        return true
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(-1)
        return true
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setMapFocus((f) => Math.max(0, f - 1))
        return true
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setMapFocus((f) => Math.min(mapNodes.length - 1, f + 1))
        return true
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setScreen('menu')
        return true
      }
      if (e.key === 'Enter' && focusedNode?.unlocked !== false) {
        e.preventDefault()
        runMapAction(focusedNode!)
        return true
      }
      return false
    },
    true,
  )

  if (!ch) return null

  const stars = chapterStars[ch.id] ?? 0
  const path = mapPathPoints(mapNodes)

  return (
    <div className="screen is-fluid">
      <header className="hud">
        <div className="wrap wide hud-in">
          <div className="hud-meta">
            <b>Bản đồ</b>
            <span>{ch.title}</span>
          </div>
          <div className="grow" />
          <DsButton variant="ghost" onClick={() => setScreen('menu')}>
            Menu
          </DsButton>
          <DsButton variant="ghost" onClick={() => setScreen('settings')}>
            Cài đặt
          </DsButton>
        </div>
      </header>

      <main className="wrap wide" style={{ paddingTop: '1.25rem', paddingBottom: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {ch.track === 'intro' ? (
          <div className="callout sky t-body row" style={{ flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <span>
              <b>Phát âm nền tảng</b> — không nằm trong từ vựng HSK 3.0 L1. Có thể học từng phần hoặc bỏ qua để vào HSK sau khi
              qua bài thanh tối thiểu.
            </span>
            {!introFoundationSkipped ? (
              <DsButton
                variant="secondary"
                onClick={() => patchSettings({ introFoundationSkipped: true })}
                data-testid="skip-intro-foundation"
              >
                Bỏ qua & mở HSK L1
              </DsButton>
            ) : (
              <span className="chip jade">HSK L1 đã mở (bỏ qua nền tảng)</span>
            )}
          </div>
        ) : null}
        <div className="row" style={{ gap: '0.6rem', flexWrap: 'wrap' }}>
          {chapters.map((c, i) => {
            const locked = !isChapterUnlocked(c, completed)
            const active = i === menuIndex
            return (
              <button
                key={c.id}
                type="button"
                className={`btn ${active ? 'gold' : ''}`}
                style={{ minHeight: '2.5rem' }}
                disabled={locked}
                onClick={() => pickChapter(i)}
              >
                {locked ? <IconLock /> : null} {c.title}
                {c.comingSoon && !/sắp có/i.test(c.title) ? (
                  <span className="chip warn" style={{ fontSize: '0.7rem' }}>
                    sắp có
                  </span>
                ) : null}
                {active && c.track === 'hsk' && !c.comingSoon ? (
                  <span className="chip" style={{ background: 'var(--ink)', color: 'var(--gold)', borderColor: 'var(--ink)' }}>
                    {stars}/3
                  </span>
                ) : null}
              </button>
            )
          })}
          <div style={{ flex: 1 }} />
          <span className="t-small muted hide-tab">{practiceMode ? 'Luyện tập' : 'Chế độ chính'}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 21rem', gap: '1.25rem', alignItems: 'stretch' }} className="two-col">
          <div className="pos-rel panel flat" style={{ padding: 0, minHeight: '30rem', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <SceneBackdrop width={240} height={160} moon pagoda={false} />
            </div>
            <svg
              viewBox="0 0 760 520"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              aria-hidden
            >
              <polyline points={path} fill="none" stroke="#0D0A14" strokeWidth={14} strokeLinejoin="round" />
              <polyline
                points={path}
                fill="none"
                stroke="#C9C0DD"
                strokeWidth={5}
                strokeDasharray="4 12"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
            </svg>
            {mapNodes.map((node, i) => (
              <MapNodeButton
                key={node.key}
                node={node}
                index={i}
                focused={mapFocus === i}
                onSelect={() => {
                  setMapFocus(i)
                  if (node.unlocked) runMapAction(node)
                }}
              />
            ))}
          </div>

          <aside className="stack" style={{ gap: '1rem' }}>
            <section className="panel" style={{ borderColor: 'var(--gold)' }}>
              <div className="row" style={{ gap: '0.5rem', marginBottom: '0.6rem' }}>
                <span className="chip gold">{focusedNode?.label}</span>
                <span className="chip">
                  Node {mapFocus + 1}/{mapNodes.length}
                </span>
              </div>
              <h2 className="t-h2" style={{ marginBottom: '0.4rem' }}>
                {focusedNode?.sub ?? ch.title}
              </h2>
              <p className="muted t-body">
                {focusedNode?.action === 'lesson'
                  ? 'Xem lại lý thuyết và biểu đồ trước khi vào ải.'
                  : 'Vào học để bắt đầu từ mốc đã chọn trên bản đồ.'}
              </p>
              <hr className="divider" />
              <h3 className="t-cap faint" style={{ marginBottom: '0.4rem' }}>
                Mục tiêu sao
              </h3>
              <ul className="stack t-small" style={{ gap: '0.35rem', listStyle: 'none', padding: 0 }}>
                <li className="row" style={{ gap: '0.5rem' }}>
                  <PixelStar full={stars >= 1} />
                  Hoàn thành chương
                </li>
                <li className="row" style={{ gap: '0.5rem' }}>
                  <PixelStar full={stars >= 2} />
                  Độ chính xác tốt
                </li>
                <li className="row" style={{ gap: '0.5rem' }}>
                  <PixelStar full={stars >= 3} />
                  Giữ máu
                </li>
              </ul>
              <DsButton
                variant="primary"
                className="block lg"
                style={{ marginTop: '1rem', width: '100%' }}
                onClick={() => focusedNode && runMapAction(focusedNode)}
                disabled={focusedNode?.unlocked === false}
                keyHint="Enter"
              >
                Vào học
              </DsButton>
            </section>

            <section className="panel inset row" style={{ gap: '0.9rem' }}>
              <div
                style={{
                  width: '2.75rem',
                  height: '2.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--sel-bg)',
                  border: 'var(--bw-thin) solid var(--gold)',
                  color: 'var(--gold)',
                }}
              >
                <MenuIcon name="redo" className="" />
              </div>
              <div className="grow" style={{ flex: 1 }}>
                <b>Ôn tập hôm nay</b>
                <div className="t-small muted">
                  {reviewCount} thẻ đến hạn · ~{Math.max(1, Math.ceil(reviewCount / 2))} phút
                </div>
              </div>
              <kbd className="key wide">Y</kbd>
            </section>
          </aside>
        </div>
      </main>

      <footer className="dock">
        <div className="wrap wide dock-in">
          <div className="hints" data-testid="chapter-select-dock-hints">
            {hintLinesForContext('chapter-select').map((line) => (
              <span key={line}>{line.split('—')[0]?.trim()}</span>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <DsButton variant="ghost" onClick={() => enterLesson(ch.id)}>
            <MenuIcon name="book" className="" /> Xem lại bài học
          </DsButton>
        </div>
      </footer>
    </div>
  )
}

function MapNodeButton({
  node,
  index,
  focused,
  onSelect,
}: {
  node: ChapterMapNode
  index: number
  focused: boolean
  onSelect: () => void
}) {
  const stateClass =
    node.state === 'done' ? 'done' : node.state === 'cur' ? 'cur' : node.state === 'boss' ? 'boss' : 'lock'
  const icon = node.action === 'lesson' ? 'book' : node.action === 'boss' ? 'skull' : 'play'

  return (
    <button
      type="button"
      className={`mapnode ${stateClass} ${node.unlocked ? '' : 'lock'}`}
      style={{ left: `${node.x}%`, top: `${node.y}%`, outline: focused ? '3px solid var(--focus)' : undefined }}
      aria-label={node.label}
      onClick={onSelect}
    >
      <span className="mn-box">
        {node.state === 'lock' || !node.unlocked ? (
          <IconLock />
        ) : node.action === 'boss' ? (
          <MenuIcon name="sword" className="" />
        ) : (
          <MenuIcon name={icon} className="" />
        )}
        <span className="mn-badge">{index + 1}</span>
      </span>
      <span className="mn-lbl">{node.label}</span>
    </button>
  )
}