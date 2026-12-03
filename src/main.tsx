import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import '@fontsource/ibm-plex-mono/600.css'
import '@fontsource/ibm-plex-mono/700.css'
import '@fontsource/noto-sans-sc/500.css'
import '@fontsource/noto-sans-sc/700.css'
import '@fontsource/pixelify-sans/400.css'
import '@fontsource/pixelify-sans/500.css'
import '@fontsource/vt323/400.css'
import './styles/ds.css'
import './index.css'
import { preloadAudioManifest } from './lib/audioManifestLoader'
import { preloadStrokesBundle } from './lib/hanziStrokesData'
import { loadHskLexiconMap } from './lib/hskWordLexicon'

async function boot() {
  await Promise.all([preloadAudioManifest(), preloadStrokesBundle(), loadHskLexiconMap()])

  const [{ default: App }] = await Promise.all([import('./App')])

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void boot()