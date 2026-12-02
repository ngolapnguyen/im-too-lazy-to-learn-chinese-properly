# Hán Võ Quán — UI/UX Design System v1

> Working title: **Hán Võ Quán (汉武馆)** — "Chinese martial-arts academy". Repo: `ngolapnguyen/im-too-lazy-to-learn-chinese-properly`.
> Stack target: Vite + React + TS (strict) + Tailwind + Framer Motion + Zustand. UI language: **Vietnamese**.
> This is a **spec + static mockups**. Nothing in the repo was touched. Mockups live in `mockups/*.html`, screenshots in `shots/`.
> Source of truth for implementation: `tokens.css` (CSS variables), `tailwind.theme.extend.cjs`, `ds.css` (reference component CSS the mockups use — port to React components / `@apply`).

---

## 0. What was wrong, what this fixes

| Complaint | Decision |
|---|---|
| Answers weren't full width | Single content column (**960 px desktop**). Every answer is a **full-width row** (or a 4-col/2-col grid that fills 100%). Rows are ≥ 64 px high, whole row is the hit target. |
| UI looked like a form | Pixel-game chrome: 3 px hard borders, square corners, hard offset shadows (no blur), sprite NPC/boss/player, pixel hearts/stars, night-dojo scenery. Buttons physically "press" (translate Y). |
| Pixel font unreadable | **Pixelify Sans only for ≥ 24 px display/titles, weight ≤ 500.** Never for paragraphs, buttons, labels, HUD text. Digits are *never* Pixelify (5 and 8 are near-identical in it) — digits fall back to IBM Plex Mono via `unicode-range`. |
| No theory | Lesson screen: stepper + NPC speech + SVG tone chart + speaker table. No timer, no HP loss in lessons. |
| Cursor hidden / mouse dead | Mouse works everywhere. Every key action has a visible button with a key hint; hover states exist for everything. Cursor is never hidden. |
| Accessibility | AA contrast on every text pair (table §2), ≥ 3:1 for interactive borders, 2-layer focus ring, no colour-only signalling, S/M/L text, reduced-motion. |

## 1. Design principles

1. **Readable first, pixel second.** Pixel style lives in *borders, shadows, sprites, icons*; text stays in humanist sans (Be Vietnam Pro) / mono (Plex Mono) / Noto Sans SC.
2. **One column, full width.** Content column is 960 px; answers, slots, trays and banners all stretch to 100 % of it. No half-width answer buttons, ever.
3. **Keyboard-first, mouse-complete.** Every shortcut is shown as a key badge on the thing it triggers. Clicking does exactly what pressing does.
4. **State is never colour-only.** Each state combines ≥ 2 of: border *style* (solid / dashed / dotted), icon, text label, pattern, shape, position.
5. **Unforgiving but fair.** Wrong = lose HP, but the banner *always* says the right answer + why, and offers replay. Lessons and Practice mode (timer off) never punish.
6. **Pinyin always speaks.** Any pinyin/phonetic string is paired with a speaker button (exception: listening quizzes where the speaker would leak the answer → shown **locked** until the answer is graded).
7. **Calm layout, loud feedback.** Static screens are quiet (dark indigo, one accent); only the *result* of an action is loud (full-row colour + icon + label + motion).
8. **Fits 1280 × 800 without scrolling** for every quiz node at size M. At size L the page may scroll under a sticky action dock.

## 2. Colour tokens (dark theme only)

Concept: *night in the dojo* — ink-black/indigo surfaces, rice-paper text, **vermilion (chu sa)** as the single "do it" accent, gold for "selected/reward", jade for correct, rose for wrong, sky for audio/info/focus.

### 2.1 Surfaces & lines
| Token | Hex | Use | Text on it |
|---|---|---|---|
| `--bg-0` | `#0D0A14` | page, input wells | `--t-1` 17.3:1 |
| `--bg-1` | `#15101F` | HUD, dock, inset panels | `--t-1` 16.4:1 · `--t-2` 10.7 · `--t-3` 6.9 |
| `--bg-2` | `#1E1830` | panels, answer rows (default) | `--t-1` 15.1 · `--t-2` 9.8 · `--t-3` 6.3 |
| `--bg-3` | `#2B2347` | hover, buttons | `--t-1` 12.9 · `--t-2` 8.4 |
| `--line` | `#4A3F78` | **decorative** dividers only (2.0:1 — never the only boundary of a control) | — |
| `--edge` | `#7E70B8` | **interactive borders** (non-text 3:1: 4.35 on bg-1, 3.99 bg-2, 3.41 bg-3) | — |
| `--ok-bg` | `#0F2F25` | correct tint | `--t-1` 12.7 · `--jade` 8.5 |
| `--bad-bg` | `#3A1322` | wrong tint | `--t-1` 14.3 · `--rose` 6.5 |
| `--sel-bg` | `#33270E` | selected tint | `--t-1` 12.9 · `--gold` 9.0 |
| `--info-bg` | `#10283A` | info / active-slot tint | `--t-1` 13.3 · `--sky` 8.4 |

### 2.2 Text
| Token | Hex | on bg-1 | on bg-2 | Role |
|---|---|---|---|---|
| `--t-1` | `#F6F0E4` | 16.4 | 15.1 | primary |
| `--t-2` | `#C9C0DD` | 10.7 | 9.8 | secondary |
| `--t-3` | `#A298BE` | 6.9 | 6.3 | tertiary / locked / hints (still ≥ 4.5) |
| `--ink` | `#1A0A06` | — | — | text on bright fills: on red 6.8 · gold 11.8 · jade 11.4 · rose 7.8 · sky 10.6 |

### 2.3 Accents
| Token | Hex | on bg-1 | on bg-2 | Meaning |
|---|---|---|---|---|
| `--red` (vermilion) | `#FF6A4D` | 6.6 | 6.0 | **primary action**, boss, tone-4 |
| `--gold` | `#F6C445` | 11.5 | 10.5 | selected, reward, stars, current node |
| `--jade` | `#43E0A0` | 11.0 | 10.1 | correct, cleared, tone-2 |
| `--rose` | `#FF7A93` | 7.5 | — | wrong, damage, low-timer |
| `--sky` | `#62CCFF` | 10.3 | 9.4 | audio, info, focus ring, active slot, tone-1 |
| `--focus` | `#FFFFFF` | 19.6 on bg-0 | | outer ring colour (+ inner `--sky` ring, 10.8 on bg-0) |

### 2.4 Tone colours (always paired with number + shape + curve)
| Tone | Colour | Marker shape | Curve (5-level pitch) |
|---|---|---|---|
| 1 | `#62CCFF` | ● circle | 5→5 flat-high |
| 2 | `#43E0A0` | ■ square | 3→5 rising |
| 3 | `#F6C445` | ◆ diamond | 2→1→4 dip & rise |
| 4 | `#FF6A4D` | ▼ triangle | 5→1 falling |
| 5 (neutral) | `#C9C0DD` | ring / dashed | short, mid |

### 2.5 State colour map (answer rows)
default `edge` border on `bg-2` · hover `bg-3` + `t-2` border · selected `gold` on `sel-bg` · correct `jade` on `ok-bg` · wrong `rose` **dashed** on `bad-bg` + hatch · locked `line` **dotted** on `bg-1` · dim `line` solid on `bg-1`.

## 3. Typography

Fonts (unchanged from the repo, but with **hard usage rules**):

| Font | Role | Rules |
|---|---|---|
| **Pixelify Sans** | brand + display/h1/h2 only | **≥ 24 px (1.5 rem), weight 400–500** (700 closes the counters: "Cài" reads as "Oài"). No digits (stack = `'Pixel Digits','Pixelify Sans'`, where *Pixel Digits* = IBM Plex Mono Bold limited to `U+0030-0039, + % /`). Never in buttons/labels/body/HUD numbers. |
| **Be Vietnam Pro** | all UI text (buttons, labels, body, banners) | 400/500/600/700/800. Full Vietnamese diacritics. |
| **Noto Sans SC** | hanzi | weight 500 (700 for emphasis only) |
| **IBM Plex Mono** | pinyin, key badges, numerals in HUD, input slots | weight 600–700; tabular digits |

Scale (rem; `html` = 17 px at **M**, 15 px **S**, 19 px **L** → set via `html[data-fs=s|m|l]`, persisted in settings):

| Token | rem / px @M | line | font / weight | Use |
|---|---|---|---|---|
| `display` | 3.5 / 59 | 1.0 | Pixelify 500 | title logo |
| `h1` | 2 / 34 | 1.1 | Pixelify 500 | screen titles |
| `h2` | 1.5 / 26 | 1.15 | Pixelify 500 | panel titles |
| `h3` | 1.25 / 21 | 1.3 | Be Vietnam Pro 700 | prompt question ("Bạn nghe thấy âm nào?") |
| `lead` | 1.125 / 19 | 1.55 | BVP 400 | NPC speech, translations |
| `body` | 1 / 17 | 1.55 | BVP 400 | theory text |
| `small` | .875 / 15 | 1.45 | BVP 400–600 | captions, subs |
| `cap` | .75 / 13 | 1.35 | BVP 600, +6 % tracking, uppercase | field labels |
| `pinyin` | 1.5 / 26 | 1.2 | Plex Mono 600 | pinyin in text; answer rows 1.625 rem |
| `slot` | 2.75 / 47 | 1 | Plex Mono 700 | input slots |
| `hanzi-m/l/xl` | 2 / 3 / 6 rem | 1.2 / 1.1 / 1 | Noto SC 500 | inline / tile / hero hanzi (grid tiles clamp 4.5–6.5 rem) |
| `key` | 1.125 rem + .625 rem letter | 1 | Plex Mono 700/600 | key badge |

Minimum body text is 15 px at S. Never set body text below `small`. Vietnamese text may be 20–30 % longer than English: never fixed-width labels; allow wrap except inside buttons/badges (`white-space:nowrap`, shorten copy).

## 4. Spacing, radius, border, shadow

* **Spacing:** 4 px grid (Tailwind default). Common: 8 (gap in rows) · 12 (answer stack gap) · 16 (panel gap) · 24 (page padding at desktop) · 32+ (sections).
* **Radius:** `0` everywhere (pixel look). `2px` only to soften scrollbars/inline code. No rounded pills.
* **Border:** `2px` (`--bw-thin`) for chips/dividers/small controls; `3px` (`--bw`) for panels, buttons, answers, slots. Colour `--edge` for interactive, `--line` for decoration.
* **Shadow = hard offset, no blur:** `sh-1` `0 4px 0 #07050C` (resting) · `sh-2` `0 6px 0` (hover) · pressed `0 0 0` + translateY(4px) · `sh-in` inset `0 2px 0 rgba(255,255,255,.07)` top highlight on panels. Coloured bottom edge for primary (`#8C2A17`) and gold (`#8A6A10`) buttons.
* **Focus ring (all interactive):** `outline:3px solid #fff; outline-offset:3px; box-shadow:0 0 0 3px var(--bg-0), 0 0 0 6px var(--sky)`. Visible on `:focus-visible` only; it must never be clipped (use `overflow:visible` on lists).
* **Scanline/dither (optional flavour):** page background = 16 px dotted grid `radial-gradient(rgba(126,112,184,.14) 1px,transparent 1.5px)`; modal scrim adds 2 px horizontal scanlines.

## 5. Layout & breakpoints

| Breakpoint | Width | Content column | Page padding | Notes |
|---|---|---|---|---|
| **Desktop (primary)** | ≥ 1024, designed at **1280×800** | quiz/lesson-body **960** (`max-w-content`); map/settings/lesson shell **1120** (`max-w-wide`) | 24 | HUD 64 px high, dock ≥ 76 px, quiz fits 800 px at size M |
| **Tablet** | 640–1023 (design at 834) | 100 % − 2×20 | 20 | grid answers → 2 columns; lesson stepper hides; key-hint legend in dock hides (badges stay on rows); two-column layouts stack |
| **Mobile** | < 640 (design at 390) | 100 % − 2×16 | 16 | HUD 56 px, meta title hidden; rows ≥ 60 px; `a-sub` + state *words* hidden but state **icons stay**; wave visual hidden; dock = banner + one big button; bank 2 cols |

Vertical budget at 1280×800 / size M (quiz node): HUD 64 + pad 16 + node-head 36 + prompt ≈ 190 + 4 rows × 64 + 3 × 12 + pad 16 + dock 76 ≈ 800. Boss uses compact rows (52 px) + 187 px stage.

Z-order: dock (4) < HUD (5) < modal scrim (20). Dock is `position:sticky; bottom:0`.

## 6. Components

All states below are rendered in `mockups/16-answer-states.html` and `17-components.html`.

### 6.1 Button (`.btn`)
Min height 44 px (lg 56). Be Vietnam Pro 700 16 px, 3 px border, hard shadow. Optional trailing key hint `<span class="kbd-in">Enter</span>`.
| Variant | Fill / border / text | Use |
|---|---|---|
| primary | `--red` / `#FFB09F` / `--ink` | the *one* forward action per screen (Kiểm tra, Tiếp tục, Vào học) |
| secondary | `--bg-3` / `--edge` / `--t-1` | replay, compare, secondary |
| gold | `--gold` / `#FFE79A` / `--ink` | rewards, chapter tab current |
| ghost | transparent / `--line` / `--t-2` | tertiary (Quay lại, Khôi phục) |
| danger | `--bad-bg` / `--rose` / `--rose` | destructive confirm |
States: **hover** lift −2 px + lighter fill (`#3A3060`, red `#FF8266`, gold `#FFD76B`) + shadow 6 px · **active** +4 px, shadow 0 · **focus** double ring · **disabled** `--bg-1`, `--t-3` text, `--line` border, diagonal hatch, no shadow, `cursor:not-allowed` (hatch makes it non-colour-only). Transition 80 ms `steps(2)` for transform (the "pixel snap"), 140 ms linear for colour.

### 6.2 Key badge (`.key`)
40×40 (sm 28, inline 28 high). `--bg-0` fill, 2 px `--edge` border with **5 px bottom border** (reads as a key cap), Plex Mono 700 18 px. **Shows both bindings**: big number + tiny letter bottom-right (`1`/`H`, `2`/`J`, `3`/`K`, `4`/`L`); setting "Phím chọn đáp án" = *Số / HJKL / Cả hai* hides one. Wide variant for `Enter`, `Esc`, `Space`, `Backspace`, `Shift+R`. Inherits row state: selected = gold fill, correct = jade fill, wrong = rose fill (ink text), locked = `--line` border/`--t-3`.

### 6.3 Speaker button (`.spk`)
44×44 (sm 36, lg 72, xl 96). `--info-bg` fill, 2 px `--sky` border, sky speaker icon, 3 px hard shadow.
States: default · hover (lighter + lift 1 px) · **playing** (sky fill, ink icon, waves animate `steps(3)`; static filled style under reduced motion) · **locked** (dashed border, `speaker-off` icon, `--t-3`; `disabled` + `aria-disabled`; tooltip "Nghe được sau khi chọn") · focus ring.
Placement rule: **immediately right of any pinyin** (inline, `sm`) or at the end of an answer row (right-aligned, `sm`); big `lg/xl` in prompts. Label: `aria-label="Nghe mā"`. Click = play at current speed; `Shift`+click or the "Nghe chậm" button = 0.75×. Never autoplay twice.
**Structure rule (important):** the speaker is a *sibling* of the row's main button, never nested in it (nested `<button>` is invalid HTML and broke the previous implementation).

### 6.4 Answer row (`.ans`) — **the full-width component**
```html
<div class="ans is-selected">                    <!-- visual shell: border, bg, shadow, state class; width:100% -->
  <button class="ans-btn" aria-pressed="true">   <!-- flex:1, whole row clickable -->
    <kbd class="key">3<i>K</i></kbd>
    <span class="a-main"><svg tone-glyph/><span class="a-text">mǎ</span><span class="a-sub">thanh 3 · xuống rồi lên</span></span>
    <span class="a-state"><svg/>Đã chọn</span>
  </button>
  <button class="spk sm" aria-label="Nghe mǎ">…</button>   <!-- sibling -->
</div>
```
* Width **100 %** of the 960 content column; stacked with 12 px gap (list) — or `grid-cols-4` (tiles, 2 on tablet) for single-glyph answers (VISUAL_DISCRIMINATION, RADICAL_CRAFTING, SYNTAX_BUG_HUNT). Tiles are `clamp(11rem, 30vh, 19rem)` tall, hanzi `clamp(4.5rem, 11vh, 6.5rem)`.
* Height ≥ 64 px (boss compact 52). `role="group"` on the list; rows are `aria-pressed` toggles (select) — grading sets `aria-disabled` and adds a visually-hidden "Đúng/Sai".
* Selection model: **1–4 / H J K L selects, Enter submits** (default). Setting "Chọn là nộp luôn" = pick submits instantly (recommended for Khó). Re-pressing another key changes the selection. `Tab` is locked until the node is done/wrong, per spec (focus ring then moves with arrow keys / the same keys).

| State | Visual (≥ 2 non-colour cues each) |
|---|---|
| **default** | `--bg-2`, 3 px solid `--edge`, hard shadow 4 px, key badge neutral |
| **hover** | `--bg-3`, border → `--t-2`, lift 2 px, shadow 6 px, key border → white |
| **focus** | default + 2-layer ring (white outer, sky inner, 3 px offset) |
| **selected** | `--sel-bg`, 3 px **gold** border, **6 px gold left bar**, gold key badge, ➜ icon + "Đã chọn" label, sinks 2 px |
| **correct** | `--ok-bg`, **jade** border, 6 px left bar, jade key badge, ✓ icon + "Đúng", sinks 2 px, check pops (220 ms) |
| **wrong** | `--bad-bg`, **rose DASHED** border, diagonal rose hatch, rose key badge, text **line-through 2 px**, ✕ icon + "Sai", shake (360 ms) |
| **locked / disabled** | `--bg-1`, **dotted** `--line` border, no shadow, 🔒 icon + "Đã khoá", text `--t-3` (6.9:1), `aria-disabled` |
| **dim** (graded, not chosen/not answer) | `--bg-1`, solid `--line`, no shadow, text `--t-2` (10.7:1) — never < AA |
When the user is wrong, **both** the wrong row (wrong) and the right row (correct) are shown; the others go dim.

### 6.5 Pinyin input slots (`.slots` / `.slot`)
Grid of equal columns filling 100 % width: **Âm đầu | Vần | Thanh (1–5)** (3 cols; cloze uses one full-width bar). Each slot ≥ 88 px high, `--bg-0` well with inset top shadow, 3 px `--edge`, value Plex Mono 700 44 px, small uppercase label below.
States: empty (underscore, `--t-3`) · **active** (sky border + `--info-bg` + blinking 2 px caret; caret static under reduced motion) · filled · **ok** (jade border/bg, ✓ top-right) · **bad** (rose dashed border/bg, ✕ top-right) · focus ring. Below: **live preview** row (`ma_`, then `mā` + speaker) and an optional tone quick-table (key badges 1–5 with tone glyph). Typing `v` shows `ü`; tone key before vowel is accepted by the parser but slot shows normalised order.

### 6.6 HP hearts (`.hearts`)
Pixel hearts 24 px: **full** = solid vermilion with light highlight pixel and dark outline; **lost** = hollow violet outline (shape difference, not colour only) + numeric `4/5` in Plex Mono beside it; `role="img" aria-label="Máu: 4 trên 5"`. Lost animation: heart shatters (scale 1→1.3, 2 px jitter, then swaps to hollow) 360 ms; reduced motion = instant swap + banner text "−1 ♥". Boss HP uses 20-block bar with rose border (`.boss-bar`).

### 6.7 Timer bar (`.timer`)
20 blocks (each 5 %), 16 px high, 2 px gap, `--bg-0` well with `--edge` border + numeric `24s` (Plex Mono 700, right). `role="timer"`, labelled "Thời gian: còn N giây" (announce only at 10 s, 5 s, 0 — not every second).
| State | Rule | Look |
|---|---|---|
| normal | > 30 % | jade blocks |
| warn | ≤ 30 % | **gold** blocks, gold number |
| critical | ≤ 5 s | rose **diagonal-stripe** blocks, **⚠ icon**, rose number; blink 1 Hz (off under reduced motion) |
| paused | Esc / lesson / audio loading | dimmed 55 %, label "Đã dừng"; the timer **waits for audio ready** (`useNodeAudioGate`) |
| off | Practice mode | hidden; node worth no stars for time |
Time per question = base × difficulty multiplier (Dễ ×3.5 floor 10 s · Vừa ×2 · Khó ×1).

### 6.8 Feedback banner / dock (`.dock` + `.fb`)
After grading, the bottom **dock turns into the feedback banner** (full width, 3 px top border, tinted bg): `[icon tile] Title + one-line why ………… [secondary] [Tiếp tục ↵]`.
| Kind | Tile | Title | Border |
|---|---|---|---|
| ok | jade ✓ | "Chính xác! +10 XP" | solid jade |
| bad | rose ✕ | "Chưa đúng · −1 ♥" | **dashed** rose |
| info | sky ⓘ | hint | solid sky |
| warn | gold ⚠ | "Sắp hết giờ" | solid gold |
Banner has `role="status"` (polite). Title 20 px BVP 800 (not Pixelify). Body ≥ 15 px, must contain the **correct answer** and the **reason** in wrong cases. Primary button gets focus after grading so `Enter` continues. Slide-up 220 ms (instant under reduced motion).

### 6.9 Modal (pause, confirm)
Centered 480 px max, 3 px **gold** border, 8 px hard shadow, header strip `--bg-1`. Scrim `rgba(7,5,12,.78)` + scanlines; background content `saturate(.6)`. `role="dialog" aria-modal`, focus trapped, first item focused, `Esc` = resume (default action), restore focus on close. Pause menu items = full-width `.menu-item` rows (56 px) each with icon + label + key badge: Tiếp tục (Esc) · Chơi lại node (R) · Cài đặt (S) · Về bản đồ (M). Timer is stopped while open (chip "Đồng hồ đã dừng").

### 6.10 Other components
* **Panel** `bg-2`, 3 px edge, `sh-1` + top highlight, padding 20×24. `inset` variant: `bg-1`, `--line` border, no shadow.
* **Chip** 2 px border, 13 px 600 text; gold/jade/red/sky variants (text colour = border colour; all ≥ 6:1 on bg-1).
* **Menu item** 56 px row: icon · label (+ small sub) · key badge. Current = gold border + left bar + sel-bg.
* **Segmented control** (S/M/L, 0.75×/1×/1.25×, Số/HJKL/Cả hai): buttons ≥ 44 px, selected = gold fill **+ "✓"** prefix. `role=radiogroup`, ←/→ moves.
* **Toggle** 56×32 well, knob left/right, **"BẬT/TẮT" word** + jade/neutral colour; `role=switch`.
* **Slider** 14 px track, sky fill, 16×30 thumb; value announced; ←/→ steps 5 %.
* **Difficulty card** full-card radio: name (Pixelify 24) + rule table (Thời gian, Máu, Máu boss) + one-line note. Selected = gold border + top bar + "✓ Đang chọn".
* **Stepper** (lesson): done = jade ✓, current = gold bar, upcoming = neutral numbers.
* **Tone glyph** 44×32 SVG mini-contour in tone colour + square end-cap; **Tone chart** large SVG (§7.4).
* **Sprites:** NPC *Sư phụ Lý* (white beard, red robe), *Đệ tử* (player, red headband, teal gi), boss *Quái Thanh Điệu* (purple cyclops with horns) — 16×20-ish pixel grids authored as ASCII in `src/lib.py` (see `MASTER`, `PLAYER`, `BOSS`) → rendered as crisp SVG (`shape-rendering:crispEdges`, `image-rendering:pixelated`). Reuse as spritesheet frames later (idle 2 frames at 2 fps; none under reduced motion).

## 7. Screens (structure, 1280 desktop)

Common frame: `HUD (64)` → `main (centered column)` → `dock (sticky)`.
HUD (quiz): left meta (chapter · lesson) | timer bar (flex) + number | hearts + `4/5` | pause button + `Esc` hint. HUD (menus): title + hearts only.

### 7.1 Title / main menu — `01-title`
Full-bleed pixel night scene (moon, pagoda, layered ridges, stars) + vignette. Centered: pixel logo "Hán Võ Quán", 汉武馆 spaced in vermilion, one-line tagline, a 432 px menu card with 5 menu items (Tiếp tục [Enter] · Chơi từ đầu · Ôn tập hôm nay [R] · Cài đặt [S] · Phím tắt [?]). Sư phụ and Đệ tử sprites stand at the bottom corners. Footer: key legend + "Chuột & cảm ứng dùng được ở mọi nơi" + version/storage note. ↑↓ moves the gold current-item; mouse hover = same style.

### 7.2 Difficulty + settings — `02-settings`
Wide column (1120). Row 1: **3 difficulty cards** (Dễ / Vừa / Khó) with numeric rules. Row 2: three panels — *Hiển thị & trợ năng* (font S/M/L, giảm hiệu ứng, màu thanh điệu), *Âm thanh* (volume, voice speed, auto-play), *Điều khiển* (answer keys, select-to-submit, timer on/off). Segmented controls and sliders go on their own line (stacked layout) so labels never wrap. Dock: shortcuts + "Khôi phục mặc định" + **Xong**. Settings autosave.

### 7.3 Chapter map — `03-map`
Header chip row: chapter tabs (current gold, others locked/dotted) + star count. Left: 760×480 scene card with a dashed **path**; nodes are 68 px square tiles on it (done = jade + stars, current = gold + 3 px double ring + bob, locked = dotted + lock, boss = rose + skull). Each node has a numbered badge (matches `1–5` key) and label below. Right (336 px): detail panel for the focused node (type chip, name, description, **star goals**, **Vào học ↵**) + "Ôn tập hôm nay" card (12 thẻ · R). ←/→/H/L move focus, Enter opens. Tablet/mobile: panel stacks below the map.

### 7.4 Lesson (theory) — `04-lesson`
Left rail (240) = stepper (4 steps) + calm callout "không có đồng hồ, không mất máu". Main column: NPC speech bubble (Sư phụ) → **Tone chart panel** (SVG 720×300; 5 pitch levels 1–5 with "cao/giữa/thấp" labels; 4 contours, each with start ring, **end-marker shape + number**, 6 px stroke over 12 px dark halo → legible on any bg; legend chips repeat colour + number + Vietnamese name) → **Listen table** (Thanh · Pinyin · curve · Hán tự · Nghĩa · "gần giống tiếng Việt" · 🔊 per row, + "Nghe cả 4 [R]") → "Mẹo cho người Việt" callout (ngang/sắc/nặng analogies with the "gần giống ≠ giống hệt" caveat). Dock: Quay lại · **Tiếp: …** ↵. Text is `body` 17 px; no pixel font in paragraphs.

### 7.5 Node screens (all share: HUD → node-head → prompt panel → answer area → dock)
`node-head` = type chip (icon + Vietnamese name) + raw enum in `cap` + progress pips (done jade, current gold, todo hollow; `aria-label="Câu 3 trên 6"`).
| Node | File | Prompt panel | Answer area |
|---|---|---|---|
| AUDIO_MINIMAL_PAIR | `05a/b/c` | big speaker (72) + waveform bars + "Nghe lại [R]" + "Nghe chậm [Shift+R]" | 4 stacked **full-width rows** (key · tone glyph · pinyin · tone name · locked speaker→ unlocked after grading). 3 variants: choosing / correct / wrong |
| STRICT_PINYIN_TYPING | `06` | hanzi 96 px + Vietnamese gloss + speaker + typing tips | 3 equal slots (Âm đầu · Vần · Thanh) + live preview + tone quick-table |
| RADICAL_CRAFTING | `07` | "Ghép … tạo chữ «tốt, hay»" + equation tiles `女 + ? = ?` + pinyin/speaker | **4-col grid** of radical tiles (used tile locked/dotted "Đã dùng") |
| VISUAL_DISCRIMINATION | `08` | "Chữ nào nghĩa là «mắt»?" + pinyin/speaker | **4-col grid** of look-alike hanzi tiles (目 日 白 自) |
| TONE_SPEAKING_CHECK | `09` | hanzi + pinyin + speaker; **reference vs. user pitch curve** (sky solid thick line vs gold square-dotted line); legend chips use line style, not only colour | mic panel: push-to-talk (Space) mic button, similarity meter with 75 % threshold tick, attempts `2/3`; dock = verdict + Thử lại [R] + Tiếp tục [↵] |
| CLOZE_CONTEXT_TYPING | `10` | sentence with a labelled blank (pinyin above each hanzi, blank = sky underline box), Vietnamese translation with the missing word highlighted, sentence speaker | **one full-width input bar** + preview `shuǐ?` + speaker |
| TOKEN_REORDER | `11` | translation to reproduce | **full-width tray** with numbered slots (filled gold tokens / dashed holes) + **4-col token bank** with key badges (used = dotted "Đã đặt") |
| SYNTAX_BUG_HUNT | `12` | "Câu này có 1 lỗi. Tìm từ sai." + translation | **4-col token tiles** (hanzi + pinyin); after grading: correct tile "Đây là lỗi", grammar **callout** with the fix + rule, dock offers "Sổ tay" |

### 7.6 Boss fight — `13-boss`
Stage band (11 rem ≈ 187 px, 3 px border): night scene, Đệ tử sprite left with a **hearts tag**, boss sprite right with name + **20-block HP bar** and `3/5 ♥`; floating `−1 ♥` damage text. Below: question strip (round chip "Đòn 3/5", prompt, speaker) and 4 **compact full-width rows** (52 px). Timer is shorter (gold warn state shown). Win = boss shake + 3 flash frames → results. Lose = hearts to 0 → "Thất bại" results with retry.

### 7.7 Results — `14-results`
Centered panel over dimmed scene: chapter chip, title ("Đánh bại Quái Thanh Điệu!"), **3 large pixel stars** (centre larger; stagger pop 160 ms; hollow if not earned) + criteria sentence, four stats (Chính xác, Thời gian, Máu còn lại, XP — Plex Mono numerals), "Cần ôn lại" table with speakers (auto-added to FSRS queue), and 3 buttons: **Chương tiếp theo ↵ · Chơi lại R · Về bản đồ Esc**.

### 7.8 Pause overlay — `15-pause`
Modal over dimmed quiz (see 6.9). Default focus = Tiếp tục.

## 8. Motion spec

| Token | Value | Use |
|---|---|---|
| `d-1` | 80 ms | press/hover transform (`steps(2)` = pixel snap) |
| `d-2` | 140 ms | colour fades |
| `d-3` | 220 ms | banner slide-up, check pop, panel enter (`ease-out`) |
| `d-4` | 360 ms | wrong shake, heart shatter |
| `d-5` | 600 ms | star/score count-up, boss hit |
| ease `pop` | `cubic-bezier(.2,.9,.25,1.2)` | check mark, stars |
| ease `out` | `cubic-bezier(.2,.8,.2,1)` | slide/enter |
| ease `pixel` | `steps(2–6)` | anything that should look 8-bit (bob, shake, caret, waves) |

Per event: **select** row sinks 2 px 80 ms · **correct** row flash → jade, check pops 220 ms, banner rises 220 ms, +XP floats 600 ms · **wrong** row shakes (±6/6/4 px, 360 ms, 6 steps), heart shatters 360 ms, banner rises · **timer** blocks drop right-to-left per second (no easing); critical blink 1 Hz · **map** current node bobs 4 px, 1.2 s `steps(2)`, path draws on unlock 600 ms · **NPC** text types at 30 ms/char (Space/Enter completes instantly) · **speaker playing** waves 700 ms `steps(3)` · **stars** pop 160 ms stagger · **screen change** 140 ms cross-fade (no slides).

**Reduced motion** — honoured by both `@media (prefers-reduced-motion: reduce)` and the in-app toggle `html[data-motion=reduced]`: all `animation`/`transition` → none; typewriter off (full text immediately); shake → none (the **dashed border + ✕ + label** already carry the meaning); heart shatter → instant swap; map bob/blink/pulse off; timer keeps discrete block updates but critical state is static (stripes + ⚠); stars appear instantly; scene parallax/sprite idle frames off; screen change = instant. **No information is ever conveyed by motion alone.**

## 9. Accessibility checklist
* **Contrast:** all text pairs in §2 ≥ 4.5:1 (lowest used pair: `--t-3` on `--bg-2` = 6.3); large text/icons ≥ 3:1; interactive borders `--edge` ≥ 3.4:1 on every surface.
* **Not colour-only:** correct ✓ + label, wrong ✕ + label + dashed + hatch + strike, selected ➜ + label + bar, locked 🔒 + dotted, tones = colour + number + shape + curve, timer = colour + stripes + ⚠, hearts = solid vs hollow + number, toggles = word BẬT/TẮT, segmented = ✓.
* **Focus:** 2-layer ring (white + sky, 3 px offset) on every control; logical order; focus returns to the previous element after modals; the dock's primary button is focused after grading.
* **Targets:** ≥ 44×44 px (rows 64, tiles ≥ 176). Mouse/touch do everything keys do.
* **Text size:** S 15 / M 17 / L 19 px (rem-based; layouts tested at L: answers stay 100 % width, page scrolls under sticky dock — `05a-audio-pair-fsL.png`).
* **Screen readers:** `lang="vi"` on `<html>`, `lang="zh-Hans"` on hanzi spans, pinyin spans `lang="zh-Latn-pinyin"`; speakers have `aria-label="Nghe …"`; list `role=group`, rows `aria-pressed`; feedback banner `role=status`; timer announces at 10/5/0 s only; pips have `aria-label`.
* **Audio:** autoplay respects Settings; volume and speed are controls; visual waveform + "Nghe lại" ensure deaf/HoH users can still progress via Practice mode (timer off) and the revealed answer.
* **Motion:** reduced-motion mode (§8). **No flashing > 3 Hz.**
* **Keyboard model:** `Enter` confirm/continue · `R` replay · `Shift+R` slow replay · `Space` push-to-talk (hold) · `1–4` / `H J K L` choose · `Tab` locked until node done/wrong (then moves through dock buttons) · `Esc` pause (menus: back) · `Backspace` delete · `?` shortcuts sheet. Shortcuts are disabled while a text field/slot has IME composition.

## 10. Implementation notes for the coding agent
1. **Do not restyle ad hoc.** Copy `tokens.css` → `src/styles/tokens.css`, merge `tailwind.theme.extend.cjs` into `tailwind.config.ts`, then build components that match `ds.css` class-for-class (`Button`, `KeyBadge`, `SpeakerButton`, `AnswerRow`, `AnswerGrid`, `PinyinSlots`, `Hearts`, `TimerBar`, `Dock/FeedbackBanner`, `Modal`, `Panel`, `Chip`, `ToneGlyph`, `ToneChart`, `Sprite`).
2. `AnswerRow` props: `{ keyLabel: ['1','H'], state: 'default'|'selected'|'correct'|'wrong'|'locked'|'dim', children, sub?, tone?, speaker?: {text, state} }`. State is **one enum**, not booleans, so styles can't conflict (this fixes the post-timeout freeze class of bug: `answerLocked` blocks *only* answer keys; `Esc`, `R`, `Tab`, Enter-continue stay live).
3. Fonts: self-host (`@fontsource/*`) subsets `latin, latin-ext, vietnamese`; Noto Sans SC via unicode-range subset or system fallback. Define `Pixel Digits` @font-face (`unicode-range: U+0030-0039, U+0025, U+002B, U+002F`) from IBM Plex Mono Bold.
4. Sprites/hearts/stars are ASCII-grid → SVG (`lib.py` has the generators); port to a tiny `<PixelArt grid palette />` React component or export the SVGs.
5. Wrap quiz screens in `max-w-content mx-auto px-6`; **never** give `.ans` a `max-width`. Visual test: Playwright screenshot at 1280×800, 834×1112, 390×844 and assert `answerRow.boundingBox().width === container.boundingBox().width`.
6. Settings store keys: `difficulty`, `fontSize: 's'|'m'|'l'`, `reducedMotion`, `toneColors`, `voiceVolume`, `voiceRate`, `autoPlay`, `keyStyle: 'num'|'hjkl'|'both'`, `selectSubmits`, `timerOn`. Apply `fontSize` → `document.documentElement.dataset.fs`, `reducedMotion` → `dataset.motion`.
7. Add Tailwind variant: `addVariant('reduced', 'html[data-motion=reduced] &')` and use `motion-safe:`/`reduced:` consistently.

## 11. Tailwind `theme.extend` snippet
Full file: `tailwind.theme.extend.cjs` (colors point at CSS variables). Core of it:
```js
theme: { extend: {
  colors: { ink:{0:'var(--bg-0)',1:'var(--bg-1)',2:'var(--bg-2)',3:'var(--bg-3)'}, edge:'var(--edge)', line:'var(--line)',
            paper:{1:'var(--t-1)',2:'var(--t-2)',3:'var(--t-3)'}, vermilion:'var(--red)', gold:'var(--gold)', jade:'var(--jade)', rose:'var(--rose)', sky:'var(--sky)',
            tone:{1:'var(--tone-1)',2:'var(--tone-2)',3:'var(--tone-3)',4:'var(--tone-4)',5:'var(--tone-5)'} },
  fontFamily: { pixel:['"Pixel Digits"','"Pixelify Sans"','monospace'], body:['"Be Vietnam Pro"','"Noto Sans SC"','sans-serif'],
                hanzi:['"Noto Sans SC"','sans-serif'], mono:['"IBM Plex Mono"','monospace'] },
  fontSize: { cap:['.75rem',{lineHeight:'1.35',letterSpacing:'.06em'}], small:['.875rem','1.45'], body:['1rem','1.55'], lead:['1.125rem','1.55'], h3:['1.25rem','1.3'],
              h2:['1.5rem','1.15'], h1:['2rem','1.1'], display:['3.5rem','1'], pinyin:['1.5rem','1.2'] },
  borderWidth: { DEFAULT:'2px', 3:'3px' }, borderRadius: { DEFAULT:'0px', sm:'2px' },
  boxShadow: { hard:'0 4px 0 0 #07050C', 'hard-lg':'0 6px 0 0 #07050C', focus:'0 0 0 3px var(--bg-0), 0 0 0 6px var(--sky)' },
  maxWidth: { content:'960px', wide:'1120px' },
  transitionTimingFunction: { pop:'cubic-bezier(.2,.9,.25,1.2)', out:'cubic-bezier(.2,.8,.2,1)', pixel:'steps(2)' },
}}
```
(The mockups load Tailwind from the CDN with an equivalent hex-based config in each `<head>`, then use `ds.css` for the component classes.)

## 12. CSS variables
See `tokens.css` (copy of `:root` from `ds.css`). Summary:
```css
:root{
  --bg-0:#0D0A14; --bg-1:#15101F; --bg-2:#1E1830; --bg-3:#2B2347; --line:#4A3F78; --edge:#7E70B8;
  --t-1:#F6F0E4; --t-2:#C9C0DD; --t-3:#A298BE;
  --red:#FF6A4D; --gold:#F6C445; --jade:#43E0A0; --rose:#FF7A93; --sky:#62CCFF;
  --ok-bg:#0F2F25; --bad-bg:#3A1322; --sel-bg:#33270E; --info-bg:#10283A; --ink:#1A0A06;
  --tone-1:#62CCFF; --tone-2:#43E0A0; --tone-3:#F6C445; --tone-4:#FF6A4D; --tone-5:#C9C0DD;
  --focus:#FFFFFF; --focus-2:#62CCFF;
  --bw:3px; --bw-thin:2px; --r:0px;
  --sh-1:0 4px 0 0 #07050C; --sh-2:0 6px 0 0 #07050C; --sh-in:inset 0 2px 0 0 rgba(255,255,255,.07);
  --w-content:960px; --w-wide:1120px;
  --d-1:80ms; --d-2:140ms; --d-3:220ms; --d-4:360ms; --d-5:600ms;
  --fs-root:17px; /* html[data-fs=s] 15px · l 19px */
}
```

## 13. Files
```
/workspace/htt-design/
  DESIGN.md                      ← this document
  tokens.css · tailwind.theme.extend.cjs · ds.css
  mockups/index.html, 01…18-*.html, *-fsL.html (size L)
  shots/*.png  (1280×800 each; *-full = full page; *-mobile 390×844; *-tablet 834×1112; contact-sheet*.png)
  src/ (generator: lib.py sprites/icons/components, pages.py screens, ds.css, contrast.py)  · tools/ (playwright-core scripts)
```
Regenerate: `cd src && python3 pages.py && cd ../tools && node shotall.mjs all`.

## 14. Open decisions for Lap (defaults chosen)
* App name "Hán Võ Quán" is a placeholder — rename freely (only title screen + HUD brand).
* Difficulty numbers (Vừa ×2 / 5♥ / boss 3♥; Khó ×1 / 3♥ / boss 2♥) are proposals; Dễ matches the existing config (×3.5, floor 10 s, 8♥, boss 5).
* Selection = pick + Enter (safer); "Chọn là nộp luôn" available for hardcore.
* Light theme is out of scope for v1 (tokens are variable-based so it can be added).
