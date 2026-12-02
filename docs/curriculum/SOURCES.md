# HSK 3.0 curriculum data sources

## Vocabulary (HSK 3.0 / “new” syllabi, 2021 standard)

| Dataset | URL | License | How we use it |
|---------|-----|---------|----------------|
| **Complete HSK Vocabulary** (primary) | https://github.com/drkameleon/complete-hsk-vocabulary | **MIT** (Copyright Yanis Zafirópulos) | Exclusive per-level wordlists `wordlists/exclusive/new/{1–7}.json`. Hanzi, numeric pinyin, English meanings (CC-CEDICT-derived), POS, radical. Imported via `npm run curriculum:import -- 1`. |
| Official list mirror (cross-check) | https://github.com/leonsilicon/hsk3.0 | MIT | Reference only; level counts in `data/HSK3.0/readme.md`. |
| elkmovie/hsk30 OCR set | https://github.com/elkmovie/hsk30 | MIT | Optional cross-check of hanzi inventory. |

**Attribution:** English glosses trace to [CC-CEDICT](https://cc-cedict.org/wiki/) (CC BY-SA 4.0). Our bundled `hsk30-l{level}-words.json` keeps MIT-level structural data; redistribute modified English fields under CC BY-SA 4.0 if you republish glosses.

**Not in source:** Vietnamese / Hán-Việt glosses. These are filled by `scripts/generate-chapter.ts` / `build-hsk30-level.ts` (`--llm` when `OPENAI_API_KEY` is set) and marked `meaningViSource: "llm"` or `"pending"` in generated JSON. Pinyin + tones are validated against the imported `numeric` field from the MIT list (never invented).

## Grammar

HSK 3.0 grammar points for Level 1 are maintained in-repo as `data/curriculum/grammar-hsk30-l1.json`, aligned to the official **汉语水平考试 3.0 等级标准** grammar outline (basic 是 / 吗 / 不 / 很 + Adj / numbers + measure words / 呢 / 这那 / etc.). Units map one primary grammar point where possible.

## Levels 2–9

Same import path: `npm run curriculum:import -- <level>` then `npm run curriculum:build -- <level>`. Placeholder chapters (`hsk2` … `hsk9`) ship with no nodes until built.

## Audio hosting & bundle size

- Clips live under `public/audio/` (MP3, Edge-TTS). Level 1 adds one file per distinct speak string × 2 voices.
- App **lazy-loads** HSK chapter payloads: `import('./curriculum/generated/hsk1-chapters')` after intro.
- **Netlify free tier:** if audio exceeds ~300 MB deploy, move `public/audio/hsk/` to **Cloudflare R2** (free egress) or Bunny CDN and set `VITE_AUDIO_CDN` (see README). Run `npm run curriculum:audio-report` for MB counts.

## Regeneration

```bash
npm run curriculum:import -- 1          # refresh MIT word list
npm run curriculum:build -- 1           # units + chapters + lessons JSON/TS
npm run curriculum:build -- 1 --llm     # + Vietnamese glosses via API
npm run collect-audio && npm run generate-audio  # Edge-TTS female + male
```