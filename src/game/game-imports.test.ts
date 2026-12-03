import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (p.endsWith('.ts') && !p.endsWith('.test.ts')) out.push(p)
  }
  return out
}

describe('game import boundaries', () => {
  it('sim/** does not import react, zustand, or dexie', () => {
    const root = join(process.cwd(), 'src/game/sim')
    const banned = /from ['"](react|zustand|dexie)/
    const bad: string[] = []
    for (const f of walk(root)) {
      const text = readFileSync(f, 'utf8')
      if (banned.test(text)) bad.push(f)
    }
    expect(bad).toEqual([])
  })

  it('phaser only imported under src/game/phaser', () => {
    const root = join(process.cwd(), 'src')
    const bad: string[] = []
    for (const f of walk(root)) {
      if (f.includes('/game/phaser/')) continue
      const text = readFileSync(f, 'utf8')
      if (/from ['"]phaser['"]/.test(text)) bad.push(f)
    }
    expect(bad).toEqual([])
  })
})