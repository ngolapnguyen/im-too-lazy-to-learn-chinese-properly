# HSK 3.0 curriculum data sources

## Vocabulary spine (HSK 3.0, 2021)

| Dataset | URL | License | Use |
|---------|-----|---------|-----|
| **Complete HSK Vocabulary** | https://github.com/drkameleon/complete-hsk-vocabulary | **MIT** | Exclusive level lists `wordlists/exclusive/new/{1–7}.json` — hanzi, numeric pinyin, English, POS. `npm run curriculum:import -- 1`. |

English glosses are CC-CEDICT-derived in that project. If you republish modified English fields, follow **CC BY-SA 4.0**.

## Vietnamese & Hán-Việt (Level 1, free only)

| Dataset | URL | License | Use |
|---------|-----|---------|-----|
| **hanzi-sino-vietnamese** | https://github.com/binhbuithithanh/hanzi-sino-vietnamese | **CC BY 4.0** | `characters.json`: single-character `meaningVi`, `sinoViet`, mnemonic, strokeHint, radicals (`meaningViSource: hanzi-sv`). |
| **CVDICT** | https://github.com/ph0ngp/CVDICT (`CVDICT.u8`) | **CC BY-SA 4.0** | Multi-character Vietnamese defs matched on simplified + numeric pinyin (`meaningViSource: cvdict`). **ShareAlike:** publishing the app’s VI dictionary derivative may require CC BY-SA on those fields. |
| **hanviet-pinyin-wordlist** | https://github.com/ph0ngp/hanviet-pinyin-wordlist | **MIT** | Per-character Hán-Việt by traditional hanzi + syllable pinyin; composed when cognate-safe (`hanVietSource: hanviet-compose`). Simplified→traditional via **opencc-js** in `scripts/enrich-hsk30-lexicon.ts`. |
| **agent-draft** | In-repo | — | Residual entries in `docs/curriculum/REVIEW.md` for Lap. |

Pipeline: `npm run curriculum:import -- 1` → `npm run curriculum:enrich -- 1` → `npm run curriculum:build -- 1`.

## Grammar

`data/curriculum/grammar-hsk30-l1.json` — L1 grammar aligned to HSK 3.0 outline.

## Stroke order animation

| Dataset | URL | License | Use |
|---------|-----|---------|-----|
| **Make Me a Hanzi** | https://github.com/skishore/makemeahanzi (`graphics.txt`) | **ARPHIC** (see repo) | Stroke paths + medians in `src/data/hanzi/strokes-bundle.json`. Regenerate: download `graphics.txt` to `data/hanzi/cache/` then `npm run hanzi:strokes`. |

## Audio

- **TTS:** Microsoft Edge TTS (free), voices `zh-CN-XiaoxiaoNeural` / `zh-CN-YunxiNeural`, **mono ~48 kbps** via ffmpeg.
- **Layout:** HSK L1 clips under `public/audio/hsk/l1/{id}.mp3` for lazy CDN offload.
- **CDN:** set `VITE_AUDIO_BASE_URL` (e.g. Cloudflare R2 public bucket) — paths stay `/audio/...`; app prepends base URL. Local `/public/audio` remains fallback.

## Levels 2–9

`npm run generate-chapter -- <N>` after adding `grammar-hsk30-l{N}.json`.

## Regeneration

```bash
npm run curriculum:import -- 1
npm run curriculum:enrich -- 1
npm run curriculum:build -- 1
npm run collect-audio && npm run generate-audio
npm run curriculum:audio-report
```