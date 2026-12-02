# 武侠学院 · Võ lâm học viện

16-bit pixel học tiếng Trung cho người Việt. Thế giới võ lâm nhỏ: mỗi chương là một **ải** (bamboo, thư viện, núi, thành…). **Puzzle đang chạy timer** có thể ẩn chuột khi idle; menu, bài học, bản đồ, kết quả dùng cả chuột và phím.

## Chạy local

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
```

## Luồng chơi

1. **Menu** — Chơi / Luyện tập / Cài đặt
2. Lần đầu: **tutorial** ngắn
3. **Bản đồ ải** — ải khóa đến khi xong ải trước; hiện sao
4. Mỗi ải: **Bài học** (NPC giảng, nghe mẫu, thử không mất HP) → **Khởi động** → **Thử thách** → **Boss**
5. **Kết quả** — 1–3 sao, độ chính xác, âm hay sai; sai vào review queue (localStorage, chuẩn bị FSRS)

**Độ khó Dễ / Vừa / Khó** — thời gian, HP, gợi ý. **Luyện tập** — không trừ HP.

## Cài đặt

Độ khó, chế độ luyện, đồng hồ, hệ số thời gian, auto-replay, hiện đáp án sau sai, tắt tiếng, **nhạc 8-bit** (Web Audio), **CRT scanlines** (tắt mặc định). Lưu `localStorage`.

## Phím tắt (gameplay)

| Phím | Hành động |
|------|-----------|
| **Enter** | Xác nhận / chuyển nút (sau khi hoàn thành) |
| **P** / **Esc** | Tạm dừng |
| **Shift+Esc** | Làm lại nút |
| **Tab** | Giải thích (khi mở khóa) |
| **R** | Nghe lại |
| **1–4** / **H J K L** | Đáp nhanh |
| Gõ + **Enter** | Pinyin chặt (`v` → ü) |

## Typography & accessibility

- **Pixelify Sans** — chỉ menu, HUD, nút pixel, tiêu đề ngắn.
- **Be Vietnam Pro** — thân bài tiếng Việt (≥17px, line-height 1.65).
- **IBM Plex Mono** — pinyin và số thanh (tabular figures, tránh nhầm `5` / `S`).
- **Noto Sans SC** — chữ Hán.
- Cài đặt: **cỡ chữ S/M/L**, **giảm hiệu ứng** (cùng `prefers-reduced-motion`), **âm lượng**, tương phản AA, focus ring, `aria-live` phản hồi đúng/sai (icon + viền, không chỉ màu).

## Nghệ thuật & credits

- Bảng màu ~16 màu (`src/art/academy.css`): indigo, đỏ trạch, vàng giấy, ngọc bích…
- Nền **parallax** theo chủ đề ải — CSS/SVG/canvas trong repo
- Nhân vật **đệ tử**, **sư phụ**, **boss** — React/SVG pixel, animation trong CSS
- **Cuộn thư** (talisman) cho Hán tự trung tâm; ô nhập kiểu **rune slot**
- HP = tim pixel; combo = thanh **khí**; hiệu ứng rung màn, flash đỏ, burst vàng
- **Font**: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) (SIL OFL), [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) (SIL OFL)
- **SFX/BGM**: Web Audio (nhạc nền tạo trong code)
- **Giọng đọc**: MP3 **Edge-TTS** (`zh-CN-XiaoxiaoNeural`, tốc độ −15%), đã commit trong `public/audio/` — không cần TTS lúc build/deploy

## Audio (Edge-TTS)

Tất cả mẫu phát âm (node, đáp án, bài học, 5 thanh mā má mǎ mà ma, ví dụ giải thích) được tạo trước:

```bash
npm run generate-audio   # thu thập catalog + gọi Edge-TTS + manifest
```

- **Script**: `scripts/collect-audio-entries.ts`, `scripts/edge_tts_batch.py` (Python `edge-tts` + `ffmpeg` mono 48kbps)
- **Manifest**: `public/audio/manifest.json` (đồng bộ `src/data/audioManifest.json`) — `applyAudioUrls` gắn `audioUrl` cho mọi node
- **Playback**: cache + preload trong `src/lib/audio.ts`; đồng hồ **bắt đầu sau** khi clip prompt sẵn sàng (`useNodeAudioGate`)
- **Thanh điệu**: TTS đọc **Hán tự chuẩn** (妈麻马骂吗), không đọc chuỗi pinyin Latin
- **Fallback**: Web Speech chỉ khi thiếu file — banner vàng trên màn chơi
- **Kiểm tra contour** (tuỳ chọn): `pip install librosa && python3 scripts/verify-tone-pitch.py`

**Yêu cầu máy dev để generate:** Python 3, `pip install edge-tts`, `ffmpeg`, mạng tới dịch vụ Microsoft Edge TTS (đã kiểm tra OK trên cloud agent).

**Ảnh minh họa (dev):** `node scripts/capture-screenshots.mjs` (cần dev server + Playwright).

## Luồng trong ải

Bài học → **Khởi động** (không trừ HP trên các node warmup) → **Thử thách** → **Boss** (HP boss) → **Kết ải** (sao, độ chính xác, ôn lại).

## Deploy (Netlify)

`netlify.toml`: `npm run build` → `dist`, Node 20, SPA fallback.

## Kiến trúc

`pinyinParser.ts`, `gameLogic.ts`, `chapterFlow.ts`, `settingsStore`, `gameStore`, `data/lessons.ts`, `data/chapters.ts`