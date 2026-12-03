# Hán Võ Quán: technical architecture

> Audience: Lap and the cloud coding agent. Written in English so code identifiers stay consistent. Repo baseline: `ngolapnguyen/im-too-lazy-to-learn-chinese-properly` @ `f157f4d`.
> **Tóm tắt tiếng Việt:** Giữ app React hiện tại làm "vỏ" (menu, bản đồ, bí kíp, tổng kết). Mỗi trận là **một canvas Phaser 4** được tải lười (chỉ tải khi bấm chơi lần đầu, ~357 KB gzip).
> Hai bên nói chuyện qua một contract có kiểu: React gửi `GameLaunchConfig`, Phaser trả `GameResult`. Phaser không đụng tới Zustand/Dexie/FSRS.
> Logic trận là **mã thuần** (không phụ thuộc Phaser), chạy bước cố định 60 Hz, có seed, nên test được bằng Vitest. Prototype chứng minh tất cả điều này.
>
> Everything marked **measured** was run on the cloud box (headless Chromium, SwiftShader-class WebGL). Everything marked **unverified** is from docs or estimates.

## 1. Recommendation in one paragraph

Use **Phaser 4 (4.2.1)** for gameplay inside the existing **Vite + React 19** app, as **one lazily loaded canvas** mounted by a `PlayScreen` React component.
React keeps menus, map, theory (bí kíp), pause overlay text, and results. Gameplay rules live in **pure TypeScript sims** (`sim/duel.ts`, `sim/battle.ts`)
stepped at a fixed 60 Hz with a seeded RNG; Phaser scenes only render sim state and play juice. Keys come from the repo's existing central keymap router
(Phaser keyboard disabled). Persistence stays exactly as is (zustand save + dexie + ts-fsrs); the shell converts `GameResult` into one FSRS grade per item.

## 2. Engine comparison (honest)

| Option | Gzip cost in a Vite build | What you get | Problems for this project | Verdict |
|---|---|---|---|---|
| **Phaser 4.2.1** | **357 KB** (measured, whole lib, one chunk) | scenes, tweens, particles, cameras/shake, text, loader, WebGL renderer; actively developed; repo ships agent skill docs (`skills/v3-to-v4-migration`, `v4-new-features`) | biggest bundle; v4 renamed some APIs (no `setTintFill`, FX → Filters, canvas renderer deprecated), so many v3 tutorials are slightly off | **Chosen** |
| Phaser 3.90 | 319 KB (measured) | same features, huge tutorial base | **last v3 release (May 2025)**; new work goes to v4 | Acceptable fallback, not for a new project |
| PixiJS 8 | ~171 KB over many lazy chunks (measured, sum of chunks) | fastest 2D renderer, great text | renderer only: no scenes, tweens, particles, input, sound; we'd rebuild half of Phaser | No |
| Kaplay 3001 | 69 KB (measured) | tiny, fun API, good for jams | weaker TypeScript ergonomics and global-style API; less control over text resolution and HiDPI; smaller ecosystem | Viable "lite" alternative if bundle mattered more than tooling |
| Godot 4 web export | multi-MB wasm + pck (**unverified**, not built) | real editor, animation tools | separate toolchain and language; CJK fonts must be embedded (MBs); threads need COOP/COEP headers; hard to share TS logic, FSRS, tests with the React app | No |
| Cocos Creator | several hundred KB to MB (**unverified**) | editor, animation, UI | editor-centric workflow, awkward for an agent working from a repo; heavier; less mainstream outside China | No |
| Plain Canvas 2D | 0 KB | full control | every tween, particle, scene, text cache, scale handling by hand | No (prototype would have taken 3× longer) |

Why Phaser over Kaplay despite 5× size: the 357 KB chunk loads **only when the player first presses play**, from cache afterwards; the app already ships ~540 KB gz of JS (the hanzi stroke data alone is 197 KB gz).
In exchange we get mature tweens/particles/cameras that the juice relies on and fine control over HiDPI text (§6). Phaser 4 over 3: v3 is end-of-line and our usage
(sprites, text, graphics, tweens, particles, cameras) is the same API in both; the only v4 change we hit was `setTintFill` → `setTint(c).setTintMode(Phaser.TintModes.FILL)`.

## 3. Shape: React shell + one Phaser canvas

```
React (existing app)                               Phaser 4 (lazy chunk)
──────────────────────────────                     ─────────────────────────────────────
Map / chapter select                               mount.ts  (the ONLY file importing 'phaser')
Lesson slides (bí kíp)                               BootScene     generate textures, start mode scene
Briefing                                             FightScene    Tỉ võ renderer   ← sim/duel.ts
PlayScreen ── import('…/mount') ──────────────▶      BattleScene   Cột gỗ renderer  ← sim/battle.ts
  ├ key layer (router)  ── toGame.input ───────▶     (later) ToneBellScene, ForgeScene, …
  ├ pause overlay (DOM)  ◀── toShell events ──
  └ voice service (HTMLAudio)  ◀── 'voice' requests
Results → gradesFromResult → ts-fsrs → dexie
```

- **One canvas, created on PlayScreen mount, destroyed on unmount** (`game.destroy(true)`); nothing Phaser lives across screens. Simple and leak-free; the cost is ~100 ms boot (measured `loadMs` 93 ms after the chunk is cached).
- **Long text stays DOM** (pause menu, hints, theory, results). Canvas text is limited to short HUD strings, prompts and answers.
- `PlayScreen` awaits `document.fonts.load(...)` for the four font roles before mounting, otherwise canvas text bakes the fallback font.

## 4. Contract and event bus

Defined once in `src/game/contract.ts` (prototype: `prototype/src/game/contract.ts`). Phaser never imports zustand/dexie; React never imports Phaser.

```ts
type GameModeId = 'duel' | 'pinyin-battle' | 'tone-bell' | 'radical-forge' | 'water-carry' | 'kata-order'

interface ContentItem { id: string /* FSRS key, e.g. 'hsk1:中国' */; hanzi: string; pinyin: string /* marked */; rawPinyin: string /* zhong1guo2 */;
  meaningVi: string; hanViet?: string; audio?: string; theoryRef?: string; posVi?: string }

interface GameLaunchConfig {
  nodeId: string; mode: GameModeId; titleVi: string
  content: ContentItem[]           // already chosen by FSRS in the shell
  difficulty: { hp: number; speedMul: number; showMeaning: boolean; hintAfterMisses: number }
  seed: number                     // same seed + same inputs ⇒ same game (replays, tests, bug reports)
  waves?: WaveSpec[]               // pinyin-battle
  duel?: DuelSpec                  // duel: opponent {nameVi, hp, attackIntervalMs, heavyEvery}, playerHp, weakItemIds, promptMix
}

type MistakeKind = 'tone' | 'syllable' | 'escaped' | 'unknown_target' | 'timeout' | 'wrong_pick' | 'block_fail'
interface GameResult {
  nodeId: string; outcome: 'win' | 'lose' | 'quit'; score: number; maxCombo: number; hpLeft: number; seed: number; durationMs: number
  mistakes: { kind: MistakeKind; itemId: string; expected: string; typed?: string; atMs: number }[]
  itemsSeen: { itemId: string; seen: number; correct: number; wrong: number; firstCorrectLatencyMs?: number }[]
}
```

Recommendation for the real repo: make `GameLaunchConfig` a **discriminated union per mode** (`{mode:'duel', duel: DuelSpec} | {mode:'pinyin-battle', waves: WaveSpec[]}`) instead of optional fields.

Bus (`bus.ts`, 30 lines): two typed `Channel`s.
- `toShell`: `ready` · `hint-request {itemId}` · `paused` · `resumed` · `finished {result}` (+ voice requests through an injected `voice.play(item)` callback).
- `toGame`: `pause` · `resume` · `quit` · `input {action}` where action is `char | submit | backspace | clear | pick(0–3) | replay-audio`.

Inputs are **semantic actions**, not key codes, so the sim never knows about keyboards (and hot-seat or touch later is just another producer).

## 5. Scenes, loop, entities, RNG

- **Scenes:** `BootScene` (generate pixel textures, then start the mode scene), one scene per mode (`FightScene`, `BattleScene`), `TextLabScene` (dev only).
  Scene responsibilities: own the sim state, feed it inputs, step it, drain its events into visuals and SFX, push a snapshot to `window.__game` in dev/test builds.
- **Fixed timestep:** `FIXED_DT_MS = 1000/60`; accumulator; at most 5 steps per frame; frame delta clamped to 250 ms (tab switch) so nothing "fast-forwards".
  The sim is a pure function `step(state, dt, rng) → state + events[]`. Test **measured**: the same seed and inputs give the identical `GameResult` at 30 fps and 144 fps.
- **Entities:** plain data in the sim (`enemies[]` with `uid`, `itemId`, `lane`, fuse `y`; duel `question {qid, kind, options, correctIndex, heavy}`, `aiCharge`, `stunMs`, `superMeter`, `defenseUpMs`).
  The scene keeps a `Map<uid, GameObject>` and reconciles each frame. No ECS library; this game has < 20 live entities.
- **Events** (`player-hit`, `wrong`, `ai-windup`, `block`, `super`, `ko`, `kill`, `escape`, `wave`, …) are queued by the sim and drained once per rendered frame. Juice is driven only from events, so sims stay headless-testable.
- **Seeded RNG:** mulberry32 (`rng.ts`), seed from `GameLaunchConfig.seed`. Used for spawn lanes, question order, distractors, option shuffling. Never `Math.random()` in sims.
- **Pause:** the shell sends `pause`; the scene stops stepping the sim (verified in e2e: sim time frozen while paused). In the prototype, in-flight tweens (≤ 1 s of juice) keep playing; the real version should also call `this.tweens.pauseAll()` / `this.time.paused = true`.

## 6. Crisp text: Vietnamese, pinyin, hanzi

**Measured result:** canvas text is as sharp as DOM text at dpr 1, 1.25 and 2 (`screens/textlab-dpr*.png`, `screens/duel-dpr2.png`, `screens/cotgo-dpr2.png`). Default Phaser setup is visibly blurry at dpr ≥ 1.25 (red reference line in the text lab).

How:
- `scale.mode = Phaser.Scale.NONE`; canvas backing size = CSS size × dpr (dpr capped at 2); `zoom = 1/dpr`; main camera `setOrigin(0,0).setZoom(dpr)`, so all game code works in CSS pixels.
- Every `Text` gets `resolution: dpr`. `pixelArt: true` keeps sprites nearest-neighbour while text is rendered at native resolution.
- `ResizeObserver` on the host div → `game.scale.resize(w*dpr, h*dpr)`; canvas absolutely positioned inside an `overflow:hidden` host (an in-flow canvas caused a resize feedback loop: 420 px viewport grew to 732 px).
- Wait for `document.fonts.load` per role before creating text.

**Font coverage (measured with fontTools on the actual font files):**

| Font | Vietnamese (ạ ả ơ ư ặ…) | Pinyin carons ǎ ǐ ǒ ǔ ǚ ǜ | Role |
|---|---|---|---|
| Pixelify Sans (repo's HUD font today) | **missing** | **missing** | do not use for Vietnamese or pinyin |
| Be Vietnam Pro (repo body font) | yes | **missing**: fallback ǎ renders like Vietnamese ă | `VI_BODY` (Vietnamese only) |
| IBM Plex Mono | yes | yes | `PINYIN`, and any line mixing Vietnamese + pinyin ("Sai thanh: bạn gõ sǎn, đúng là sān") |
| VT323 | yes | no | `VI_PIXEL` (pixel-style Vietnamese headings: "PHÁ SƠN QUYỀN", "ĐỠ! THỦ +") |
| Noto Sans SC | n/a | n/a | `HANZI` |

This also affects the current app, not just the game: any pinyin with a caron rendered in Be Vietnam Pro or Pixelify is wrong today.

## 7. Asset pipeline (free budget)

**Art is the biggest production risk** of the fighting mode. Plan:
1. **Now (prototype, slice):** sprites are **ASCII grids in code** (`pixelTextures.ts`) turned into textures at boot: disciple idle/punch/block, opponent via palette swap, sparks, wood chips, hearts.
   Zero license risk, zero files, tiny. Motion comes from tweens (lunge, knockback, KO fall, shake, after-images), not frames.
2. **Upgrade path without money:** draw 3–5 pose frames per fighter (idle ×2, punch, block, hit, KO) in **LibreSprite** or **Piskel** (both free), export a spritesheet, pack with **free-tex-packer**, load with `this.load.spritesheet`.
   New opponents = palette swaps of the same frames.
3. **CC0 sources** for backgrounds, particles, UI: Kenney.nl (CC0), OpenGameArt and itch.io packs filtered to CC0. Record each asset in `public/CREDITS.md` with URL and license even when CC0. Avoid CC BY-NC and "free for personal use" packs.
4. **AI image generation:** fine for one-off stills (backgrounds, Sư phụ portrait, map). **Unreliable for multi-frame characters** (pose-to-pose consistency drifts, pixel grid not respected). If used, generate one reference pose, then hand-pixel the other frames. Check the tool's terms for commercial use.
5. **Audio:** voice = existing audio-cmn (hugolpz) clips, **CC BY-SA 4.0** → needs a visible credits page (already a requirement today). SFX = WebAudio synthesized beeps (prototype) → upgrade with jsfxr/sfxr-generated WAVs (you own the output) or Kenney CC0 audio packs.
   Phaser audio is disabled (`audio.noAudio`); voice goes through the shell's audio service so mute/volume settings stay in one place.

## 8. Keyboard routing (and the IME risk)

- Phaser keyboard and pointer input are **disabled** in the game config. The repo already has a central router (`src/lib/keymap/router.ts`, one capture-phase window listener, layers by priority).
- Add two layers: `KEY_LAYER_PRIORITY.playingGame = 100` (replaces `playingQuiz` while a Phaser game is mounted) and reuse `playingPaused = 150`. The game layer maps keys → semantic actions and sends `toGame.input`.
- Per-mode keymaps: duel `1–4`/`h j k l` → `pick`, `Space` → replay audio, ignore `e.repeat`; pinyin-battle `a–z`, `1–5` → `char`, `Enter` → submit, `Backspace`, `Delete`, `Space`. `Esc` → pause everywhere. Paused layer: `Esc`/`Enter` resume, `Q` quit, `S` codex, swallows the rest.
- Add the new contexts (`playing.duel`, `playing.pinyin-battle`) to `KEYMAP_CATALOG` so `validateFullKeymap()` keeps catching conflicts and hints stay generated.
- **IME risk (unverified on a real Vietnamese setup, but high likelihood):** many Vietnamese users keep Unikey/EVKey in Telex mode, which rewrites `s`, `f`, `r`, `x`, `j`, `w`, `aa`… into diacritics.
  The repo's typing has no `isComposing`/composition handling. Keydown-based typing may receive composed or altered keys. Mitigations for the slice: (a) detect `e.isComposing` / `key === 'Process'` and show "Tắt bộ gõ tiếng Việt (Ctrl+Shift)" banner;
  (b) use `e.code` (`KeyS`) rather than `e.key` for letters in pinyin-battle; (c) add an e2e test that dispatches composition events. Needs a manual test on Lap's machine.

## 9. Persistence and FSRS reuse

- No new stores. The shell, not the game, reads due items (`dueWordReviews`, dexie `hvn-hsk-review-v1` keyed by hanzi) and builds `content` (~60% due / 30% learning / 10% new-from-this-lesson) plus `duel.weakItemIds` (highest FSRS difficulty or lapses among the content).
- After `finished`, `gradesFromResult(result)` (prototype `fsrsMapping.ts`, tested) gives **one grade per item per session**: any mistake → Again; first correct > 7 s → Hard; < 2.5 s → Easy; else Good. Feed into the existing `ts-fsrs` review path.
- The zustand save (`hvn-player-save-v3`) gets node completion/stars from `outcome` + `score` exactly like quiz completion today. A save migration is only needed if belt/codex fields are added (not in the slice).
- Later: skill-split FSRS keys (`中|read`, `中|listen`, `中|form`) need a dexie schema version bump; out of slice.

## 10. Testing

- **Vitest on pure modules** (no DOM, no Phaser): sims, rng, distractor filtering, `gradesFromResult`, content builders. Prototype has 10 tests:
  determinism by seed; frame-rate independence (30 vs 144 fps); perfect bot wins; idle loses; tone mistake costs 1 HP and grades Again; always-press-1 loses and correct indices spread over all 4 keys; no ambiguous distractors (二 never next to 两); wrong pick costs 140 HP.
- **Playwright with `window.__game`** (dev/test builds only): `snapshot()` exposes sim state (incl. `question.correctIndex`), fps, frame times; `lastResult` exposes the `GameResult`.
  Bots play through **keyboard only** and assert outcomes, mistakes, no console errors, page fits the viewport. Prototype: 11 e2e tests, all passing (§15).
- **Screenshot tests:** fixed seed + `deviceScaleFactor` 1.25/2 + `toHaveScreenshot` with a small threshold for HUD regions. In the prototype screenshots are saved for review rather than diffed (no baselines yet).

## 11. Performance budget

| Item | Budget | Measured in prototype |
|---|---|---|
| Phaser chunk (lazy, first play only) | ≤ 380 KB gz | **357 KB gz** (Vite report; 351 KB with `gzip -9`) |
| Game code chunk (`mount` + scenes + sims) | ≤ 60 KB gz for the slice | **14.6 KB gz** (both modes) |
| Shell index (prototype: React + shell) | n/a for the real app | 76 KB gz |
| Initial app load | **no regression**: Phaser must not enter the main chunk | verified with Playwright: 0 requests for `phaser-*`/`mount-*` on the menu, 2 after starting a fight |
| Mount to first frame | ≤ 300 ms after chunk cached | 93 ms (`loadMs`, headless) |
| Frame | 60 fps, sim step ≤ 2 ms | duel 1024×594: rAF p50 16.7 ms, p95 17.0 ms; Phaser fps 59.8; CPU per frame avg 0.46 ms, p95 0.6 ms |
| Fonts | only glyph subsets used | fontsource splits Noto Sans SC into unicode-range woff2 files; browser fetches only needed ranges (count not measured) |

Caveat: headless Chromium on a cloud VM with software WebGL. Spikes (max 74–82 ms) coincide with screenshot captures and GC. Real laptop numbers are **unverified**; add an fps overlay (`?fps=1`) and test on Lap's machine.

## 12. Folder structure for the real repo

```
src/game/
  contract.ts            shared types (only file both sides import)
  bus.ts                 typed channels
  fsrsMapping.ts         GameResult → FSRS grades
  content/               builders: node + FSRS state → GameLaunchConfig (pure, tested)
  sim/                   rng.ts, duel.ts, battle.ts (+ *.test.ts) – no Phaser imports
  phaser/                mount.ts (only Phaser importer), fonts.ts, pixelTextures.ts, sfx.ts
    scenes/              BootScene.ts, FightScene.ts, BattleScene.ts
src/components/play/     PlayScreen.tsx, PauseOverlay.tsx, GameResults.tsx (React)
src/lib/keymap/          + playing.duel / playing.pinyin-battle contexts
e2e/game/                Playwright specs using window.__game
```
Import boundary (oxlint `no-restricted-imports`, or a Vitest test scanning imports): `phaser` only allowed in `src/game/phaser/**`; `zustand`/`dexie` forbidden in `src/game/**`.

## 13. Migration phases

1. **Data fixes** (no game code): shuffle multiple-choice options with a seed; fix pinyin errors (几 jǐ, 个 gè, 号 hào, capitalization); rename HSK1 unit titles; font role fix for pinyin. Ships value even if the game slips.
2. **Engine skeleton:** contract, bus, rng, Phaser 4 lazy chunk, PlayScreen, key layers, `window.__game`, CI e2e.
3. **Vertical slice:** Tỉ võ + Đánh cột gỗ on one HSK1 unit, FSRS wiring, results + theory link (see `VERTICAL_SLICE_PLAN.md`).
4. **Milestone 2:** Gõ chuông; training → duel buffs; daily review (Luyện công sáng) as a duel config.
5. **Milestone 3:** Ghép bộ thủ, Đi quyền phổ; belts/codex; sprite upgrade.
The existing quiz screens stay available behind a setting until each node type has a game mode.

## 14. Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Character art quality / frame consistency | high | tween-driven motion, palette swaps, 3–5 frames max per fighter, CC0 sources; AI only for stills |
| Vietnamese IME corrupts pinyin typing | high | detect composition, `e.code`, banner; manual test on Lap's machine |
| Wrong data punishes the learner unfairly | high (found real errors) | phase 1 data fixes before the slice |
| Recognition (1–4) becomes guessing | medium | seeded shuffle, conflict-filtered distractors, wrong pick costs more than a timeout |
| Bundle growth | low | lazy chunk, budget check in CI (`vite build` + size script) |
| Phaser 4 API drift from tutorials | medium | use the repo's v4 skill docs; avoid v3-only APIs |
| Performance on low-end laptops | unknown | fps overlay, cap dpr at 2, particle counts scale with fps |
| Juice overload hurts reading | medium | tone shake down (prototype peaks at intensity 0.014 ≈ 19 px at 1366 wide on a K.O./escape; normal hits ≈ 5 px) and later exclude the answer panel from camera shake (separate UI camera); "giảm hiệu ứng" setting (reduced motion) |

## 15. Prototype: what exists and how to run

`/workspace/game-plan/prototype` (Vite 8 + React 19 + Phaser 4.2.1 + TS). Throwaway; do not copy blindly.
- `npm run dev` · `npm run build` (tsc + vite) · `npm test` (Vitest, 10 tests) · `npm run e2e` (Playwright, 11 tests, starts `vite preview` on :4317).
- Menu: `1`/Enter Tỉ võ, `2` Đánh cột gỗ; `?textlab=1` shows DOM vs canvas text.
- Verified (measured): loads with no console errors; full keyboard-only playthrough of both modes at 1366×768 and 1024×594, page fits both; pause freezes the sim; crisp text at dpr 1.25 and 2.
- Not verified: real GPU/laptop fps, Safari/Firefox, real IME behaviour, audio playback quality in a real browser (headless plays silently).
