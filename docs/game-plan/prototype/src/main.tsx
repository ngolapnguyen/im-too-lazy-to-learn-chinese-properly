import '@fontsource/noto-sans-sc/700.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/vt323/400.css'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import './shell/shell.css'
import { createRoot } from 'react-dom/client'
import { App } from './shell/App'

createRoot(document.getElementById('root')!).render(<App />)
