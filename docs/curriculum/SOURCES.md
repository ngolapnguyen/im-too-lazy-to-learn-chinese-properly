# HSK 3.0 curriculum data sources

## Syllabus honesty (what is HSK vs our own content)

| Track | In app | Follows HSK 3.0 L1 word list? |
|-------|--------|-------------------------------|
| **HSK 3.0 L1 units** | Chapters after intro placeholders / lazy-loaded L1 bundle | **Yes** — vocabulary from `complete-hsk-vocabulary` exclusive L1 JSON; grammar from `grammar-hsk30-l1.json`. |
| **Phát âm nền tảng** (`ch1-zh-z-tones`, `ch2-jqx-radicals`) | Labeled “Phát âm nền tảng (ngoài danh sách từ HSK)” on map & lessons | **No** — custom pronunciation foundation: tones, stroke order, radicals, minimal-pair traps (zh/z, ch/c, sh/s, b/p, j/q/x, d/t). Optional/skippable; HSK L1 unlock only requires minimum tone/pinyin lesson (slide `ch1-s2`) or explicit skip. |

Trap minimal-pair nodes stay gated until the lesson slide `ch1-s-initial-pairs` (or later slides teaching the same concept id).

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

| Dataset | URL | License | Use |
|---------|-----|---------|-----|
| **audio-cmn** | https://github.com/hugolpz/audio-cmn | **CC BY-SA 4.0** | `64k/syllabs/cmn-{tonedPinyin}.mp3` (Chen Wang) — tones, minimal pairs, pinyin drills. `64k/hsk/cmn-{hanzi}.mp3` (Yue Tan) — HSK 3.0 L1 words & characters. Project: Hugo Lopez / PLIDAM-INALCO, Nicolas Vion. |

- **Tatoeba:** Example sentence audio from [Tatoeba](https://tatoeba.org) where license is CC BY, CC BY-SA, or CC0 (no NC). Files under `public/audio/tatoeba/`.
- **Fallback TTS:** Microsoft Edge TTS `zh-CN-XiaoxiaoNeural`, rate at most **−10%**, mono ~48 kbps — L1 gaps & example sentences without a human clip.
- **Layout:** `public/audio/human/{syllabs,hsk}/cmn-*.mp3` + `public/audio/tts/{id}.mp3` fallbacks; manifest marks `human-syllab` \| `human-hsk` \| `tatoeba` \| `tts-fallback`.
- **CDN:** set `VITE_AUDIO_BASE_URL` — paths stay `/audio/...`; app prepends base URL.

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