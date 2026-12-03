#!/usr/bin/env node
/**
 * Fetch hugolpz/audio-cmn human clips, TTS fallback for gaps, manifest v2.
 */
import { createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pipeline } from 'node:stream/promises'
import { Readable } from 'node:stream'
import { findTatoebaSentenceAudio } from './lib/tatoeba-audio.mjs'

const root = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.join(root, '..')
const audioRoot = path.join(repoRoot, 'public/audio')
const catalogPath = path.join(root, '.audio-catalog.json')
const CMN_BASE = 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k'
const TTS_VOICE = 'zh-CN-XiaoxiaoNeural'
const TTS_RATE = '-10%'
const MIN_BYTES = 400
const CONCURRENCY = 10

function normalizeRaw(raw) {
  if (!raw) return undefined
  return raw.replace(/\s+/g, '').replace(/ü/g, 'v').replace(/'/g, '').toLowerCase()
}

function isSingleSyllableRaw(raw) {
  const n = normalizeRaw(raw)
  return Boolean(n && /^[a-z]+[1-5]$/.test(n))
}

/** @param {import('./collect-audio-entries').AudioCatalogEntry & { source: string }} entry */
function pickHumanKind(entry) {
  if (entry.audioPrefer === 'syllab') return 'syllab'
  if (entry.audioPrefer === 'hsk') return 'hsk'
  if (entry.audioPrefer === 'tatoeba' || entry.audioPrefer === 'sentence') return null
  if (entry.source?.startsWith('hsk:l1:word:')) return 'hsk'
  if (entry.subdir === 'hsk/l1' && entry.hanzi) return 'hsk'
  if (entry.source?.startsWith('lesson:') && entry.hanzi) return 'hsk'
  if (entry.source?.startsWith('tone:')) return 'syllab'
  if (entry.hanzi && /[\u4e00-\u9fff]/.test(entry.hanzi)) {
    if (entry.source?.includes(':opt:') && !entry.hanzi && isSingleSyllableRaw(entry.rawPinyin)) return 'syllab'
    return 'hsk'
  }
  if (entry.source?.includes(':opt:') && isSingleSyllableRaw(entry.rawPinyin)) return 'syllab'
  if (entry.source?.includes(':prompt') && !entry.hanzi && isSingleSyllableRaw(entry.rawPinyin)) return 'syllab'
  if (!entry.hanzi && isSingleSyllableRaw(entry.rawPinyin)) return 'syllab'
  if (isSingleSyllableRaw(entry.rawPinyin)) return 'syllab'
  return null
}

function splitRawSyllables(raw) {
  const n = normalizeRaw(raw)
  if (!n) return []
  if (n.includes(' ')) {
    return n.split(/\s+/).filter((s) => /^[a-z]+[1-5]$/.test(s))
  }
  const parts = n.match(/[a-z]+[1-5]/g)
  return parts ?? []
}

function concatSyllabMp3(jobById, rawParts) {
  const paths = []
  for (const raw of rawParts) {
    const key = `cmn-${raw}.mp3`
    const job = jobById.get(`syllab:${key}`)
    if (!job || (job.status !== 'ok' && job.status !== 'cached') || !job.disk) return null
    paths.push(job.disk)
  }
  return paths.length ? paths : null
}

function ffmpegConcat(paths, dest) {
  const listPath = `${dest}.list.txt`
  const list = paths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n')
  writeFileSync(listPath, list, 'utf8')
  const r = spawnSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listPath, '-c', 'copy', dest],
    { encoding: 'utf8' },
  )
  rmSync(listPath, { force: true })
  if (r.status !== 0 || !existsSync(dest) || statSync(dest).size < MIN_BYTES) {
    rmSync(dest, { force: true })
    return false
  }
  return true
}

function wantsTatoeba(entry) {
  return (
    entry.audioPrefer === 'tatoeba' ||
    entry.source?.includes(':ex:') ||
    entry.source?.includes('cloze:sentence')
  )
}

function isSingleHanzi(hanzi) {
  return Boolean(hanzi && [...hanzi].length === 1)
}

function cmnRemote(kind, key) {
  const folder = kind === 'syllab' ? 'syllabs' : 'hsk'
  return `${CMN_BASE}/${folder}/${key}`
}

function localHumanPath(kind, key) {
  const folder = kind === 'syllab' ? 'human/syllabs' : 'human/hsk'
  return { disk: path.join(audioRoot, folder, key), url: `/audio/${folder}/${key}` }
}

async function fetchToFile(url, dest) {
  if (existsSync(dest) && statSync(dest).size >= MIN_BYTES) return 'cached'
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) return 'missing'
  mkdirSync(path.dirname(dest), { recursive: true })
  const body = res.body
  if (!body) return 'missing'
  await pipeline(Readable.fromWeb(body), createWriteStream(dest))
  if (!existsSync(dest) || statSync(dest).size < MIN_BYTES) {
    rmSync(dest, { force: true })
    return 'missing'
  }
  return 'ok'
}

function ffprobeDurationSec(file) {
  const r = spawnSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file],
    { encoding: 'utf8' },
  )
  if (r.status !== 0) return null
  const n = parseFloat(r.stdout.trim())
  return Number.isFinite(n) ? n : null
}

async function mapPool(items, fn) {
  const out = []
  let i = 0
  async function worker() {
    while (i < items.length) {
      const idx = i++
      out[idx] = await fn(items[idx], idx)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
  return out
}

function purgeLegacyAudio() {
  for (const name of readdirSync(audioRoot, { withFileTypes: true })) {
    if (!name.isDirectory()) {
      if (name.name.endsWith('.mp3')) rmSync(path.join(audioRoot, name.name), { force: true })
      continue
    }
    if (name.name === 'human' || name.name === 'tts' || name.name === 'tatoeba') continue
    rmSync(path.join(audioRoot, name.name), { recursive: true, force: true })
  }
  rmSync(path.join(audioRoot, 'human'), { recursive: true, force: true })
  rmSync(path.join(audioRoot, 'tts'), { recursive: true, force: true })
  mkdirSync(path.join(audioRoot, 'human/syllabs'), { recursive: true })
  mkdirSync(path.join(audioRoot, 'human/hsk'), { recursive: true })
  mkdirSync(path.join(audioRoot, 'tts'), { recursive: true })
  mkdirSync(path.join(audioRoot, 'tatoeba'), { recursive: true })
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function humanKey(kind, entry) {
  if (kind === 'syllab') {
    const raw = normalizeRaw(entry.rawPinyin ?? entry.pinyin)
    if (!raw) return null
    return `cmn-${raw}.mp3`
  }
  if (entry.hanzi) return `cmn-${entry.hanzi}.mp3`
  return null
}

function dirSizeBytes(dir) {
  let total = 0
  if (!existsSync(dir)) return 0
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, name.name)
    if (name.isDirectory()) total += dirSizeBytes(p)
    else if (name.name.endsWith('.mp3')) total += statSync(p).size
  }
  return total
}

async function main() {
  const data = JSON.parse(readFileSync(catalogPath, 'utf8'))
  const entries = data.entries.filter((e) => !e.id.endsWith('__male'))
  purgeLegacyAudio()

  /** @type {Map<string, { url: string, source: string }>} */
  const idToClip = new Map()
  let stats = { 'human-syllab': 0, 'human-hsk': 0, tatoeba: 0, 'tts-fallback': 0 }
  const ttsNeeded = []
  const ttsFallbackWords = []
  const spotChecks = []

  /** unique human downloads */
  const downloadJobs = new Map()

  for (const entry of entries) {
    const kind = pickHumanKind(entry)
    if (!kind) continue
    const key = humanKey(kind, entry)
    if (!key) continue
    const jobId = `${kind}:${key}`
    if (!downloadJobs.has(jobId)) {
      downloadJobs.set(jobId, { kind, key, entry })
    }
  }

  for (const entry of entries) {
    if (!entry.hanzi || entry.audioPrefer === 'syllab') continue
    const key = humanKey('hsk', entry)
    if (!key) continue
    const jobId = `hsk:${key}`
    if (!downloadJobs.has(jobId)) {
      downloadJobs.set(jobId, { kind: 'hsk', key, entry })
    }
  }

  const jobs = [...downloadJobs.values()]
  await mapPool(jobs, async (job) => {
    const { disk, url } = localHumanPath(job.kind, job.key)
    const remote = cmnRemote(job.kind, job.key)
    const status = await fetchToFile(remote, disk)
    job.status = status
    job.url = url
    job.disk = disk
    if (status === 'ok' || status === 'cached') {
      const dur = ffprobeDurationSec(disk)
      job.durationSec = dur
    }
  })

  const jobById = new Map(jobs.map((j) => [`${j.kind}:${j.key}`, j]))

  for (const entry of entries) {
    const kind = pickHumanKind(entry)
    if (!kind) {
      continue
    }
    const key = humanKey(kind, entry)
    if (!key) continue
    const job = jobById.get(`${kind}:${key}`)
    if (job && (job.status === 'ok' || job.status === 'cached')) {
      const source = kind === 'syllab' ? 'human-syllab' : 'human-hsk'
      idToClip.set(entry.id, { url: job.url, source })
      stats[source]++
      if (spotChecks.length < 6) {
        spotChecks.push({ id: entry.id, key, durationSec: job.durationSec, source })
      }
    }
  }

  mkdirSync(path.join(audioRoot, 'human/composite'), { recursive: true })

  function tryAssignHumanHsk(entry) {
    if (!entry.hanzi || entry.audioPrefer === 'syllab') return false
    const key = humanKey('hsk', entry)
    if (!key) return false
    const job = jobById.get(`hsk:${key}`)
    if (!job || (job.status !== 'ok' && job.status !== 'cached')) return false
    idToClip.set(entry.id, { url: job.url, source: 'human-hsk' })
  }

  for (const entry of entries) {
    if (idToClip.has(entry.id)) continue
    if (tryAssignHumanHsk(entry)) stats['human-hsk']++
  }

  for (const entry of entries) {
    if (idToClip.has(entry.id)) continue
  const rawParts = splitRawSyllables(entry.rawPinyin)
    if (rawParts.length >= 2) {
      for (const raw of rawParts) {
        const key = `cmn-${raw}.mp3`
        if (!jobById.has(`syllab:${key}`)) {
          const { disk, url } = localHumanPath('syllab', key)
          const remote = cmnRemote('syllab', key)
          const status = await fetchToFile(remote, disk)
          jobById.set(`syllab:${key}`, { url, status, disk, durationSec: status === 'ok' || status === 'cached' ? ffprobeDurationSec(disk) : null })
        }
      }
      const syllPaths = concatSyllabMp3(jobById, rawParts)
      if (syllPaths?.length === rawParts.length) {
        const dest = path.join(audioRoot, 'human/composite', `${entry.id}.mp3`)
        const rel = `/audio/human/composite/${entry.id}.mp3`
        if (!existsSync(dest) || statSync(dest).size < MIN_BYTES) {
          ffmpegConcat(syllPaths, dest)
        }
        if (existsSync(dest) && statSync(dest).size >= MIN_BYTES) {
          idToClip.set(entry.id, { url: rel, source: 'human-syllab' })
          stats['human-syllab']++
          continue
        }
      }
    }
    if (!isSingleSyllableRaw(entry.rawPinyin)) continue
    const key = humanKey('syllab', entry)
    if (!key) continue
    let job = jobById.get(`syllab:${key}`)
    if (!job) {
      const { disk, url } = localHumanPath('syllab', key)
      const remote = cmnRemote('syllab', key)
      const status = await fetchToFile(remote, disk)
      job = { url, status, disk, durationSec: status === 'ok' || status === 'cached' ? ffprobeDurationSec(disk) : null }
      jobById.set(`syllab:${key}`, job)
    }
    if (job.status === 'ok' || job.status === 'cached') {
      const source = 'human-syllab'
      idToClip.set(entry.id, { url: job.url, source })
      stats[source]++
    }
  }

  let tatoebaCandidates = entries.filter((e) => wantsTatoeba(e) && !idToClip.has(e.id))
  console.log(`Tatoeba lookup for ${tatoebaCandidates.length} example sentences…`)
  for (const entry of tatoebaCandidates) {
    const text = entry.hanzi ?? entry.speakText
    if (!text) continue
    const hit = await findTatoebaSentenceAudio(text)
    await sleep(120)
    if (!hit) continue
    const rel = `/audio/tatoeba/${entry.id}.mp3`
    const dest = path.join(audioRoot, 'tatoeba', `${entry.id}.mp3`)
    const status = await fetchToFile(hit.downloadUrl, dest)
    if (status !== 'ok' && status !== 'cached') continue
    idToClip.set(entry.id, { url: rel, source: 'tatoeba', license: hit.license, tatoebaId: hit.id })
    stats.tatoeba++
  }

  tatoebaCandidates = entries.filter(
    (e) => !idToClip.has(e.id) && e.hanzi && [...e.hanzi].length > 1 && e.source?.startsWith('hsk:l1:word:'),
  )
  console.log(`Tatoeba word fallback for ${tatoebaCandidates.length} HSK phrases…`)
  for (const entry of tatoebaCandidates) {
    const hit = await findTatoebaSentenceAudio(entry.hanzi)
    await sleep(120)
    if (!hit) continue
    const rel = `/audio/tatoeba/${entry.id}.mp3`
    const dest = path.join(audioRoot, 'tatoeba', `${entry.id}.mp3`)
    const status = await fetchToFile(hit.downloadUrl, dest)
    if (status !== 'ok' && status !== 'cached') continue
    idToClip.set(entry.id, { url: rel, source: 'tatoeba', license: hit.license, tatoebaId: hit.id })
    stats.tatoeba++
  }

  for (const entry of entries) {
    if (idToClip.has(entry.id)) continue
    ttsNeeded.push(entry)
  }

  // de-dupe ttsNeeded
  const ttsIds = new Set()
  const ttsEntries = []
  for (const e of ttsNeeded) {
    if (ttsIds.has(e.id)) continue
    ttsIds.add(e.id)
    ttsEntries.push({ ...e, voice: 'female', rate: TTS_RATE })
  }

  const ttsCatalog = {
    generatedAt: new Date().toISOString(),
    voices: { female: TTS_VOICE },
    count: ttsEntries.length,
    entries: ttsEntries,
  }
  const ttsCatalogPath = path.join(root, '.audio-tts-needed.json')
  writeFileSync(ttsCatalogPath, JSON.stringify(ttsCatalog, null, 2))

  if (ttsEntries.length > 0) {
    console.log(`Generating ${ttsEntries.length} TTS fallbacks…`)
    const py = spawnSync(
      'python3',
      [
        'scripts/edge_tts_batch.py',
        '--catalog',
        ttsCatalogPath,
        '--out',
        audioRoot,
        '--subdir',
        'tts',
        '--skip-existing',
        '--no-manifest',
      ],
      { cwd: repoRoot, stdio: 'inherit' },
    )
    if (py.status !== 0) process.exit(py.status ?? 1)
  }

  for (const entry of ttsEntries) {
    const rel = `/audio/tts/${entry.id}.mp3`
    const disk = path.join(audioRoot, 'tts', `${entry.id}.mp3`)
    if (!existsSync(disk) || statSync(disk).size < MIN_BYTES) {
      console.error(`TTS missing for ${entry.id}`)
      continue
    }
    idToClip.set(entry.id, { url: rel, source: 'tts-fallback' })
    stats['tts-fallback']++
    if (entry.source?.startsWith('hsk:l1:word:') && entry.hanzi && !ttsFallbackWords.includes(entry.hanzi)) {
      ttsFallbackWords.push(entry.hanzi)
    }
  }

  for (const entry of entries) {
    if (!entry.hanzi || entry.audioPrefer === 'syllab') continue
  if (isSingleSyllableRaw(entry.rawPinyin) && entry.source?.includes(':opt:')) continue
    const key = humanKey('hsk', entry)
    if (!key) continue
    const job = jobById.get(`hsk:${key}`)
    if (!job || (job.status !== 'ok' && job.status !== 'cached')) continue
    idToClip.set(entry.id, { url: job.url, source: 'human-hsk' })
  }

  stats = { 'human-syllab': 0, 'human-hsk': 0, tatoeba: 0, 'tts-fallback': 0 }
  for (const clip of idToClip.values()) {
    if (stats[clip.source] != null) stats[clip.source]++
  }

  const files = {}
  const sources = {}
  const bySpeakText = {}
  const byHanziRaw = {}

  for (const entry of entries) {
    const clip = idToClip.get(entry.id)
    if (!clip) {
      console.error(`No clip for catalog id ${entry.id}`)
      continue
    }
    files[entry.id] = clip.url
    sources[entry.id] = clip.source
    bySpeakText[entry.speakText] = clip.url
    if (entry.hanzi && entry.rawPinyin) {
      byHanziRaw[`${entry.hanzi}|${entry.rawPinyin}`] = clip.url
    }
    if (entry.hanzi) byHanziRaw[entry.hanzi] = clip.url
  }

  const totalBytes = dirSizeBytes(audioRoot)
  const manifest = {
    version: 2,
    generatedAt: new Date().toISOString(),
    audioCmn: {
      repo: 'https://github.com/hugolpz/audio-cmn',
      license: 'CC BY-SA 4.0',
      quality: '64k',
    },
    ttsFallback: { voice: TTS_VOICE, rate: TTS_RATE },
    stats,
    sources,
    files,
    bySpeakText,
    byHanziRaw,
  }

  manifest.totalBytes = totalBytes
  manifest.spotChecks = spotChecks
  manifest.ttsFallbackHanzi = [...new Set(ttsFallbackWords)].sort((a, b) => a.localeCompare(b, 'zh'))

  const manifestPath = path.join(audioRoot, 'manifest.json')
  const manifestJson = JSON.stringify(manifest, null, 2)
  writeFileSync(manifestPath, manifestJson, 'utf8')
  writeFileSync(path.join(repoRoot, 'src/data/audioManifest.json'), manifestJson, 'utf8')

  const mb = (totalBytes / (1024 * 1024)).toFixed(2)
  console.log('\n--- Audio integration report ---')
  console.log(`Total bundle: ${mb} MB`)
  console.log('Counts per source:', stats)
  console.log('Spot checks:', spotChecks)
  if (manifest.ttsFallbackHanzi.length) {
    console.log(`HSK/TTS fallback hanzi (${manifest.ttsFallbackHanzi.length}):`, manifest.ttsFallbackHanzi.join(', '))
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})