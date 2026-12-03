# Hán Võ Quán: thiết kế game (bản 2)

> Viết cho Lập, ở vai **lead game designer**: tài liệu này có quan điểm riêng, có chỗ không làm đúng y như bạn gợi ý, và lý do được ghi rõ.
> Tên kỹ thuật (node type, file, hàm) để nguyên tiếng Anh cho agent code đọc.
> Prototype chạy được: **Tỉ võ** (đấu 1–1) và **Đánh cột gỗ** (gõ pinyin), chung một engine và một contract. Ảnh ở `screens/`, code ở `prototype/`.
> Bản 1 (8 bài ngang hàng, chưa có quan điểm) đã được thay hoàn toàn bằng bản này.

---

## 0. Tóm tắt

Bạn là đệ tử mới của **Hán Võ Quán**. Mỗi **ải** trên bản đồ võ đường là một buổi tập ~10 phút:
**Sư phụ giảng bí kíp** (lý thuyết, React, như app hiện tại) → **1–2 bài luyện công** (mini-game ngắn, mỗi bài luyện **một kỹ năng**) →
**Tỉ võ** với một sư huynh/đối thủ (trận đấu 1–1 thời gian thực, dùng lại toàn bộ chữ của ải) → **tổng kết**: chữ nào sai thì mở đúng thẻ lý thuyết.

Ba quyết định thiết kế quan trọng nhất:

1. **Tỉ võ là "món chính", nhưng chỉ là một trong nhiều kiểu chơi.** Nó là cách chơi chung nhất: chữ nào cũng đánh được, hỏi theo 4 chiều
   (chữ Hán → pinyin, tiếng Việt → chữ Hán, nghe → chữ Hán, đỡ đòn bằng thanh điệu). Nó nằm ở **cuối mỗi ải**, không thay thế các bài khác.
2. **Mỗi bài luyện công tồn tại vì một kỹ năng cụ thể.** Bài nào không luyện được một kỹ năng riêng thì bị cắt hoặc gộp
   (ví dụ: **Đứng tấn bị hạ cấp** thành phần khởi động, xem §3).
3. **Gợi nhớ (gõ) và nhận diện (chọn) phải đi cặp.** Chọn 1–4 nhanh và vui nhưng dễ "đoán". Gõ pinyin chậm hơn nhưng nhớ sâu hơn.
   Vì vậy bản đầu tiên làm **Tỉ võ (chọn) + Đánh cột gỗ (gõ)**, không làm hai bài cùng kiểu.

Chủ đề: **luyện công thật, không phép thuật ảo**. Có đấm, đỡ, cột gỗ rung, chuông ngân. Chiêu đặc biệt duy nhất ("Phá Sơn Quyền")
là một chuỗi ba đòn đấm thật, được dàn dựng như cảnh phim. Không có chưởng phát sáng. Phản hồi mỗi đòn phải **"đã tay"**.

---

## 1. Quan điểm thiết kế (và đánh đổi)

| # | Quan điểm | Vì sao | Đánh đổi chấp nhận |
|---|---|---|---|
| 1 | **Một bài, một kỹ năng.** | Người mới cần biết mình đang luyện gì. Lỗi được phân loại rõ (sai thanh ≠ sai âm ≠ nhầm chữ). | Ít bài hơn danh sách Lập gợi ý; vài ý hay bị gộp hoặc để sau. |
| 2 | **Thời gian là đối thủ, không phải đồng hồ bài thi.** | Game loop thật: áp lực hiện ra trên màn hình (thanh nạp đòn của đối thủ, vòng nhang cháy). | Người chậm sẽ bị đánh; cần độ khó dễ/vừa/khó và ải luyện không mất máu. |
| 3 | **Sai phải có giá, và phải dạy được ngay.** | Lập muốn "unforgiving". Nhưng phạt mà không dạy thì chỉ là đoán mò. | Mỗi lỗi hiện đáp án đúng 1,2 s (khoá phím), làm trận chậm hơn một chút. |
| 4 | **FSRS chọn chữ, game chọn cách chơi.** | Nội dung HSK 1 hiện có giữ nguyên; game chỉ đổi cách trình bày. Chữ yếu thành **"chiêu tủ"** của đối thủ. | Cần sửa dữ liệu trước (đáp án luôn ở phím 1, pinyin sai), xem §13. |
| 5 | **Lý thuyết ở trước và sau trận, không chen giữa trận.** | Chen chữ dài vào lúc đánh làm vỡ nhịp. Bí kíp trước, thẻ ôn sau. | Người học không đọc được mẹo khi đang đánh, chỉ thấy đáp án ngắn. |
| 6 | **Bàn phím là tay cầm.** Không chuột, không mic bắt buộc. | Đúng triết lý keymap hiện tại; nhanh nhất cho người ngồi laptop. | Chưa hỗ trợ điện thoại/cảm ứng (để sau). |
| 7 | **Không cày, không tiền ảo.** Tiến bộ = số chữ thật sự thuộc (FSRS). | Game học không được thưởng cho việc chơi nhiều mà không nhớ. | Ít "dopamine" kiểu mở rương; bù bằng juice và đai. |

---

## 2. Thế giới và meta: Hán Võ Quán

### 2.1 Bản đồ

Bản đồ là màn hình React (click hoặc phím mũi tên), **không** phải thế giới đi lại bằng nhân vật (cắt, xem §8). Mỗi gian ứng với một phần giáo trình:

| Gian | Nội dung | Đối thủ cuối gian | Bài luyện chủ đạo |
|---|---|---|---|
| **Sân trước** (Nhập môn) | pinyin, 4 thanh, âm đầu dễ nhầm, 20 bộ thủ | Sư huynh Chung (người giữ chuông) | Gõ chuông, Ghép bộ thủ, Đánh cột gỗ |
| **Luyện đường** (HSK 1, nửa đầu) | số đếm, đại từ, gia đình, chào hỏi | Sư huynh Trương | Đánh cột gỗ, Gánh nước |
| **Tàng thư các** (HSK 1, nửa sau) | câu ngắn, 是/不/吗, lượng từ 个 | Sư tỷ Mạc | Đi quyền phổ, Đánh cột gỗ |
| **Chung lâu, Hậu sơn…** (HSK 2+) | theo `curriculum:build` | mỗi gian một đối thủ | thêm bài mới khi có dữ liệu |

Mỗi gian gồm các **ải** (node hiện có trong `Chapter.nodes`), một ải khởi động (`warmupNodeIds`) và một **trận cuối gian** (`bossNodeIds`).
Qua trận cuối gian thì mở gian sau (giữ `isChapterUnlocked`).

### 2.2 Một ải = một buổi tập (~10 phút)

| Bước | Thời lượng | Ở đâu | Ghi chú |
|---|---|---|---|
| 1. Chọn ải | 5 s | React | bản đồ |
| 2. **Bí kíp** của Sư phụ Lý | 1–3 phút | React (slide hiện có) | bắt buộc lần đầu; về sau mở lại bằng `T` |
| 3. **Bài luyện công** (1–2 bài, theo node type) | 2–4 phút | Phaser | mỗi bài 45–90 s, chơi lại ngay nếu thua |
| 4. **Tỉ võ** với đối thủ của ải | 1–2 phút | Phaser | dùng chữ của ải + chữ FSRS đến hạn |
| 5. **Tổng kết** | 30 s | React | điểm, chữ sai, `T` mở đúng thẻ lý thuyết của chữ sai |

**Bài luyện "nạp" cho Tỉ võ**, nhưng nhẹ nhàng, không biến thành cày chỉ số:
- Đánh cột gỗ ≥ 10 liên hoàn → vào Tỉ võ với **KHÍ** đầy sẵn 50% (gần tới chiêu Phá Sơn Quyền).
- Gõ chuông không sai thanh nào → được 1 lần **Thủ sẵn** (tự đỡ đòn đầu tiên của đối thủ).
- Không bao giờ thưởng máu hay sát thương cố định: thắng Tỉ võ vẫn phải nhờ trả lời đúng.

### 2.3 Vòng dài

- **Đai** (trắng → vàng → xanh → nâu → đen) tính theo **số chữ đã thuộc** (FSRS `stability ≥ 21 ngày`), không tính điểm.
- **Luyện công sáng** (phím `Y` như hiện tại): mọi chữ FSRS đến hạn hôm nay thành **một trận Tỉ võ với "Mộc nhân"** (đối thủ chậm, không giới hạn hiệp)
  xen vài lượt Đánh cột gỗ. Đây là lý do mở game mỗi ngày. Không phải bài mới, chỉ là cấu hình khác của hai bài đã có.
- **Sổ chữ** (codex): mỗi chữ đã gặp có một trang (chữ, pinyin, Hán Việt, mẹo nhớ, ví dụ, lần sai gần nhất). Mở lúc tạm dừng (`S`) và ngoài menu.
- **Phần thưởng mềm**: đai, áo/khăn (cosmetic), danh hiệu ("Thiết nhĩ" khi Gõ chuông 50 lượt không sai thanh). Không tiền ảo, không cửa hàng.

---

## 3. Đội hình kiểu chơi (roster)

Bảng dưới là **ý kiến của tôi**, không phải danh sách của Lập chép lại. Cột "Trạng thái" là đề xuất thứ tự làm.

| Bài | Mode id | Kỹ năng chính | Nhập liệu | Node type | Trạng thái |
|---|---|---|---|---|---|
| **Tỉ võ** (đấu 1–1) | `duel` | nhận diện chữ, nghĩa, nghe, **đỡ bằng thanh** | `1–4` / `h j k l` | mọi node có chữ, `bossNodeIds` | ✅ **slice**, có prototype |
| **Đánh cột gỗ** | `pinyin-battle` | **gợi nhớ pinyin + thanh** (sản xuất) | gõ `a–z` + `1–5`, `Enter` | `STRICT_PINYIN_TYPING`, `CLOZE_CONTEXT_TYPING` | ✅ **slice**, có prototype |
| **Gõ chuông** | `tone-bell` | nghe phân biệt **thanh** và âm đầu | `1–4` theo nhịp | `AUDIO_MINIMAL_PAIR` | ngay sau slice |
| **Ghép bộ thủ** | `radical-forge` | **cấu tạo chữ**, bộ thủ | phím bộ thủ (đã có trong node) | `RADICAL_CRAFTING` | sau |
| **Gánh nước** | `water-carry` | **phân biệt mặt chữ** giống nhau (日/目, 未/末) | `← →` di chuyển, `Space` bỏ | `VISUAL_DISCRIMINATION` | sau |
| **Đi quyền phổ** | `kata-order` | **trật tự câu**, ngữ pháp | `1–6` chọn chiêu theo thứ tự | `TOKEN_REORDER`, `SYNTAX_BUG_HUNT` | sau (cần HSK 1 nửa sau) |
| **Nghe trộm trà quán** (mới) | `teahouse-dictation` | **nghe chép** câu ngắn | gõ pinyin | mới (dữ liệu câu Tatoeba) | HSK 2+ |
| **Luyện bút** | `brush` | **thứ tự nét** | phím loại nét `h s p n d z` | mới (cần dữ liệu loại nét) | để sau |
| ~~Đứng tấn~~ | — | (không có kỹ năng riêng) | — | — | **hạ cấp**, xem dưới |

### Vì sao chọn như vậy

- **Tỉ võ là món chính** vì: áp được cho **mọi** chữ; hỏi được 4 chiều nên luyện cả đọc, nghĩa, nghe, thanh trong một trận; có đối thủ nên áp lực
  dễ hiểu ("nó sắp đánh mình"); và đó là thứ Lập thấy hấp dẫn nhất trong video tham khảo. Nhưng nó là **trắc nghiệm**, nên một mình nó không đủ.
- **Đánh cột gỗ** là đối trọng: **gõ ra** pinyin có thanh là kỹ năng khó nhất và quan trọng nhất với người Việt (thanh 2 ↔ 3, `zh/z/j`).
- **Gõ chuông** là bài đầu tiên nên làm sau slice, vì **thanh điệu là điểm yếu số 1** của người Việt học tiếng Trung. Nhịp chuông biến việc nghe
  thành trò chơi nhịp điệu, khác hẳn Tỉ võ.
- **Ghép bộ thủ, Gánh nước, Đi quyền phổ** mỗi bài phủ một kỹ năng mà hai bài trên không phủ (cấu tạo, mặt chữ, câu). Làm sau vì cần thêm dữ liệu
  và cơ chế riêng.
- **Nghe trộm trà quán** là bài tôi đề xuất thêm: ngồi trong quán trà, nghe hai khách giang hồ nói một câu ngắn, gõ lại pinyin trước khi họ đi.
  Luyện nghe câu (không chỉ từ đơn) cho HSK 2+. Cần dữ liệu câu có audio, nên để sau.
- **Đứng tấn bị hạ cấp**: "giữ tập trung dưới đồng hồ co lại" là **cơ chế áp lực**, không phải kỹ năng. Tỉ võ đã có (thanh nạp đòn) và Đánh cột gỗ
  đã có (vòng nhang). Giữ ý tưởng dưới dạng **khởi động 30 s** không mất máu, dùng engine Tỉ võ không có đối thủ: trả lời đều tay để giữ thanh "tấn".
  Lập muốn giữ thành bài riêng thì vẫn được, nhưng tôi không khuyên tốn công cho nó trước bốn bài trên.

---

## 4. Chi tiết từng bài

Quy ước phím chung (đúng tinh thần keymap hiện tại "một phím, một việc"): `Esc` tạm dừng (lớp DOM), `Space` nghe lại,
`1–4` hoặc `h j k l` chọn (bài chọn), `a–z` + `1–5` gõ pinyin (bài gõ). **Một bài không bao giờ vừa gõ chữ vừa chọn bằng phím chữ.**

### 4.1 Tỉ võ (`duel`) ✅ prototype

Lấy cảm hứng từ video đối kháng Lập gửi (thanh máu lớn, bảng 4 đáp án, đòn đánh khi trả lời đúng, liên hoàn, đỡ, chiêu cuối, K.O.),
nhưng **chuyển thành một người chơi, bàn phím, tiếng Việt, võ đường**.

- **Thấy gì:** hai võ sinh pixel (đệ tử áo trắng bên trái, đối thủ áo chàm bên phải) trong võ đường; thanh máu lớn hai bên trên cùng
  (có vệt "máu vừa mất" chạy chậm), thanh **KHÍ** dưới máu người chơi, số liên hoàn "N ĐÒN". Dưới cùng: đề bài bên trái + **lưới 2×2 đáp án**
  (`1 · H`, `2 · J`, `3 · K`, `4 · L`); bên phải là bảng **ĐỐI THỦ**: trạng thái, **thanh nạp đòn**, cảnh báo chiêu tủ, thời gian THỦ còn lại.
- **4 kiểu đề** (trộn theo `promptMix`):
  | Kiểu | Đề | Đáp án | Luyện |
  |---|---|---|---|
  | `read` | chữ Hán 中国 | pinyin + nghĩa + từ loại (`zhōng guó · Trung Quốc · địa danh`) | đọc |
  | `meaning` | tiếng Việt "nước" | chữ Hán + pinyin | nghĩa → chữ |
  | `listen` | ♪ giọng người thật | chữ Hán | nghe |
  | `block` | đối thủ tung **chiêu tủ «九»** | 4 pinyin cùng âm, khác thanh (`jiú / jiù / jiǔ / jiū`) | **thanh điệu** |
- **Luật** (đúng như `sim/duel.ts`):
  - Đúng: đệ tử lao lên đấm. Sát thương = (80 + thưởng tốc độ tới 90, đầy nếu < 1,2 s, mất nếu > 6 s) × (1 + 0,1 × liên hoàn, tối đa ×2).
    Đòn đầu trận +60 ("TIÊN THỦ!"). Đối thủ choáng 0,35 s, thanh nạp đòn lùi 30%. KHÍ +25.
  - Sai: bị đánh 140 (chiêu tủ 230), mất liên hoàn, KHÍ −25, **đáp án đúng hiện xanh 1,2 s** (khoá phím, đọc to bằng giọng thật).
  - Chậm: thanh nạp đòn của đối thủ đầy → bị đánh 110, ghi lỗi `timeout`. Tốc độ đối thủ theo độ khó: 7 s / 5,2 s / 3,6 s mỗi đòn.
  - **Chiêu tủ**: cứ 4 câu, đối thủ dùng **một chữ yếu của bạn** (FSRS) làm chiêu, có báo trước "Chiêu tủ «九»!", nạp nhanh gấp 1,4.
    Đề chuyển thành **chọn đúng thanh**. Đúng → **ĐỠ! THỦ +** (khiên lục giác, đối thủ choáng 1,2 s, 5 s giảm nửa sát thương). Sai → "TRÚNG CHIÊU TỦ!".
  - **KHÍ đầy** → đòn đúng kế tiếp thành **Phá Sơn Quyền**: màn tối, tên chiêu trượt vào, ba cú đấm thật, sát thương ×3.
  - Hết máu: "K.O.", kẻ thua ngã, sau 1,7 s sang tổng kết.
- **Vì sao học được, không chỉ vui:** đáp án **xáo theo seed**, bấm 1 mãi là thua (test `always-press-1 loses`); đáp án nhiễu **không mơ hồ**
  (二 và 两 đều là "hai" nên không bao giờ đứng cùng nhau; hai chữ cùng pinyin không cùng câu đọc); phản hồi luôn có pinyin đủ dấu.
- **Độ khó:** dễ/vừa/khó = tốc độ đối thủ + máu đối thủ. Về sau: HSK 3+ bỏ dòng nghĩa trong đáp án `read`; trận cuối gian có 2 hiệp.
- **FSRS:** một điểm/chữ/trận (xem §5). `wrong_pick`, `timeout`, `block_fail` → `Again`.
- **Để sau:** hai người chơi chung bàn phím (hot-seat): kiến trúc cho phép (sim thuần, input là sự kiện), nhưng không phải ưu tiên.

### 4.2 Đánh cột gỗ (`pinyin-battle`) ✅ prototype

- **Thấy gì:** cột gỗ (mộc nhân thung) có 5 điểm đánh (2 tay trên, 2 tay giữa, 1 chân). **Lá bùa giấy** mang chữ Hán dán vào điểm đánh,
  quanh bùa là **vòng nhang cháy** (xanh → vàng → đỏ, rung khi sắp hết). Dưới cùng là ô gõ: `san1` hiện thành `sān` ngay khi gõ.
- **Điều khiển:** `a–z` + số thanh `1–5` (`ni3hao3`), `Enter` ra đòn, `Backspace` xoá, `Space` nghe lại, `Esc` tạm dừng.
- **Luật:** `Enter` đánh vào bùa khớp chữ vừa gõ (nhiều bùa khớp thì đánh bùa sắp cháy hết nhất).
  Đúng: đấm, vụn gỗ, cột rung (liên hoàn càng cao rung càng mạnh), giọng thật đọc lại. **Sai thanh** (đúng âm): tay gỗ quật lại, −1 máu,
  "Sai thanh: bạn gõ sǎn, đúng là sān". Sai hẳn: −1 máu. Nhang cháy hết: −1 máu, chữ đúng bay lên màu đỏ.
- **Thắng/thua:** 3 hiệp, 5 máu. Hết máu chơi lại trong 2 giây.
- **Độ khó:** số bùa cùng lúc (3 → 4), tốc độ nhang, khoảng cách xuất hiện. HSK 3+ ẩn nghĩa tiếng Việt trên bùa.
- **FSRS:** như Tỉ võ. Loại lỗi `tone` được đếm riêng để Sư phụ nhắc mở thẻ thanh điệu.
- **Rủi ro lớn nhất:** bộ gõ tiếng Việt (Unikey/EVKey kiểu Telex) có thể biến `s`, `w`, `j`… thành dấu. Xem ARCHITECTURE §8.

### 4.3 Gõ chuông (`tone-bell`)

- **Thấy gì:** gác chuông, 4 quả chuông đánh số thanh 1–4 (hình đường cong thanh khắc trên chuông). Nhịp trống đếm 4 phách.
- **Luật:** phách 1–2 nghe một âm (`ma3`), phải bấm đúng chuông **trước phách 4**. Đúng và đúng nhịp: chuông ngân, "Hoàn hảo". Sai thanh: chuông rè, −1 máu,
  phát lại âm đúng cạnh âm bạn chọn (`mǎ` rồi `má`) để so tai.
- **Độ khó:** 60 → 80 → 90 BPM; hiệp 1 có chữ Hán, hiệp 2 chỉ nghe, hiệp 3 thêm âm đầu (`zh/z/j/ch`, `b/p`).
- **Nạp cho Tỉ võ:** không sai thanh = 1 lần **Thủ sẵn**.
- **FSRS:** khoá kỹ năng `|listen` (khi Dexie hỗ trợ khoá theo kỹ năng), tạm thời ghi chung vào chữ.

### 4.4 Ghép bộ thủ (`radical-forge`)

- **Thấy gì:** lò rèn hậu viện, giá treo 4–6 thỏi kim loại khắc bộ thủ, mỗi thỏi có phím (dùng `keyBinding` sẵn trong node, ví dụ 亻 `a`, 木 `s`).
- **Luật:** đề "nghỉ ngơi · 休", bấm đúng thứ tự bộ thủ (trái → phải, trên → dưới) trước khi lò nguội. Đúng: búa đập, chữ hoàn chỉnh sáng lên.
  Sai: thỏi nứt, −1 máu, hiện bố cục đúng.
- **Độ khó:** 1 bộ → 2 bộ → thêm thỏi nhiễu (亻/人, 日/目).
- **FSRS:** kỹ năng `|form`.

### 4.5 Gánh nước (`water-carry`)

- **Thấy gì:** đệ tử gánh hai thùng nước dưới mái hiên; chữ Hán rơi như giọt mưa. Đề "mắt (目)".
- **Luật:** `← →` di chuyển, hứng chữ đúng (目), né chữ giống (日, 自). Hứng sai: nước sánh ra, thùng nhẹ đi (máu).
- **Vì sao không làm sớm:** cơ chế hành động (di chuyển) khó cân bằng cho người mới và chỉ luyện được cặp chữ giống nhau, dữ liệu ít.

### 4.6 Đi quyền phổ (`kata-order`)

- **Thấy gì:** sách quyền phổ mở ra; mỗi từ của câu là một **thế võ** (thẻ có chữ + pinyin). Đệ tử phải đi bài quyền đúng thứ tự.
- **Luật:** bấm `1–6` theo đúng thứ tự từ trong câu (`我 是 学生`). Mỗi thế đúng: đệ tử ra một động tác. Sai thứ tự: vấp, −1 máu, hiện thứ tự đúng
  + nhắc mẫu ngữ pháp (chủ ngữ – 是 – danh từ). Biến thể `SYNTAX_BUG_HUNT`: tìm thế "sai" trong bài quyền (từ đặt sai chỗ).
- **FSRS:** khoá theo mẫu câu (`grammar:shi`), không theo từng chữ.

### 4.7 Khởi động 30 s (thay cho Đứng tấn)

Engine Tỉ võ, không có đối thủ, không mất máu: trả lời đều tay để giữ thanh "tấn" không tụt. Chỉ dùng chữ vừa học trong bí kíp.
Mục đích là làm nóng tay trước bài chính, không phải một kỹ năng riêng.

---

## 5. Học → cơ chế, và FSRS

| Nguyên tắc học | Cơ chế |
|---|---|
| Gợi nhớ chủ động mạnh hơn nhận diện | Đánh cột gỗ bắt **gõ ra** pinyin; Tỉ võ chỉ là nửa còn lại. |
| Ôn ngắt quãng | FSRS chọn chữ: ~60% chữ đến hạn, ~30% đang học, ~10% chữ mới **đã có trong bí kíp**. Chữ chưa học không bao giờ xuất hiện. |
| Thanh điệu là điểm yếu số 1 | Lỗi `tone` tách riêng; Tỉ võ có đòn **đỡ bằng thanh**; Gõ chuông là bài riêng cho thanh. |
| Lỗi phải dạy | Mỗi lỗi hiện đáp án đủ dấu + giọng thật; tổng kết liệt kê lỗi theo loại; `T` mở đúng thẻ lý thuyết. |
| Chữ yếu cần gặp nhiều hơn | Chữ yếu (FSRS độ khó cao / `lapses` nhiều) thành **chiêu tủ** của đối thủ, gặp ở thế bất lợi. |
| Không đoán mò | Đáp án xáo theo seed; đáp án nhiễu lọc bằng `conflicts` (cùng pinyin, nghĩa trùng). |

**Một điểm FSRS cho mỗi chữ mỗi trận** (`gradesFromResult`, đã có test): có lỗi bất kỳ → `Again`; đúng lần đầu > 7 s → `Hard`; < 2,5 s → `Easy`; còn lại → `Good`.
Phaser không đụng Dexie: game trả `GameResult`, vỏ React chấm điểm và ghi bằng `ts-fsrs` như hiện tại.
Về sau nên tách khoá theo kỹ năng (`一|read`, `一|listen`, `一|form`).

---

## 6. Juice và nhịp độ

| Sự kiện | Phản hồi (đã có trong prototype trừ chỗ ghi "sau") |
|---|---|
| Đúng | đấm lao tới + vệt ảnh, tia lửa, số sát thương bay, rung màn hình nhẹ, đối thủ chớp trắng, tiếng "bốp", giọng thật đọc chữ |
| Liên hoàn | "N ĐÒN" phóng to; cột gỗ rung mạnh dần; mốc 5/10 có chữ "Liên hoàn 10!" |
| Đòn đầu | "TIÊN THỦ!" |
| Sai / bị đánh | màn chớp đỏ, bị đẩy lùi, đáp án đúng hiện xanh, ô chọn sai đỏ |
| Chiêu tủ báo trước | đối thủ nhấp nháy đỏ, chữ "Chiêu tủ «X»!" |
| Đỡ | khiên lục giác xanh, "ĐỠ! THỦ +", đối thủ choáng |
| Chiêu cuối | màn tối, tên chiêu "PHÁ SƠN QUYỀN", ảnh lưu, ba đòn liền |
| K.O. | chữ "K.O." lớn, kẻ thua ngã, chậm lại 1,7 s |
| (sau) | hit-stop 60 ms, hạt bụi sàn, nhạc nền theo gian, âm thanh thu âm thật thay tiếng bíp |

**Nhịp:** mỗi bài luyện 45–90 s; Tỉ võ 60–120 s. Thua thì chơi lại < 2 s, không màn hình phạt dài. Sau 2 lần thua liên tiếp, gợi ý hạ độ khó
hoặc mở lại bí kíp (không tự hạ).

---

## 7. Lý thuyết nằm ở đâu

- **Trước:** bí kíp (slide hiện có, React) là bước bắt buộc lần đầu vào ải. Game chỉ dùng chữ đã có trong bí kíp.
- **Trong trận:** chỉ thông tin ngắn (đáp án đủ dấu, "Sai thanh: …"). `Esc` tạm dừng mở **Sổ chữ** (`S`) nếu cần tra.
- **Sau:** tổng kết liệt kê chữ sai theo loại lỗi; `T` mở đúng thẻ lý thuyết của lỗi nhiều nhất (ví dụ: 2 lần nhầm thanh 2↔3 → thẻ thanh 3).
  Chữ sai được dán nhãn "ôn lại" và quay về làm chiêu tủ ở trận sau.

---

## 8. Cắt hoặc để sau (ý kiến rõ ràng)

| Ý tưởng | Quyết định | Lý do |
|---|---|---|
| Chiêu ảo, chưởng phát sáng | **Cắt** | Lập muốn luyện công thật; chiêu cuối là ba cú đấm được dàn dựng. |
| Đứng tấn thành bài riêng | **Hạ cấp** thành khởi động | Không có kỹ năng riêng (xem §3). |
| Bản đồ đi lại bằng nhân vật | **Cắt** | Tốn công, không dạy gì; bản đồ React đủ. |
| Chấm phát âm bằng mic | **Tuỳ chọn** (giữ `TONE_SPEAKING_CHECK` như hiện tại) | Nhận dạng thanh qua mic miễn phí chưa đủ tin cậy; phạt oan rất tệ. |
| Luyện bút (thứ tự nét) | **Để sau** | Cần dữ liệu loại nét cho từng chữ. |
| Hai người chung bàn phím | **Để sau** | Kiến trúc sẵn sàng, nhưng không phục vụ người học một mình. |
| Điện thoại / cảm ứng | **Để sau** | Toàn bộ thiết kế dựa trên bàn phím. |
| Tiền ảo, cửa hàng, rương | **Cắt** | Cày không làm nhớ chữ. |
| Nhân vật nhiều khung hình kiểu game đối kháng thật | **Thu nhỏ** | Rủi ro mỹ thuật lớn nhất với ngân sách 0 đồng (xem §11). |

---

## 9. Vertical slice đầu tiên: **Tỉ võ + Đánh cột gỗ, cho một đơn HSK 1**

**Đề xuất:** bản đầu trong repo thật chỉ gồm hai bài, chạy trên một đơn HSK 1 (số đếm + đại từ, ~30 chữ), nối với bí kíp, FSRS và tổng kết.

Lý do:
1. **Chứng minh kiến trúc tốt nhất.** Hai bài **khác hẳn nhau** về nhập liệu (chọn 1–4 vs gõ chữ), vòng lặp (đối thủ AI vs nhiều mục tiêu),
   và loại lỗi. Nếu cùng một contract (`GameLaunchConfig` / `GameResult`), cùng bus, cùng router phím, cùng FSRS chạy được cho cả hai,
   thì các bài sau chỉ là thêm một sim + một scene.
2. **Giá trị học cao nhất cho người mới.** Tỉ võ phủ đọc, nghĩa, nghe, thanh (nhận diện). Đánh cột gỗ phủ gõ pinyin có thanh (gợi nhớ).
   Hai bài cộng lại dùng được cho **mọi** chữ HSK, không cần dữ liệu mới.
3. **Vui nhất.** Tỉ võ là thứ Lập hào hứng nhất; Đánh cột gỗ có cảm giác "gõ là đấm" rất rõ.
4. **Đã có prototype chạy thật** cho cả hai, có test.

Các phương án đã cân nhắc và **không** chọn cho slice:
- *Tỉ võ + Gõ chuông:* thanh điệu rất quan trọng, nhưng cả hai đều là chọn 1–4, nên không chứng minh được đường gõ chữ (rủi ro bộ gõ Telex lớn nhất nằm ở đó).
- *Chỉ Tỉ võ:* nhanh hơn, nhưng toàn trắc nghiệm, và không kiểm chứng contract dùng chung cho nhiều bài.
- *Ghép bộ thủ:* chỉ áp cho ít node, cần cơ chế và dữ liệu riêng.

Đánh đổi: Gõ chuông (thanh điệu) phải chờ milestone 2. Bù tạm bằng đòn **đỡ chiêu tủ bằng thanh** trong Tỉ võ và lỗi `tone` tách riêng trong Đánh cột gỗ.

---

## 10. Ba ải mẫu (nội dung thật từ repo)

### 10.1 Ải mẫu A: "Luyện đường · Số đếm" (HSK 1). **Đây là prototype.**

- **Nội dung:** 13 từ số đếm `一 二 三 四 五 六 七 八 九 十 两 百 零` lấy từ `data/curriculum/hsk30-l1-words.json`, kèm giọng thật
  `public/audio/human/hsk/cmn-<chữ>.mp3` (audio-cmn, CC BY-SA 4.0). Tỉ võ trộn thêm 19 chữ HSK 1 dễ (你 我 他 她 好 人 大 小 水 茶 吃 喝 爸爸 妈妈 老师 学生 中国 是 不).
  Lưu ý: trong repo các chữ số **không** nằm chung một đơn (xem §13), prototype tự gom lại.
- **Bí kíp:** số 1–10 trên bàn tay; 二 và 两 cùng nghĩa "hai" (两 đứng trước lượng từ); 一 đổi thanh (ghi chú, chưa luyện).
- **Bài luyện, Đánh cột gỗ** (`levelNumbers.ts`): hiệp 1 一–五 (6 bùa, tối đa 3 cùng lúc); hiệp 2 六–十 (7 bùa); hiệp 3 cả 13 từ (10 bùa, tối đa 4, nhang cháy nhanh hơn). 5 máu.
- **Tỉ võ, Sư huynh Trương** (`levelDuel.ts`): máu đối thủ 1200/1400/1600, đòn mỗi 7 / 5,2 / 3,6 s; đề `read 4 : meaning 3 : listen 2`;
  chữ yếu giả lập (thay FSRS) `两 四 十 九 茶` làm chiêu tủ cứ 4 câu.
- **Kết quả bot kiểm thử (Playwright, chỉ bàn phím):** Đánh cột gỗ thắng, còn 4/5 máu, 1 lỗi sai thanh cố ý, liên hoàn tối đa 23.
  Tỉ võ thắng ở 1366×768 và 1024×594, có đủ: một lần để đối thủ đánh (chậm), một lần chọn sai, một lần đỡ chiêu tủ, một lần Phá Sơn Quyền, K.O.

### 10.2 Ải mẫu B: "Sân trước · Bốn thanh" (Nhập môn, Gõ chuông + Tỉ võ)

- **Nội dung:** `src/data/toneExamples.ts` (妈 mā mẹ · 麻 má vải gai · 马 mǎ ngựa · 骂 mà mắng · 吗 ma thanh nhẹ),
  node `ch1-n09` (nghe 马 mǎ, bẫy má: "Thanh 2 vs 3, bẫy kinh điển người Việt"), `ch1-n09b` (nói 马 mǎ, mic tuỳ chọn),
  các cặp âm đầu `ch1-n01` (知 zhī / 资 zī / 机 jī / 吃 chī), `ch1-n12` (爸 bà / 怕 pà).
- **Bí kíp:** biểu đồ thanh (`ToneChart`, đã có), nghe 5 âm mẫu, thẻ "thanh 3 xuống rồi lên, khác thanh 2 chỉ đi lên".
- **Bài luyện, Gõ chuông:** hiệp 1 (60 BPM) `ma1–ma4` có chữ Hán; hiệp 2 (80 BPM) chỉ nghe, dày cặp bẫy 2/3; hiệp 3 (90 BPM) âm đầu `zh/z/j/ch`, `b/p`.
- **Tỉ võ, Sư huynh Chung:** đề chủ yếu `listen` và `block`; trận cuối gian (`ch1-boss-1`): đối thủ hô `周报 zhōubào`, chọn trong
  `zhōubào / zōubào / zhōupào / chōubào`.
- **Sư phụ nhắc:** 2 lần nhầm thanh 2↔3 thì tổng kết mở thẻ thanh 3.

### 10.3 Ải mẫu C: "Lò rèn hậu viện · Bộ thủ" (Nhập môn, Ghép bộ thủ + Tỉ võ)

- **Nội dung:** bộ 20 bộ thủ `src/data/introRadicalDeck.ts` (人 Nhân, 木 Mộc, 日 Nhật, 月 Nguyệt, 水 Thủy, 火 Hỏa, 女 Nữ, 子 Tử, 口 Khẩu, 目 Mục, 心 Tâm …)
  và node ghép `ch1-n07` (休 = 亻+木 "người bên cây → nghỉ", phím `a`, `s`), `ch1-n11` (明 = 日+月, `d`, `f`), `ch2-n10` (好 = 女+子, `j`, `l`), `ch2-n11` (林 = 木+木, "gõ S hai lần").
- **Bí kíp:** deck bộ thủ hiện có (Hán Việt + mẹo nhớ + ví dụ), thẻ bố cục trái–phải.
- **Bài luyện, Ghép bộ thủ:** hiệp 1 nhận một bộ ("Thủy · nước" → thỏi 水); hiệp 2 ghép 休 明 好 林, lò nguội sau 12 s; hiệp 3 thêm thỏi nhiễu (亻/人, 日/目), lò nguội sau 9 s.
- **Tỉ võ:** đề `meaning` với chữ ghép (休 明 好 林) và đáp án nhiễu cùng bộ (体, 朋); chiêu tủ dùng cặp `目/日`, `未/末` (`ch1-boss-3`).

---

## 11. Mỹ thuật nhân vật: rủi ro lớn nhất (ngân sách 0 đồng)

Trận đấu kiểu video tham khảo cần nhiều khung hình hoạt hoạ. Đây là chỗ dễ chết dự án nhất. Kế hoạch (chi tiết ở ARCHITECTURE §7):
- **Ít khung, nhiều tween:** mỗi võ sinh chỉ 3 tư thế tĩnh (đứng, đấm, đỡ); chuyển động (lao, bật lùi, ngã, rung) làm bằng tween + vệt ảnh.
  Prototype làm đúng như vậy với pixel art vẽ bằng mã (lưới ký tự), không có rủi ro bản quyền.
- **Đổi bảng màu** để có đối thủ mới (áo chàm, áo đỏ…) từ cùng bộ khung.
- **Nguồn CC0** (Kenney, OpenGameArt/itch.io loại CC0) cho nền, hạt, biểu tượng; luôn kiểm giấy phép từng gói.
- **AI vẽ ảnh:** dùng được cho ảnh tĩnh (nền, chân dung Sư phụ), **không tin cậy** cho nhiều khung cùng nhân vật (khó giữ nhất quán).
- Nếu sau này có tiền, thuê hoạ sĩ pixel làm 2 bộ khung chuẩn là khoản đáng chi nhất.

---

## 12. Quyết định cần Lập xác nhận

1. **Slice = Tỉ võ + Đánh cột gỗ** (chứ không phải Tỉ võ + Gõ chuông). Đồng ý để thanh điệu chờ milestone 2?
2. **Đứng tấn hạ cấp** thành khởi động 30 s, **Gánh nước** để sau. Có bài nào Lập muốn giữ ở vị trí ưu tiên?
3. **Mức "khắc nghiệt"**: sai trong Tỉ võ mất 14% máu và mất liên hoàn; hết máu thua ngay. Có muốn mặc định độ khó "dễ" cho người mới không?
4. **Bộ gõ:** game yêu cầu tắt Unikey/EVKey khi vào bài gõ (hiện thông báo), hay phải tự xử lý cả khi bộ gõ đang bật?
5. **Mỹ thuật:** chấp nhận pixel art đơn giản vẽ bằng mã + tween cho slice, để dồn công vào lối chơi?

---

## 13. Vấn đề dữ liệu phát hiện khi làm kế hoạch (nên sửa trước khi game "khắc nghiệt")

Game phạt sai rất gắt, nên dữ liệu sai sẽ làm người học bị phạt oan. Tìm thấy trong repo `@f157f4d`:

1. **Đáp án trắc nghiệm luôn ở phím 1**: 28/28 câu chọn của HSK 1 và 11/14 câu của Nhập môn có đáp án đúng ở `keyBinding: '1'`.
   Không thấy chỗ nào xáo trộn đáp án (không có `shuffle` trong `src/`). Bấm 1 mãi là qua. Game phải xáo bằng seed (prototype đã làm, có test).
2. **Tên đơn HSK 1 không khớp nội dung**: "Đơn 1 · Số đếm" thực chất chứa 爱, 爱好, 八, 爸… (sắp theo pinyin A-B-C).
   11/29 đơn tên "Số đếm", 9 đơn tên "Gia đình". Các chữ số rải rác ở nhiều đơn khác nhau.
3. **Pinyin sai hoặc lệch chuẩn từ điển** trong `hsk30-l1-words.json`: 几 `jī` (với nghĩa "mấy" phải là `jǐ`), 个 `gě` (phải `gè`),
   号 `háo` (phải `hào`), 多少 `duō shǎo` (thường dạy `duōshao`), viết hoa `Sān`, `Bǎi`, `Nián`. Nghĩa thiếu: 月 chỉ "trăng" (thiếu "tháng"),
   天 chỉ "trời" (thiếu "ngày").
4. **Font**: `Pixelify Sans` (đang dùng cho nút/HUD) **không có dấu tiếng Việt** (thiếu ạ ả ơ ư …), còn `Be Vietnam Pro` **không có ǎ ǐ ǒ ǔ ǚ**.
   Pinyin nằm trong câu tiếng Việt phải dùng `IBM Plex Mono` (đủ cả hai bộ dấu). Đã kiểm bằng fontTools, xem ARCHITECTURE §6.

5. **Pinyin từ ghép có dấu cách**: `中国` lưu `zhōng guó` (chuẩn là `Zhōngguó`). Prototype hiển thị đúng như dữ liệu; nên chuẩn hoá khi build curriculum.

## 14. Mở rộng cho HSK 2–9

- **Nội dung là dữ liệu, cách chơi là đăng ký**: mỗi node vẫn giữ `type`; bảng `MODE_FOR_NODE_TYPE` chọn bài luyện, mọi ải đều kết thúc bằng Tỉ võ.
  `curriculum:build` cho HSK 2+ chỉ cần sinh node như hiện tại.
- **Bài mới** = một file sim thuần + một scene + đăng ký vào registry. Không đụng bài cũ.
- **Độ khó theo cấp**: HSK 1–2 hiện nghĩa tiếng Việt; HSK 3+ ẩn nghĩa trong đáp án `read`, thêm từ 2–4 âm tiết, Nghe trộm trà quán (câu Tatoeba); HSK 4+ thêm Đi quyền phổ câu dài.
- **Gian mới** = nền mới + đối thủ mới (đổi bảng màu).
