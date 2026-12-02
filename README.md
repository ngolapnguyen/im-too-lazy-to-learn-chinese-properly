# 汉语 Terminal (Phase 1)

Web puzzle học tiếng Trung cho người Việt — **100% bàn phím**, không chuột trong lúc chơi. Milestone hiện tại: core engine + Chương 1 & 2.

## Chạy local

```bash
npm install
npm run dev
```

Mở URL Vite in ra (thường `http://localhost:5173`).

```bash
npm test    # Vitest — pinyinParser
npm run build
```

## Deploy to Netlify

Repo đã có `netlify.toml` — import GitHub trên [Netlify](https://app.netlify.com) (**Add new site → Import an existing project**) và deploy, không cần chỉnh build/publish thủ công.

| Setting | Giá trị (tự động từ `netlify.toml`) |
|---------|-------------------------------------|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node | **20** (`.nvmrc` + `NODE_VERSION`) |
| SPA | `/*` → `/index.html` (status 200) |

**Tài nguyên tĩnh:** Vite copy toàn bộ `public/` (gồm `public/audio/`) sang root site → URL MP3 dạng `/audio/ten-file.mp3` trong `chapters.ts`.

**HTTPS:** Netlify bật HTTPS mặc định — cần cho **Web Speech API** (TTS trong trình duyệt) và sau này **microphone** (push-to-talk / pitchy). Trên `http://localhost` vẫn chạy được TTS trong dev; mic yêu cầu secure context (HTTPS hoặc localhost).

Branch deploy: bật continuous deploy cho `master` hoặc branch bạn merge PR.

## Cách chơi (tóm tắt)

1. Menu → **Enter** → chọn chương **J/K** hoặc **↑/↓** → **Enter**.
2. Mỗi **nút puzzle** có đồng hồ; hết giờ = sai.
3. **HP** 5 (thường) / **BOSS HP** 3 (không gợi ý). Sai → mất HP, **combo** về 0.
4. Boss thua 3 lần → **làm lại** cụm boss.

## Phím tắt (cheat sheet)

| Phím | Hành động |
|------|-----------|
| **Enter** | Xác nhận / chuyển nút (sau khi hoàn thành) |
| **Esc** | Làm lại nút hiện tại |
| **Tab** | Mở giải thích (chỉ khi đã trả lời xong hoặc sai) |
| **R** | Nghe lại audio |
| **Space** (giữ) | Push-to-talk (stub — pitchy milestone sau) |
| **1–4** / **H J K L** | Đáp nhanh (AUDIO_MINIMAL_PAIR) |
| **Q W E / A S D / Z X C** | Lưới 3×3 (VISUAL_DISCRIMINATION) |
| **A S D F J K G H L** | Gõ bộ thủ (RADICAL_CRAFTING) |
| Gõ + **Enter** | STRICT_PINYIN_TYPING (`ni3 hao3` → `nǐ hǎo`, `v` → ü) |

### Gõ pinyin

- Số thanh **1–4** ngay sau âm tiết; **5** = thanh nhẹ.
- `nv3` → `nǚ`; sau **j/q/x/y** dùng `u` thường (`ju1`, `yu3`).
- **Không** tự sửa — sai thanh hiện diff tiếng Việt (vd. Thanh 1 vs Thanh 2).

## Audio

Trên mỗi nút, nếu có `prompt.audioUrl` / `options[].audioUrl`, app phát file MP3 trong `public/` (vd. `public/audio/ch1-zhi1.mp3` → URL production `/audio/ch1-zhi1.mp3`).

Nếu không có file → **Web Speech API** (`zh-CN`). Có thể tạo MP3 bằng Edge-TTS (hoặc script sau) và đặt cùng đường dẫn JSON.

Hiệu ứng UI (click, buzz, combo) dùng **Web Audio** oscillator — không cần file.

## Kiến trúc (chuẩn bị milestone sau)

- `src/lib/pinyinParser.ts` — engine pinyin + so sánh
- `src/store/gameStore.ts` — `reviewQueue` trong localStorage (FSRS / Dexie sau)
- `src/types/game.ts` — các `NodeType` phase sau đã khai báo sẵn

## Roadmap tiếp theo

- **Pitchy** — chấm thanh điệu khi nói (TONE_SPEAKING_CHECK)
- **Dexie + FSRS** — ôn từ `reviewQueue`
- **Script sinh nội dung** + MP3 hàng loạt
- Node: CLOZE_CONTEXT_TYPING, TOKEN_REORDER

## Công nghệ

Vite, React 19, TypeScript (strict), Tailwind CSS 4, Framer Motion, Zustand, Vitest — không backend.