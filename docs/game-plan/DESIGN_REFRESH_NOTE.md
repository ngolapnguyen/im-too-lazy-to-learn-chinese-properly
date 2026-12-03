# Note: `/workspace/design-refresh` ("Dojo Night · Soft") vs the game plan

Short version: **the design refresh stays the spec for the React shell; the game HUD replaces only the in-quiz screens.**

## Still valid (keep for the React shell)
- **Tokens** (`tokens.css`, `tailwind.theme.css`): colours, spacing, radius, elevation, motion, measured contrast. The game canvas should read the same palette
  (export the hex values into `src/game/phaser/palette.ts` so HUD colours match the shell: gold accent, jade success, red error, night background).
- **Lesson shell layout and height budget** (§4): this is where bí kíp (theory slides, radical/vocab/tone/stroke decks, grammar cards) lives. Unchanged.
- **Menu, chapter map, settings, pause, keyboard hint language, accessibility checklist** (§6.1, 6.2, 6.12, 6.15, §7, §8). The map becomes the võ đường map with the same components.
- **Results** (§6.13 mock `07-results.html`): still the right layout for the post-fight React results screen; replace "BẠN CHỌN / ĐÁP ÁN" rows with mistakes by kind (sai thanh, chọn sai, chậm, đỡ hụt chiêu tủ) and add the `T` "mở bí kíp" action.
- **Content fixes** (§11) overlap with the game plan's data fixes; do them once.

## Superseded by the game HUD (Phaser canvas)
- **Quiz question** (§6.10, mock `06`) and **quiz feedback** (§6.11, mock `08`) for nodes that get a game mode: replaced by the Tỉ võ answer panel (prompt + 2×2 grid, key labels `1 · H` …) and the Đánh cột gỗ typing bar.
  They remain valid for the old quiz flow while `gameMode = quiz` exists.
- The HUD (HP, timer chips) in the lesson shell during play: replaced by in-canvas HP bars, KHÍ meter, opponent charge bar.

## Fixes the design refresh should take from the game work
- **Pixelify Sans has no Vietnamese diacritics** (verified with fontTools: missing ạ ả ơ ư …). The refresh uses it for the results stamp **"Kết ải!"**: `ế` and `ả` are missing (checked in the fontsource latin + latin-ext files), so the stamp renders with fallback glyphs. The wordmark "Hán Võ Quán" is fine (`á`, `õ` are Latin-1 and present). Use VT323 (pixel look, has Vietnamese) or Be Vietnam Pro 800 for any Vietnamese stamp.
- **Pinyin font:** the refresh picked **Inter** (has ǎ ǐ ǒ ǔ ǖ); the prototype canvas uses **IBM Plex Mono** (verified to have both Vietnamese and carons). Either is fine; pick one role `--font-pinyin` for both shell and canvas. Inter in canvas text was not tested.
- Hanzi: refresh uses LXGW WenKai for hero hanzi; the canvas uses Noto Sans SC (already a dependency, crisp at small sizes). Using WenKai in canvas would need the subset to include every game hanzi; not tested.
