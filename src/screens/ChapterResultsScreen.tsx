import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'
import { themeForChapter } from '../art/SceneBackground'
import { AcademyShell } from '../components/layout/AcademyShell'
import { DiscipleSprite } from '../art/sprites/DiscipleSprite'
import { BossArenaSprite } from '../art/sprites/BossArenaSprite'
import { SpeakButton } from '../components/ui/SpeakButton'
import pinyinMap from '../lib/pinyinSpeakHanzi.json'

export function ChapterResultsScreen() {
  const setScreen = useGameStore((s) => s.setScreen)
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const ch = chapters.find((c) => c.id === selectedChapterId)
  const sessionAttempts = useGameStore((s) => s.sessionAttempts)
  const sessionSuccesses = useGameStore((s) => s.sessionSuccesses)
  const sessionMissed = useGameStore((s) => s.sessionMissed)
  const chapterStars = useGameStore((s) => s.chapterStars)
  const stars = selectedChapterId ? chapterStars[selectedChapterId] ?? 1 : 1
  const accuracy = sessionAttempts > 0 ? Math.round((sessionSuccesses / sessionAttempts) * 100) : 100

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') setScreen('chapter-select')
      if (e.key === 'Escape') setScreen('menu')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setScreen])

  const uniqueMissed = [...new Set(sessionMissed)].slice(0, 8)

  return (
    <AcademyShell theme={themeForChapter(selectedChapterId)}>
      <AppChrome config={{ menu: true, settings: true }} />
      <main className="flex flex-col items-center p-8 flex-1" aria-labelledby="results-title">
        <h2 id="results-title" className="text-2xl text-[var(--gold)] mb-2 font-ui">
          Kết ải
        </h2>
        <p className="font-body text-[var(--mist)] mb-4">{ch?.mapLabel ?? ch?.title}</p>
        <div className="flex gap-1 text-3xl mb-6" role="img" aria-label={`${stars} trên 3 sao`}>
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= stars ? 'star-on' : 'star-off'} aria-hidden>
              ★
            </span>
          ))}
        </div>
        <div className="flex gap-8 mb-6 items-end">
          <DiscipleSprite pose="celebrate" />
          <BossArenaSprite state="defeat" variant={selectedChapterId?.includes('ch2') ? 'master' : 'beast'} />
        </div>
        <div className="pixel-plaque p-4 max-w-md w-full font-body space-y-3 mb-6">
          <p>
            Độ chính xác: <strong className="font-pinyin">{accuracy}%</strong> ({sessionSuccesses}/
            {sessionAttempts})
          </p>
          {uniqueMissed.length > 0 ? (
            <div>
              <p className="text-[var(--vermilion)] mb-2">Âm hay trượt — đã vào hàng đợi ôn:</p>
              <ul className="space-y-2">
                {uniqueMissed.map((py) => {
                  const hanzi = (pinyinMap as Record<string, string>)[py.replace(/\d/g, '')] ?? py
                  return (
                    <li key={py} className="flex items-center gap-2 font-pinyin">
                      <span>{py}</span>
                      <SpeakButton
                        label={py}
                        hanzi={hanzi.length <= 4 ? hanzi : undefined}
                        pinyin={py}
                        speakLabel="Nghe"
                      />
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <p className="text-[var(--jade)]" role="status">
              <span aria-hidden>✓ </span>
              Không có lỗi — khí lưu thông!
            </p>
          )}
        </div>
        <p className="font-body text-xs text-[var(--mist)] mb-4">[Enter] bản đồ · [Esc] menu</p>
        <div className="flex gap-2">
          <PixelButton variant="accent" onClick={() => setScreen('chapter-select')}>
            Bản đồ ải
          </PixelButton>
          <PixelButton onClick={() => setScreen('menu')}>Menu</PixelButton>
        </div>
      </main>
    </AcademyShell>
  )
}