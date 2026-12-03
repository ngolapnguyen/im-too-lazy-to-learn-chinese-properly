# Hướng dẫn thử chế độ Võ đường (gameMode)

## Bật chế độ

1. Vào **Menu → Cài đặt**.
2. Mục **Kiểu chơi**, chọn **Võ đường** (mặc định là **Trắc nghiệm**).
3. Độ khó nên để **Dễ** khi mới chơi.

## Chơi end-to-end (bàn phím)

1. Chọn chương **HSK1 · số / u11** (`hsk1-u11-numbers`) trên bản đồ.
2. Xem bí kíp (lesson) rồi **Enter — vào võ đài** (hoặc phím tương đương kết thúc lesson).
3. **Đánh cột gỗ**: gõ pinyin + số thanh (vd `san1`), **Enter** đánh; **Esc** tạm dừng; **Space** nghe lại.
4. Sau khi xong, briefing **Tỉ võ**: **1–4** hoặc **H J K L** chọn đáp án.
5. Màn **Kết quả võ đường**: **Enter** chơi lại, **T** mở bí kíp, **Esc** về bản đồ.

## Việc Lap nên kiểm tra tay

| Hạng mục | Cách kiểm |
|----------|-----------|
| **Unikey / EVKey** | Bật IME tiếng Việt, gõ trong trận — phải thấy banner nhắc tắt bộ gõ. Tắt IME, gõ pinyin bình thường. |
| **Không cuộn trang** | Viewport ~1366×768 và 1024×594: không thanh cuộn dọc/ngang ở menu võ đường. |
| **Tạm dừng** | **Esc** → chip “Tạm dừng”; mộc nhân / võ sĩ không “trôi” (tween đứng). **Enter** tiếp tục. |
| **Độ khó Dễ** | Đối thủ tấn công chậm hơn; sai đáp án ít máu hơn. |
| **FPS debug** | Thêm `?fps=1` vào URL khi chơi — góc dưới có FPS / p95 khung. |
| **FSRS** | Sau cả hai trận, mở DevTools → Application → IndexedDB `hvn-hsk-review-v1` — từ đã chơi có `due` cập nhật. |

## Lệnh tự động (CI)

```bash
npm run lint
npm test
npm run build
npx playwright test e2e/game-vertical-slice.spec.ts
```

Ảnh chụp e2e lưu tại `/opt/cursor/artifacts/game-*.png` khi chạy trên cloud agent.