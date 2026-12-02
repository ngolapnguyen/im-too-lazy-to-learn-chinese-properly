import { useEffect } from 'react'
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

  const crt = useSettingsStore((s) => s.crtScanlines)
  const reduceMotion = useSettingsStore((s) => s.reduceMotion)
  const fontScale = useSettingsStore((s) => s.fontScale)

  useEffect(() => {
    hydrate()
    hydrateSettings()
    if (!useSettingsStore.getState().tutorialComplete) setScreen('tutorial')
  }, [hydrate, hydrateSettings, setScreen])

  useEffect(() => {
    document.body.classList.toggle('crt-on', crt)
    document.body.classList.toggle('reduce-effects', reduceMotion)
    document.documentElement.dataset.fontScale = fontScale
  }, [crt, reduceMotion, fontScale])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      document.documentElement.classList.toggle('reduce-effects', mq.matches || reduceMotion)
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [reduceMotion])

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
      return <GameScreen />
    case 'chapter-results':
      return <ChapterResultsScreen />
    default:
      return <MenuScreen />
  }
}