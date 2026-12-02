#!/usr/bin/env node
/**
 * Generate all Edge-TTS MP3 assets and manifest for Netlify (no build-time TTS).
 * Usage: npm run generate-audio
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.join(root, '..')

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', cwd: repoRoot, ...opts })
  if (r.status !== 0) {
    console.error(`Failed: ${cmd} ${args.join(' ')}`)
    process.exit(r.status ?? 1)
  }
}

console.log('Collecting audio catalog (TypeScript data)…')
run('npx', ['--yes', 'tsx', 'scripts/collect-audio-entries.ts'])

const catalog = path.join(root, '.audio-catalog.json')
if (!existsSync(catalog)) {
  console.error('Catalog missing after collect')
  process.exit(1)
}

console.log('Integrating hugolpz/audio-cmn + TTS fallbacks…')
run('node', ['scripts/integrate-audio-cmn.mjs'])

console.log('Optional tone pitch verification…')
const verify = spawnSync('python3', ['scripts/verify-tone-pitch.py'], {
  cwd: repoRoot,
  stdio: 'inherit',
})
if (verify.status === 2) {
  console.warn('Tone verification reported warnings (see above)')
}

console.log('Done. Commit public/audio/*.mp3 and manifest.json')