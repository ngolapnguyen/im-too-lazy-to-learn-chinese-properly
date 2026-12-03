Reference only: throwaway prototype and plan; not part of the app build. Excluded from lint/tsc/vitest/playwright of the main app.

# Hán Võ Quán: game plan (2026-12-03)

Throwaway Phaser prototype and design docs for the real game slice. Do not import this folder into the app Vite/tsconfig graph.

| File | What |
|---|---|
| `GAME_DESIGN.md` | Thiết kế game (tiếng Việt): quan điểm, thế giới/meta, roster kiểu chơi theo kỹ năng, chi tiết từng bài, FSRS, juice, lý thuyết, cắt gì, slice đề xuất, 3 ải mẫu, quyết định cần Lập xác nhận, lỗi dữ liệu |
| `ARCHITECTURE.md` | Engine comparison (measured sizes), React shell + one lazy Phaser 4 canvas, contract/bus, loop/sim/RNG, crisp text + font coverage, asset pipeline & licenses, keyboard + IME risk, FSRS reuse, testing, perf budget, folders, phases, risks |
| `VERTICAL_SLICE_PLAN.md` | Milestone 1 for the cloud coding agent: 10 ordered tasks with acceptance tests; what to defer |
| `DESIGN_REFRESH_NOTE.md` | What in the earlier design-refresh work stays valid vs what the game HUD supersedes |
| `prototype/` | Throwaway Vite + React + Phaser 4.2.1 + TS prototype: Tỉ võ + Đánh cột gỗ. From this folder: `npm install`, `npm test` (10), `npm run e2e` (11) |
| `screens/` | Representative screenshots from the prototype (1366×768): menu, Tỉ võ question / siêu chiêu / K.O., Đánh cột gỗ battle / sai thanh điệu |

## Decisions already confirmed (2026-12-03)

- First slice: Tỉ võ + Đánh cột gỗ. Gõ chuông comes later.
- Default difficulty: easy (wrong answers cost little HP).
- IME: remind the player to turn off Unikey/EVKey when entering a pinyin-typing mode.
- First-slice art: code-drawn pixel art is enough; focus on gameplay.

## Known prototype issue

The wooden dummy (cột gỗ) is oversized relative to the fighter and dominates the screen. Shrink it and rebalance fighter / dummy / floor scale in the real implementation.

## How to run the prototype (optional, separate from the app)

```bash
cd docs/game-plan/prototype
npm install
npm test
npm run dev
```
