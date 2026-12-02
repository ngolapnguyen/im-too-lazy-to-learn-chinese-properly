import { readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const dir = resolve(process.cwd(), 'public/audio')
const files = readdirSync(dir).filter((f) => f.endsWith('.mp3'))
let bytes = 0
for (const f of files) bytes += statSync(resolve(dir, f)).size
console.log(JSON.stringify({ mp3Count: files.length, totalMB: Math.round((bytes / 1e6) * 10) / 10 }, null, 2))