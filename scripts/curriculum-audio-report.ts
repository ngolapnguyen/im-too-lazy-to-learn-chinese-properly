import { readdirSync, readFileSync, statSync } from 'node:fs'
import { resolve, join } from 'node:path'

function walkMp3(dir: string): { path: string; bytes: number }[] {
  const out: { path: string; bytes: number }[] = []
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name)
    if (name.isDirectory()) out.push(...walkMp3(p))
    else if (name.name.endsWith('.mp3')) out.push({ path: p, bytes: statSync(p).size })
  }
  return out
}

const root = resolve(process.cwd(), 'public/audio')
const all = walkMp3(root)
let bytes = 0
const hsk = all.filter((f) => f.path.includes('/hsk/'))
for (const f of all) bytes += f.bytes
const hskBytes = hsk.reduce((a, f) => a + f.bytes, 0)
const catalog = JSON.parse(readFileSync(resolve('scripts/.audio-catalog.json'), 'utf8')) as { count: number }

console.log(
  JSON.stringify(
    {
      mp3Count: all.length,
      totalMB: Math.round((bytes / 1e6) * 10) / 10,
      hskMp3Count: hsk.length,
      hskMB: Math.round((hskBytes / 1e6) * 10) / 10,
      catalogClips: catalog.count,
      estFullMB: Math.round(((catalog.count * 12) / 1000) * 10) / 10,
      cdn: 'Set VITE_AUDIO_BASE_URL to host public/audio (e.g. R2) when totalMB > 25',
    },
    null,
    2,
  ),
)