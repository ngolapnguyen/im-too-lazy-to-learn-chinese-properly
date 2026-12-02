#!/usr/bin/env npx tsx
/**
 * Milestone 4 content generator entry — import vocab, build units, optional LLM Việt.
 *
 *   npm run generate-chapter -- 1
 *   npm run generate-chapter -- 1 --llm
 */
import { execSync } from 'node:child_process'

const level = process.argv[2] ?? '1'
const llm = process.argv.includes('--llm')

execSync(`npx tsx scripts/import-hsk30-vocabulary.ts ${level}`, { stdio: 'inherit' })
execSync(`npx tsx scripts/enrich-hsk30-lexicon.ts ${level}`, { stdio: 'inherit' })
execSync(`npx tsx scripts/build-hsk30-level.ts ${level}${llm ? ' --llm' : ''}`, { stdio: 'inherit' })