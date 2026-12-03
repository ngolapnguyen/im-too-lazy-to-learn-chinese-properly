/** Tatoeba sentence audio (CC BY / CC BY-SA / CC0 only). */
const UA = 'hvn-chinese-game/1.0 (curriculum; hugolpz+audio-cmn)'

const ALLOWED = [/CC\s*BY/i, /CC\s*0/i, /CC\s*BY-SA/i]
const FORBIDDEN = [/NC/i, /ND(?!.*SA)/i]

export function licensePermitsReuse(license) {
  if (!license || typeof license !== 'string') return false
  if (FORBIDDEN.some((re) => re.test(license))) return false
  return ALLOWED.some((re) => re.test(license))
}

/**
 * @param {string} hanzi
 * @returns {Promise<{ id: number, downloadUrl: string, license: string } | null>}
 */
export async function findTatoebaSentenceAudio(hanzi) {
  const text = hanzi.replace(/[。.?？!！\s]+$/g, '').trim()
  if (text.length < 2) return null
  const q = encodeURIComponent(text.slice(0, 80))
  const url = `https://tatoeba.org/en/api_v0/search?from=cmn&to=eng&query=${q}&orphans=no&limit=20`
  let res
  try {
    res = await fetch(url, { headers: { 'User-Agent': UA } })
  } catch {
    return null
  }
  if (!res.ok) return null
  const data = await res.json()
  for (const row of data.results ?? []) {
    if (row.text?.replace(/\s/g, '') !== text.replace(/\s/g, '') && !row.text?.includes(text)) continue
    if (!licensePermitsReuse(row.license)) continue
    const audio = row.audios?.[0]
    if (!audio?.download_url) continue
    const downloadUrl = audio.download_url.startsWith('http')
      ? audio.download_url
      : `https://tatoeba.org${audio.download_url}`
    return { id: row.id, downloadUrl, license: row.license }
  }
  for (const row of data.results ?? []) {
    if (!licensePermitsReuse(row.license)) continue
    const audio = row.audios?.[0]
    if (!audio?.download_url) continue
    const downloadUrl = audio.download_url.startsWith('http')
      ? audio.download_url
      : `https://tatoeba.org${audio.download_url}`
    return { id: row.id, downloadUrl, license: row.license }
  }
  return null
}