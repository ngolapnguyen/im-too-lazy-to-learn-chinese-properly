import { useEffect, useMemo, useState } from 'react'
import { dueReviewCount } from '../db/reviewDb'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { startBgm, stopBgm } from '../lib/bgm'
import { SceneBackdrop } from '../art/SceneBackdrop'
import { PixelArt } from '../art/pixel/PixelArt'
import { MenuIcon } from '../ds/MenuIcons'
import { loadProgress } from '../lib/storage'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { nodeTypeLabel } from '../lib/nodeMeta'
import type { NodeType } from '../types/game'
export function MenuScreen() {
  const chapters = useGameStore((s) => s.chapters)
  const menuIndex = useGameStore((s) => s.menuIndex)
  const setScreen = useGameStore((s) => s.setScreen)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const patch = useSettingsStore((s) => s.patch)
  const resumeFromSave = useGameStore((s) => s.resumeFromSave)
  const restartChapterFromScratch = useGameStore((s) => s.restartChapterFromScratch)
  const reviewStreakBest = useSettingsStore((s) => s.reviewStreakBest ?? 0)
  const [dueCount, setDueCount] = useState(0)
  const startReviewBoss = useGameStore((s) => s.startReviewBoss)

  useEffect(() => {
    void dueReviewCount().then(setDueCount)
  }, [])

  const lastMessage = useGameStore((s) => s.lastMessage)
  const lessonSlideProgress = useSettingsStore((s) => s.lessonSlideProgress)

  const hasResolvableContinue = useMemo(() => {
    const p = loadProgress()
    if (p?.chapterId) return true
    return Object.keys(lessonSlideProgress).some((k) => (lessonSlideProgress[k] ?? -1) >= 0)
  }, [lessonSlideProgress])

  const continueSub = useMemo(() => {
    const p = loadProgress()
    if (!p?.chapterId) {
      const chap = Object.entries(lessonSlideProgress).find(([, v]) => (v ?? -1) >= 0)
      if (chap) {
        const ch = chapters.find((c) => c.id === chap[0])
        return `${ch?.title ?? chap[0]} · bài học dở`
      }
      return 'Chưa có tiến độ lưu'
    }
    const ch = chapters.find((c) => c.id === p.chapterId)
    const node = ch?.nodes[p.nodeIndex]
    const label = node?.type ? nodeTypeLabel(node.type as NodeType) : `Ải ${p.nodeIndex + 1}`
    return `${ch?.title ?? p.chapterId} · ${label}`
  }, [])

  const items = [
    {
      icon: 'play',
      label: 'Tiếp tục',
      sub: continueSub,
      key: 'Enter',
      disabled: !hasResolvableContinue,
      action: () => {
        if (resumeFromSave()) return
        const chap = Object.entries(lessonSlideProgress).find(([, v]) => (v ?? -1) >= 0)
        if (chap) {
          useGameStore.getState().enterLesson(chap[0])
          return
        }
        patch({ practiceMode: false })
        setScreen('chapter-select')
      },
    },
    {
      icon: 'sword',
      label: 'Chơi từ đầu',
      sub: 'Xoá tiến độ chương hiện tại',
      key: '',
      action: () => {
        const p = loadProgress()
        restartChapterFromScratch(p?.chapterId)
      },
    },
    {
      icon: 'redo',
      label: 'Review hôm nay',
      sub: `${dueCount} thẻ đến hạn · chuỗi cao nhất ${reviewStreakBest} · không HP`,
      key: 'Y',
      action: () => {
        void startReviewBoss()
      },
    },
    {
      icon: 'gear',
      label: 'Cài đặt',
      sub: 'Độ khó, chữ, âm thanh',
      key: 'S',
      action: () => setScreen('settings'),
    },
    {
      icon: 'keyboard',
      label: 'Phím tắt',
      sub: 'Xem bảng điều khiển',
      key: '?',
      action: () => setScreen('tutorial'),
    },
  ]

  useEffect(() => {
    setShortcutMode('menu')
    startBgm()
    return () => stopBgm()
  }, [setShortcutMode])

  useKeyLayer(
    'menu',
    KEY_LAYER_PRIORITY.menu,
    (e) => {
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault()
        setScreen('settings')
        return true
      }
      if (e.key === 'y' || e.key === 'Y') {
        e.preventDefault()
        void startReviewBoss()
        return true
      }
      if (e.key === '?' || e.key === '/') {
        e.preventDefault()
        setScreen('tutorial')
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
      if (e.key === 'Enter') {
        e.preventDefault()
        const item = items[menuIndex]
        if (item && !item.disabled) item.action()
        return true
      }
      return false
    },
    true,
  )

  return (
    <div className="screen pos-rel" style={{ overflow: 'hidden' }}>
      <div className="title-scene">
        <SceneBackdrop width={320} height={200} moon pagoda />
        <div className="glow" />
      </div>

      <div
        className="wrap wide pos-rel"
        style={{
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
          paddingTop: '1.5rem',
          paddingBottom: '1rem',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div className="px" style={{ fontSize: '1.0625rem', color: 'var(--gold)', letterSpacing: '0.3em', marginBottom: '0.35rem' }}>
            学 中 文 · 不 留 情
          </div>
          <h1 className="t-display" style={{ textShadow: '0 5px 0 #07050C' }}>
            Hán Võ Quán
          </h1>
          <div className="hanzi" style={{ fontSize: '1.5rem', color: 'var(--red)', marginTop: '0.3rem', fontWeight: 700, letterSpacing: '0.4em' }}>
            汉 武 馆
          </div>
          <p className="t-lead muted" style={{ marginTop: '0.6rem' }}>
            Học tiếng Trung bằng bàn phím. Sai là mất máu — nhưng sư phụ luôn giải thích.
          </p>
          {lastMessage ? (
            <p className="t-small callout info" style={{ marginTop: '0.75rem', padding: '0.5rem 0.75rem' }} role="status">
              {lastMessage}
            </p>
          ) : null}
        </div>

        <nav
          className="stack"
          style={{
            width: '100%',
            maxWidth: '27rem',
            gap: '0.7rem',
            background: 'rgba(13,10,20,.82)',
            padding: '1rem',
            border: 'var(--bw) solid var(--edge)',
          }}
          aria-label="Menu chính"
        >
          {items.map((item, i) => (
            <button
              key={item.label}
              type="button"
              className={`menu-item ${i === menuIndex ? 'is-cur' : ''} ${item.disabled ? 'is-locked' : ''}`}
              disabled={item.disabled}
              onClick={() => {
                setMenuIndex(i)
                if (!item.disabled) item.action()
              }}
              onMouseEnter={() => setMenuIndex(i)}
            >
              <MenuIcon name={item.icon} />
              <span className="grow">
                <span style={{ display: 'block' }}>{item.label}</span>
                <small>{item.sub}</small>
              </span>
              {item.key ? <kbd className="key wide">{item.key}</kbd> : null}
            </button>
          ))}
        </nav>
      </div>

      <div className="pos-rel hide-tab" style={{ zIndex: 2, position: 'absolute', left: '9%', bottom: '4.6rem', width: '5.5rem' }}>
        <PixelArt name="master" />
      </div>
      <div className="pos-rel hide-tab" style={{ zIndex: 2, position: 'absolute', right: '9%', bottom: '4.6rem', width: '5rem' }}>
        <PixelArt name="player" />
      </div>

      <footer className="pos-rel" style={{ zIndex: 3, background: 'var(--bg-1)', borderTop: 'var(--bw) solid var(--line)' }}>
        <div className="wrap wide" style={{ minHeight: '3.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div className="hints" data-testid="menu-dock-hints">
            {hintLinesForContext('menu').map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className="faint">Chuột &amp; cảm ứng dùng được ở mọi nơi</span>
          </div>
          <div style={{ flex: 1 }} />
          <span className="t-small faint">v0.3 · dữ liệu lưu trên máy bạn</span>
        </div>
      </footer>
    </div>
  )
}