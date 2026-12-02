import { useEffect } from 'react'
import { defaultFirstChapterId, isFreshLearner } from './lib/freshStart'
import { loadProgress } from './lib/storage'
import { requestDurableStorage } from './lib/playerSave'
import { assembleFullCatalog, loadHsk1Curriculum } from './data/chapters'
import { registerHsk1Lessons } from './data/lessons'
import { useGameStore } from './store/gameStore'
import { useSettingsStore } from './store/settingsStore'
import { MenuScreen } from './screens/MenuScreen'
import { ChapterSelectScreen } from './screens/ChapterSelectScreen'
import { GameScreen } from './screens/GameScreen'
import { ChapterResultsScreen } from './screens/ChapterResultsScreen'
import { TutorialScreen } from './screens/TutorialScreen'
import { LessonScreen } from './screens/LessonScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export default function App() {
  const screen = useGameStore((s) => s.screen)
  const hydrate = useGameStore((s) => s.hydrate)
  const hydrateSettings = useSettingsStore((s) => s.hydrate)
  const setScreen = useGameStore((s) => s.setScreen)

  const reducedMotion = useSettingsStore((s) => s.reducedMotion)
  const fontSize = useSettingsStore((s) => s.fontSize)

  useEffect(() => {
    void requestDurableStorage()
    void loadHsk1Curriculum().then(({ chapters, lessons }) => {
      registerHsk1Lessons(lessons)
      useGameStore.setState({ chapters: assembleFullCatalog(chapters) })
    })
    hydrateSettings()
    hydrate()
    const settings = useSettingsStore.getState()
    const progress = loadProgress()
    if (!settings.tutorialComplete) {
      setScreen('tutorial')
      return
    }
    if (isFreshLearner(settings, progress)) {
      const ch = defaultFirstChapterId()
      useGameStore.getState().enterLesson(ch)
      return
    }
    const intro = defaultFirstChapterId()
    const slide = settings.lessonSlideProgress[intro] ?? 0
    if (!settings.lessonsSeen[intro] && slide > 0) {
      useGameStore.getState().enterLesson(intro)
    }
  }, [hydrate, hydrateSettings, setScreen])

  useEffect(() => {
    document.documentElement.dataset.fs = fontSize
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full'
  }, [fontSize, reducedMotion])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const reduced = mq.matches || useSettingsStore.getState().reducedMotion
      document.documentElement.dataset.motion = reduced ? 'reduced' : 'full'
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [reducedMotion])

  switch (screen) {
    case 'menu':
      return <MenuScreen />
    case 'chapter-select':
      return <ChapterSelectScreen />
    case 'tutorial':
      return <TutorialScreen />
    case 'lesson':
      return <LessonScreen />
    case 'settings':
      return <SettingsScreen />
    case 'playing':
    case 'boss':
    case 'review-boss':
      return <GameScreen />
    case 'chapter-results':
      return <ChapterResultsScreen />
    default:
      return <MenuScreen />
  }
}