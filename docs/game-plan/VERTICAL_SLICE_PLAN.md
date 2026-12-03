# Vertical slice 1: Tỉ võ + Đánh cột gỗ on one HSK 1 unit

> For the cloud coding agent working in `ngolapnguyen/im-too-lazy-to-learn-chinese-properly` (baseline `f157f4d`).
> Read first: `GAME_DESIGN.md` §4.1, §4.2, §9 (why this slice) and `ARCHITECTURE.md`. Reference implementation (throwaway, but tested): `/workspace/game-plan/prototype`.
> **Tóm tắt:** Milestone đầu tiên đưa 2 bài (Tỉ võ, Đánh cột gỗ) vào app thật cho 1 đơn HSK 1, nối với bí kíp, FSRS và tổng kết. Sửa dữ liệu trước.

## Goal

A learner opens one HSK 1 node from the chapter map, reads the existing lesson slides, plays **Đánh cột gỗ** (typed pinyin) then **Tỉ võ** (1–4 duel)
on that unit's words plus due FSRS words, sees results with mistakes by type, presses `T` to reopen the theory card, and the FSRS schedule in dexie is updated.
Everything keyboard-only, Vietnamese UI, no regression to the existing quiz flow or initial bundle.

## Scope

In:
- Data fixes that the game depends on (task 1).
- Game engine skeleton: contract, bus, rng, lazy Phaser 4 chunk, PlayScreen, key layers, `window.__game` (tasks 2–4).
- Two modes ported from the prototype: `duel` (FightScene + `sim/duel.ts`) and `pinyin-battle` (BattleScene + `sim/battle.ts`) (tasks 5–6).
- Content builder from a node + FSRS state (task 7); FSRS write-back (task 8); results + theory link (task 9).
- One node wired end to end, behind a setting `gameMode: 'quiz' | 'game'` (default `quiz` until accepted) (task 10).

Out (defer): Gõ chuông, Ghép bộ thủ, Gánh nước, Đi quyền phổ, belts, codex, training→duel buffs, daily review as a duel, hot-seat, mobile/touch,
sprite sheets (keep code-drawn pixel grids), music, skill-split FSRS keys, Safari polishing, mic.

## Ordered tasks

Each task is one PR, CI green (`npm run lint && npm test && npm run build && npm run test:e2e`; lint is oxlint).

### 1. Data fixes (no game code)
- Shuffle multiple-choice options at render time with a seeded RNG (seed = nodeId + attempt). Today 28/28 HSK1 MC nodes and 11/14 intro nodes have the answer on key `1`.
- Fix `data/curriculum/hsk30-l1-words.json` + regenerate bundle: 几 `jǐ`, 个 `gè`, 号 `hào`, lower-case `sān/bǎi/nián`, add meanings 月 "tháng", 天 "ngày"; decide `多少 duōshao`; normalise compound spacing (`中国` → `Zhōngguó` or `zhōngguó`).
- Rename HSK1 unit titles to match contents (unit u01 "Số đếm" contains 爱, 爱好, 八, 爸), or regroup units by topic in `curriculum:build`.
- Pinyin font role: render pinyin with IBM Plex Mono (Be Vietnam Pro and Pixelify Sans lack ǎ ǐ ǒ ǔ ǚ; Pixelify also lacks Vietnamese diacritics).
- Existing e2e specs (e.g. `e2e/hsk-l1-walkthrough.spec.ts`) may assume the answer is on `1`; update them to read the correct option instead.
- **Accept:** unit test "no MC node has correctIndex constant across 20 seeds"; data test listing the fixed entries; screenshot of a pinyin-with-caron line.

### 2. Contract, bus, rng, mapping (pure)
- Add `src/game/contract.ts` (discriminated union per mode), `bus.ts`, `sim/rng.ts`, `fsrsMapping.ts` from the prototype.
- Import boundaries via oxlint `no-restricted-imports` (or a small Vitest test that greps imports, if the rule config is not supported): `phaser` only in `src/game/phaser/**`; `zustand`, `dexie`, `react` forbidden in `src/game/sim/**`.
- **Accept:** Vitest for rng determinism and `gradesFromResult` (Again on any mistake, Hard > 7 s, Easy < 2.5 s, else Good).

### 3. Lazy Phaser 4 mount + PlayScreen
- `npm i phaser@^4.2.1`. `src/game/phaser/mount.ts` is the only Phaser importer; config: `pixelArt`, input disabled, `audio.noAudio`, `Scale.NONE` + dpr camera zoom (ARCHITECTURE §6), ResizeObserver, `fps.target 60`.
- `src/components/play/PlayScreen.tsx`: `await import('../../game/phaser/mount')`, await fonts (`loadGameFonts`), mount, destroy on unmount. Expose `window.__game` only when `import.meta.env.DEV || import.meta.env.MODE === 'test'`.
- Add fontsource packages for `IBM Plex Mono` and `VT323` if not present.
- Add a `?fps=1` dev overlay (Phaser `game.loop.actualFps` + frame-time p95) for manual checks.
- **Accept:** e2e: menu loads with **0** requests to the Phaser chunk; opening a game requests it; build output shows a separate `phaser-*.js` ≤ 380 KB gz; main chunk size unchanged ±5 KB.

### 4. Keyboard layers
- Add `KEY_LAYER_PRIORITY.playingGame = 100` and contexts `playing.duel`, `playing.pinyin-battle` in `src/lib/keymap/types.ts` + `catalog.ts` (so `validateFullKeymap()` covers them). Reuse `playingPaused = 150` with `Esc/Enter` resume, `Q` quit.
- Pinyin typing: use `e.code` for letters; if `e.isComposing || e.key === 'Process'`, show banner "Tắt bộ gõ tiếng Việt (Unikey/EVKey) để gõ pinyin".
- **Accept:** keymap unit test passes; e2e: pause freezes sim time (`snapshot().state.t` unchanged over 1 s); composition event shows the banner.

### 5. Mode `pinyin-battle` (Đánh cột gỗ)
- Port `sim/battle.ts` + tests and `BattleScene.ts`; textures from `pixelTextures.ts`; SFX from `sfx.ts`; voice via the existing audio service (not Phaser audio).
- **Accept:** Vitest: determinism, 30 vs 144 fps same result, perfect bot wins, tone mistake = −1 HP + kind `tone`, idle loses.
  e2e @1366×768 and 1024×594: keyboard bot wins with one deliberate tone mistake, `GameResult.mistakes[0].kind === 'tone'`, no console errors, page fits viewport.

### 6. Mode `duel` (Tỉ võ)
- Port `sim/duel.ts` + tests and `FightScene.ts`. Keep: 4 prompt kinds, conflict-filtered distractors, seeded shuffle, chiêu tủ every 4th question from `weakItemIds`, block, KHÍ/super, K.O. wait for cinematic.
- Fix during port: pause should also pause tweens/timers; K.O.'d sprite overlaps the "ĐỐI THỦ" label at 1024×594 (move label or clamp fall position).
- **Accept:** Vitest: perfect player wins; idle loses with all `timeout`; always-press-1 loses and correct indices hit all 4 keys; 二 never with 两; wrong pick −140 HP and Again.
  e2e @ both viewports: bot answers via `snapshot().state.question.correctIndex` using both `1–4` and `h j k l`, makes one wrong pick, waits for one AI hit, gets a block and a super, sees "THẮNG!", no console errors, fits viewport. Screenshot at dpr 2 saved.

### 7. Content builder
- `src/game/content/buildLaunch.ts` (pure): input = node(s) of one HSK1 unit + `WordReviewCard[]` + seed + difficulty preset; output = `GameLaunchConfig` for each mode.
  Composition: unit words + up to 40% due words already introduced; never words the learner hasn't seen in a lesson. `weakItemIds` = top 5 by FSRS difficulty/lapses among content (fallback: unit words with most mistakes in this session).
  Map existing `DifficultyPreset` → duel `attackIntervalMs` 7000/5200/3600 and opponent HP 1200/1400/1600; battle hp 5.
- **Accept:** Vitest with fixture cards: no unseen word ever included; deterministic for a seed; weak items ⊆ content.

### 8. FSRS write-back
- On `finished`: `gradesFromResult` → for each item, load card (or `seedFromHanzi`), grade, `persistGradedCard`. Extend `gradeReviewCard` to accept an explicit `Rating` (today it only produces Again/Good/Easy with Easy < 4 s) so `Hard` is possible; keep the old signature for the quiz path.
- One grade per item per session even if both modes saw it (merge results: worst grade wins).
- **Accept:** Vitest with fake-indexeddb: after a duel with one wrong pick on 茶, 茶 is Again (due soon) and a fast-correct word is Easy.

### 9. Results + theory link
- `GameResults.tsx` (React): outcome, score, max combo, HP left, time, "Ôn lại" list, mistakes by kind in Vietnamese (`tone` "sai thanh", `wrong_pick` "chọn sai", `timeout` "chậm, bị đánh", `block_fail` "đỡ hụt chiêu tủ", `escaped` "để lọt").
  Mixed Vietnamese + pinyin lines use the Plex Mono role. Keys: `Enter` replay (new seed), `T` open the lesson slide/card most related to the top mistake kind (tone → tone chart; else the vocab card of the first wrong word), `Esc` back to map.
- **Accept:** e2e: after a fight with a wrong pick, `T` opens the lesson deck on that word.

### 10. Wire one node end to end
- Pick the HSK1 unit after task 1's regrouping that contains the numbers (or a "Số đếm" unit built from 一…十 两 百 零). Node flow: lesson slides → Đánh cột gỗ → Tỉ võ → results → chapter map.
- Setting `gameMode` in `SettingsScreen` (Vietnamese label "Kiểu chơi: Trắc nghiệm / Võ đường"), default `quiz`.
- **Accept:** e2e full journey from menu to updated chapter map with `gameMode=game`; the same journey with `quiz` still passes the existing e2e suite unchanged.

## Acceptance criteria for the whole slice

1. Keyboard only, from menu to results, at 1366×768 and 1024×594; no scrollbars; no console errors.
2. Initial load unchanged (no Phaser in the main chunk); Phaser chunk ≤ 380 KB gz; game code ≤ 60 KB gz.
3. 60 fps target with sim step p95 ≤ 2 ms in headless CI (fps overlay `?fps=1` for manual checks on Lap's laptop).
4. Text crisp at dpr 1, 1.25, 2 (screenshot artifacts in CI).
5. FSRS updated once per item per session; existing quiz flow unaffected.
6. All new pure modules have Vitest coverage; both modes have a full Playwright playthrough.
7. `public/CREDITS.md` lists audio-cmn (CC BY-SA 4.0) and any CC0 asset used.

## Manual checks for Lap (cannot be done in CI)

- Play both modes with Unikey/EVKey **on** and **off**; report what happens to pinyin typing.
- Real-laptop fps with `?fps=1`.
- Is "vừa" difficulty fair for a beginner? (Opponent attack every 5.2 s.)
