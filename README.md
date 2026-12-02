# 汉语 QUEST (Phase 1)

Pixel puzzle học tiếng Trung cho người Việt. **Lúc chơi puzzle đang chạy timer** có thể chỉ dùng bàn phím (chuột tự ẩn sau vài giây); **menu, bài học, cài đặt, kết quả** dùng được cả chuột và phím.

## Chạy local

```bash
npm install
npm run dev
```

```bash
npm test
npm run build
```

## Độ khó & cài đặt

- **Menu** → chọn **Dễ / Trung bình / Khó** (Enter hoặc click). Mặc định **Dễ**: thời gian ≥10s (trên base 3s), HP 8, Boss 5.
- **Cài đặt**: chế độ luyện (không trừ HP), tắt đồng hồ, hệ số thời gian, auto-replay audio, hiện đáp án sau sai, tắt tiếng. Lưu `localStorage`.

## Bài học & hướng dẫn

- Lần đầu: **tutorial** (có thể mở lại từ menu).
- Trước mỗi chương: **Bài học** (Enter / click trên bản đồ). [P] hoặc double-click = chơi bỏ qua bài.
- [L] trên bản đồ = mở lại bài học.

## Phím tắt (gameplay)

| Phím | Hành động |
|------|-----------|
| **Enter** | Xác nhận / chuyển nút (sau khi hoàn thành) |
| **P** / **Esc** | Tạm dừng (menu: Tiếp tục, Cài đặt, Bản đồ, Làm lại nút) |
| **Shift+Esc** | Làm lại nút (khi đang chơi) |
| **Tab** | Giải thích (khi mở khóa) |
| **R** | Nghe lại |
| **1–4** / **H J K L** | Đáp nhanh |
| **Q W E / A S D / Z X C** | Lưới 3×3 |
| Gõ + **Enter** | Pinyin chặt (`v` → ü) |

## Chuột

- Thanh trên: **Menu**, **Cài đặt**, **Quay lại**, **Tạm dừng** — hover/focus rõ, click được.
- Không khóa con trỏ toàn app; chỉ vùng puzzle đang timer có thể ẩn con trỏ khi idle.

## Font & pixel art

- **Pixelify Sans** (SIL OFL) — UI tiếng Việt / Latin.
- **Noto Sans SC** (SIL OFL) — chữ Hán.
- Boss sprite, HP hearts, bản đồ màn — CSS/SVG trong repo (không asset trả phí).

## Deploy to Netlify

`netlify.toml`: `npm run build` → `dist`, Node 20, SPA fallback. HTTPS cho Web Speech / mic sau này.

## Kiến trúc

- `pinyinParser.ts`, `gameLogic.ts` (thời gian, khóa phím sau sai)
- `settingsStore` + `gameStore` (`reviewQueue` → FSRS)
- `data/lessons.ts` — nội dung bài học

## Roadmap

Pitchy, Dexie/FSRS, MP3 Edge-TTS, thêm node types.