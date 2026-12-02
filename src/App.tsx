import { useEffect } from 'react'
import { useGameStore } from './store/gameStore'
import { MenuScreen } from './screens/MenuScreen'
import { ChapterSelectScreen } from './screens/ChapterSelectScreen'
import { GameScreen } from './screens/GameScreen'
import { ChapterClearScreen } from './screens/ChapterClearScreen'

export default function App() {
  const screen = useGameStore((s) => s.screen)
  const hydrate = useGameStore((s) => s.hydrate)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    document.body.style.cursor = 'none'
    return () => {
      document.body.style.cursor = ''
    }
  }, [])

  switch (screen) {
    case 'menu':
      return <MenuScreen />
    case 'chapter-select':
      return <ChapterSelectScreen />
    case 'playing':
    case 'boss':
      return <GameScreen />
    case 'chapter-clear':
      return <ChapterClearScreen />
    default:
      return <MenuScreen />
  }
}