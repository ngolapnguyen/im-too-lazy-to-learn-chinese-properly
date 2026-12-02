import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './art/academy.css'
import './index.css'
import App from './App.tsx'
import { useGameStore } from './store/gameStore'

if (import.meta.env.DEV) {
  ;(window as unknown as { __game?: typeof useGameStore }).__game = useGameStore
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)