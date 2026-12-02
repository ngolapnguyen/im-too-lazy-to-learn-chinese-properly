import { preloadAudioManifest } from './lib/audioManifestLoader'
import { preloadStrokesBundle } from './lib/hanziStrokesData'
import { loadHskLexiconMap } from './lib/hskWordLexicon'

await preloadAudioManifest()
await preloadStrokesBundle()
await loadHskLexiconMap()