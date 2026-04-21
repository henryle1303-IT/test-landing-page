# Kế hoạch Landing Page Tuyển Sinh — Trường ĐH Kinh tế Công nghiệp Long An (DLA)

> Ngày cập nhật: 21/04/2026 | Phiên bản: 2.0 | Trạng thái: **Đã duyệt — Triển khai**

---

## Tổng quan dự án

Xây dựng **5 landing page riêng biệt**, mỗi trang phục vụ **một nhóm đối tượng** khác nhau. Mỗi landing page có thông điệp, cấu trúc nội dung, và góc độ marketing độc lập — không chia tab, không chung trang.

Tất cả các trang dùng chung **Design System DLA** (màu sắc, font, component) nhưng **khác biệt về nội dung, thứ tự section, CTA và giọng văn marketing.**

---

## Thông tin trường (dùng chung)

| Thông tin | Nội dung |
|---|---|
| Tên trường | Trường Đại học Kinh tế Công nghiệp Long An |
| Mã trường | **DLA** |
| Trụ sở | Số 938 Quốc lộ 1, Phường Khánh Hậu, tỉnh Tây Ninh |
| Văn phòng | 13, đường số 8, Khu phố 3, Phường Tân Thuận, TP. HCM |
| Hotline | **0917 241 544** |
| Email | tuyensinh@daihoclongan.edu.vn |
| Website | daihoclongan.edu.vn |
| Cổng tuyển sinh | tuyensinh.daihoclongan.edu.vn |

---

## Kiến trúc tổng thể — 5 Landing Page riêng biệt

```
g:\My Drive\Antigravity\test landing page\
│
├─ index.html                  ← Trang chủ hub / điều hướng (optional)
│
├─ dai-hoc-chinh-quy/
│   └─ index.html              ← LP1: Đại học Chính quy
│
├─ sau-dai-hoc/
│   └─ index.html              ← LP2: Sau Đại học / Thạc sĩ
│
├─ dao-tao-tu-xa/
│   └─ index.html              ← LP3: Đào tạo Từ xa
│
├─ vua-lam-vua-hoc/
│   └─ index.html              ← LP4: Vừa làm vừa học
│
├─ van-bang-2/
│   └─ index.html              ← LP5: Văn bằng 2 Chính quy
│
├─ css/
│   └─ style.css               ← Design system dùng chung
│
├─ js/
│   └─ main.js                 ← Logic JS dùng chung
│
├─ asset/
│   └─ logo/
│
└─ doc/
    ├─ implementation_plan.md
    ├─ landing_page_format.md
    └─ thong tin cac nganh.md
```

---

## Design System dùng chung

```css
--navy-dark:   #0b1622;    /* Background hero/dark sections */
--navy-mid:    #0f2035;    /* Section phụ dark */
--navy-light:  #162d48;    /* Card dark nền */
--red:         #e63946;    /* CTA chính — Button đỏ */
--red-dark:    #c1121f;    /* Hover CTA */
--teal:        #0bc4aa;    /* Accent — icon, border active */
--gold:        #f4a261;    /* Highlight — label, số, heading */
--white:       #ffffff;
--off-white:   #f8f9fa;    /* Nền section sáng */
```

**Font:** `Outfit` (heading) + `Inter` (body) — Google Fonts CDN  
**Icon:** Font Awesome 6 CDN  
**Tech:** Thuần HTML + CSS + Vanilla JS (không framework)

### Logo

| Asset | File | Ghi chú |
|---|---|---|
| Logo chính (web) | `asset/logo/DLA-LOGO.png` | ✅ Dùng ngay — PNG có sẵn |
| Logo xanh | `asset/logo/LOGO_DLA_mau xanh.pdf` | Cần export PNG/SVG |
| Logo âm bản (trắng) | `asset/logo/LOGO_DLA_âm bảnpdf.pdf` | Dùng cho nền tối, cần export |

**Quy tắc đặt logo trong Header:**
- Vị trí: góc trên trái (top-left) trong sticky header
- File dùng: `DLA-LOGO.png` (đặt trong `<img>` tag)
- Height: **44px** trên desktop, **36px** trên mobile
- Padding nhỏ để logo không bị cắt
- Kèm text tên trường bên phải logo (responsive — ẩn text trên mobile nhỏ)
- Path tương đối từ các LP con: `../asset/logo/DLA-LOGO.png`
- Path từ trang gốc: `asset/logo/DLA-LOGO.png`

```html
<!-- Ví dụ markup chuẩn -->
<a href="#hero" class="nav-logo">
  <img src="../asset/logo/DLA-LOGO.png" alt="Logo Trường ĐH Kinh tế Công nghiệp Long An" class="nav-logo-img">
  <div class="nav-logo-text">
    <div class="nav-logo-name">ĐH Kinh tế Công nghiệp Long An</div>
    <div class="nav-logo-sub">Tuyển Sinh 2026</div>
  </div>
</a>
```

```css
.nav-logo-img {
  height: 44px;
  width: auto;
  object-fit: contain;
  display: block;
}
@media (max-width: 640px) {
  .nav-logo-img { height: 36px; }
  .nav-logo-text { display: none; }
}
```

---

---

# LP1 — Đại học Chính quy

**File:** `dai-hoc-chinh-quy/index.html`

## Đối tượng mục tiêu

- Học sinh lớp 12 đang chuẩn bị thi/nộp hồ sơ
- Học sinh vừa tốt nghiệp THPT chưa vào đại học
- Phụ huynh tìm kiếm thông tin cho con
- Người muốn học lại đại học lần đầu

## Thông điệp marketing chủ đạo

> **"Bước đầu đúng hướng — Tương lai vững chắc"**  
> Chọn đúng ngành ngay từ đầu để tiết kiệm 4 năm và 10 năm sự nghiệp.

## Cấu trúc section (theo thứ tự)

### 01 · HERO — Học sinh chọn ngành
- **Heading H1:** "Tuyển Sinh Đại Học 2026 — Chọn Đúng Ngành, Đúng Nơi"
- **Sub:** Hơn 9 ngành đào tạo, kiểm định chất lượng quốc gia, 90%+ sinh viên có việc làm sau tốt nghiệp
- **CTA chính (đỏ):** "Xem ngành phù hợp với tôi"
- **CTA phụ (outline):** "Tải đề cương tuyển sinh 2026"
- **Visual:** Hình hero dark navy + grid + sinh viên trẻ năng động + badge "Mã trường DLA"
- **Card phải:** Hotline nhanh + Đăng ký tư vấn miễn phí

### 02 · QUICK STATS — Số liệu thuyết phục
- 9 ngành đào tạo
- 19+ năm thành lập
- 90%+ có việc làm
- 200+ doanh nghiệp đối tác
- Kiểm định chất lượng quốc gia

### 03 · NGÀNH HỌC — 9 ngành card layout
Mỗi card gồm: icon, tên ngành, mã ngành, tổ hợp xét tuyển, tagline ngắn, 2 nghề nghiệp tiêu biểu, nút "Xem chi tiết" + "Đăng ký"

| Ngành | Mã | Tổ hợp | Tagline marketing |
|---|---|---|---|
| Quản trị Kinh doanh | 7340101 | A00, A01, D01 | "Dẫn dắt doanh nghiệp. Kiến tạo thành công." |
| Tài chính – Ngân hàng | 7340201 | A00, A01, D01 | "Nắm giữ huyết mạch tài chính thời đại số." |
| Kế toán | 7340301 | A00, A01, D01 | "Ngôn ngữ của mọi doanh nghiệp — luôn cần, luôn đắt." |
| Marketing | 7340115 | A00, A01, D01 | "Xây thương hiệu. Chinh phục thị trường." |
| Ngôn ngữ Anh | 7220201 | D01, D14, D15 | "Nói tiếng toàn cầu. Làm việc không biên giới." |
| Luật Kinh tế | 7380107 | C00, D01, D14 | "Bảo vệ quyền lợi. Chèo lái pháp lý doanh nghiệp." |
| Du lịch & Lữ hành | 7810103 | D01, D14, C00 | "Kinh doanh trải nghiệm. Làm giàu từ đam mê du lịch." |
| Công nghệ Thông tin | 7480201 | A00, A01 | "Code ra tiền. AI là tương lai — bắt đầu từ hôm nay." |
| Công nghệ KT Xây dựng | 7510103 | A00, A01 | "Xây dựng đất nước. Thu nhập hàng đầu ngành kỹ thuật." |

### 04 · PHƯƠNG THỨC XÉT TUYỂN
- 4 phương thức rõ ràng, icon minh họa
- Timeline hạn chót (cập nhật theo năm)
- Bảng điểm chuẩn tham khảo (nếu có)

### 05 · VÌ SAO CHỌN DLA
- 4 card: Kiểm định QG / Đội ngũ GV thực chiến / Mạng lưới DN đối tác / Hỗ trợ việc làm 100%

### 06 · CƠ HỘI NGHỀ NGHIỆP CHI TIẾT
- Accordion mỗi ngành → expand ra danh sách vị trí việc làm + mức lương tham khảo

### 07 · HỌC PHÍ & HỌC BỔNG
- Bảng học phí theo tín chỉ (hoặc "Liên hệ tư vấn")
- 3 loại học bổng: tuyển sinh 100%, kết quả học tập, hoàn cảnh khó khăn

### 08 · FORM — Đăng ký xét tuyển
- Fields: Họ tên / SĐT / Email / Lớp / Điểm học bạ ước tính / Ngành quan tâm / Tỉnh/TP
- CTA: **"Gửi hồ sơ xét tuyển"**

### 09 · FAQ — Học sinh
- Điểm chuẩn DLA năm ngoái?
- Xét học bạ cần điểm trung bình bao nhiêu?
- Có ký túc xá không?
- Sau khi nộp hồ sơ, bao lâu có kết quả?

### 10 · FOOTER — DLA branding đầy đủ

---

---

# LP2 — Sau Đại học / Thạc sĩ

**File:** `sau-dai-hoc/index.html`

## Đối tượng mục tiêu

- Người đã có bằng đại học, đang đi làm 2–10 năm
- Chuyên viên/quản lý trung cấp muốn thăng tiến
- Doanh nhân muốn nâng cao nền tảng học thuật
- Người muốn chuyển sang vị trí quản lý cấp cao

## Thông điệp marketing chủ đạo

> **"Nâng tầm chuyên môn — Bứt phá sự nghiệp"**  
> Bằng Thạc sĩ không chỉ là học vị — đó là bàn đạp để bước vào vị trí C-level.

## Cấu trúc section (theo thứ tự)

### 01 · HERO — Chuyên nghiệp, sang trọng
- **Heading H1:** "Chương Trình Thạc Sĩ — Nâng Tầm Lãnh Đạo, Bứt Phá Sự Nghiệp"
- **Sub:** Không thi đầu vào · Học cuối tuần · 3 chuyên ngành · Bằng do Bộ GD&ĐT cấp
- **CTA chính (đỏ):** "Đăng ký nhận hồ sơ Thạc sĩ"
- **CTA phụ:** "Xem lịch tuyển sinh 2026"
- **Visual:** Tông màu cao cấp, hình ảnh người đi làm chuyên nghiệp, phòng họp

### 02 · PAIN POINTS — Vấn đề đối tượng đang gặp
- "Bạn đã đi làm nhiều năm nhưng vẫn dậm chân tại vị trí chuyên viên?"
- "Cấp trên yêu cầu bằng Thạc sĩ để xét thăng chức?"
- "Bạn muốn chuyển sang làm giảng viên hoặc nghiên cứu?"
- "Thu nhập chưa tương xứng với năng lực thực tế?"

### 03 · 3 NGÀNH THẠC SĨ — Card cao cấp
Mỗi card: Tên chuyên ngành, mã số, mô tả 3 câu, đối tượng phù hợp, prospects sau TN

| Ngành | Mã | Đối tượng lý tưởng |
|---|---|---|
| Thạc sĩ QTKD | 8340101 | Quản lý trung cấp, chủ doanh nghiệp, trưởng phòng |
| Thạc sĩ Tài chính – NH | 8340201 | Kế toán trưởng, chuyên viên tài chính, đầu tư |
| Thạc sĩ Kỹ thuật XD | 8580201 | Kỹ sư giám sát, chủ nhiệm công trình, PM |

### 04 · LỢI THẾ CHƯƠNG TRÌNH
- Không thi đầu vào — chỉ xét hồ sơ
- Học 100% cuối tuần: Thứ 7 + Chủ nhật
- Thời gian: 2 năm (24 tháng)
- Tuyển nhiều đợt/năm — không cần chờ
- Giảng viên: TS, PGS, chuyên gia từ doanh nghiệp
- Mạng lưới alumni mạnh

### 05 · ĐIỀU KIỆN & QUY TRÌNH XÉT TUYỂN
- Điều kiện chi tiết từng ngành
- Danh sách hồ sơ cần chuẩn bị
- Timeline xét tuyển 2026

### 06 · ROI (Return on Investment)
- Mức lương trung bình sau khi có bằng ThS (tham khảo thị trường)
- Vị trí công việc mở ra
- Cơ hội giảng dạy ĐH/CĐ

### 07 · TESTIMONIALS (nếu có)
- Trích dẫn từ alumni Thạc sĩ DLA

### 08 · FORM — Yêu cầu hồ sơ
- Fields: Họ tên / SĐT / Email / Ngành ThS quan tâm / Đơn vị công tác / Chức vụ / Thời gian thuận tiện liên hệ
- CTA: **"Nhận tư vấn chương trình Thạc sĩ"**

### 09 · FAQ — Sau đại học
- Không có bằng đúng ngành thì có học được không?
- Tôi ở tỉnh xa, có thể học trực tuyến không?
- Chi phí chương trình Thạc sĩ như thế nào?
- Có hỗ trợ công nhận tín chỉ không?

### 10 · FOOTER

---

---

# LP3 — Đào tạo Từ xa

**File:** `dao-tao-tu-xa/index.html`

## Đối tượng mục tiêu

- Người đang đi làm toàn thời gian, không có thời gian đến lớp
- Người ở tỉnh xa không muốn di chuyển/thuê trọ
- Bà mẹ, phụ huynh cần học linh hoạt tại nhà
- Người muốn nâng cao trình độ với chi phí thấp

## Thông điệp marketing chủ đạo

> **"Bằng Đại học thật sự — Không cần đến trường"**  
> Học mọi lúc, mọi nơi — trên điện thoại, máy tính, bất cứ đâu.

## Cấu trúc section (theo thứ tự)

### 01 · HERO — Tự do, linh hoạt
- **Heading H1:** "Học Đại Học Online — Bằng Thật, Lịch Tự Do, Không Cần Đến Trường"
- **Sub:** 4 ngành · Học 24/7 · Bằng tương đương chính quy · Được Bộ GD&ĐT công nhận
- **CTA chính (đỏ):** "Đăng ký học thử miễn phí"
- **CTA phụ:** "Xem lịch khai giảng"
- **Visual:** Người học trên laptop/điện thoại tại nhà, văn phòng, quán cafe

### 02 · HOW IT WORKS — Cách học từ xa hoạt động
- 3 bước: Đăng ký → Học online → Thi & nhận bằng
- Giải thích E-Learning platform: elearning.dla.edu.vn
- Thiết bị cần: điện thoại/laptop có Internet

### 03 · 4 NGÀNH ĐÀO TẠO TỪ XA — So sánh
- Kế toán · QTKD · Luật Kinh tế · Ngôn ngữ Anh
- Nội dung học, thời lượng, cơ hội nghề nghiệp

### 04 · SỰ KHÁC BIỆT vs HỌC TRUYỀN THỐNG
- Bảng so sánh: Từ xa vs Chính quy vs VLVH
- Nhấn mạnh: bằng như nhau, học phí thấp hơn, linh hoạt hơn

### 05 · PLATFORM HỌC TẬP
- Giới thiệu giao diện E-Learning của DLA
- Tính năng: video bài giảng, bài tập, thi online, hỏi đáp giảng viên
- App mobile (nếu có)

### 06 · ĐẢMBẢO CHẤT LƯỢNG
- Bằng tương đương chính quy — Bộ GD&ĐT công nhận
- Kiểm tra, thi cuối kỳ theo quy định
- Giảng viên giống chương trình chính quy

### 07 · HỌC PHÍ & SO SÁNH CHI PHÍ
- Học phí từ xa vs học truyền thống (tiết kiệm chi phí đi lại, thuê trọ)
- Bảng tính tiết kiệm chi phí cụ thể

### 08 · FORM — Đăng ký học thử
- Fields: Họ tên / SĐT / Email / Ngành quan tâm / Công việc hiện tại / Tỉnh/TP
- CTA: **"Đăng ký học thử 7 ngày miễn phí"**

### 09 · FAQ — Học từ xa
- Học từ xa có được cấp bằng thật không?
- Tôi không giỏi công nghệ có học được không?
- Cần Internet tốc độ bao nhiêu để học?
- Thi cuối kỳ có phải đến trường không?

### 10 · FOOTER

---

---

# LP4 — Vừa làm vừa học (VLVH)

**File:** `vua-lam-vua-hoc/index.html`

## Đối tượng mục tiêu

- Người đang đi làm muốn có bằng đại học chính thức
- Người có bằng CĐ muốn liên thông lên ĐH nhanh
- Người dưới 30 tuổi chưa có bằng ĐH nhưng đã có việc làm
- Người muốn học để thăng tiến trong công ty

## Thông điệp marketing chủ đạo

> **"Vẫn đi làm. Vẫn có bằng. Không đánh đổi thu nhập."**  
> Học cuối tuần tại DLA — giữ việc làm, thêm bằng cấp, nâng lương nhanh hơn.

## Cấu trúc section (theo thứ tự)

### 01 · HERO — Động lực + Không hy sinh thu nhập
- **Heading H1:** "Vừa Làm Vừa Học — Giữ Thu Nhập, Thêm Bằng Đại Học"
- **Sub:** Học thứ 7 & chủ nhật · Không bỏ việc · Bằng chính thức · Tuyển liên tục
- **CTA chính (đỏ):** "Đăng ký học cuối tuần"
- **CTA phụ:** "Xem lịch học 2026"
- **Visual:** Người đi làm văn phòng + hình ảnh cân bằng công việc - học tập

### 02 · ĐÚNG CHO BẠN NẾU — Checklist đối tượng
- ✅ Bạn đang đi làm nhưng chưa có bằng ĐH
- ✅ Bạn cần bằng ĐH để thi tuyển công chức/thăng chức
- ✅ Bạn có bằng CĐ và muốn học lên ĐH nhanh (Liên thông)
- ✅ Bạn muốn học mà không ảnh hưởng thu nhập hàng tháng
- ✅ Bạn ở TP.HCM, Long An hoặc vùng Đông Nam Bộ

### 03 · 2 CHƯƠNG TRÌNH — ĐH VLVH & Liên thông
**Chương trình 1: Đại học VLVH**
- Thời gian: 4 năm
- Điều kiện: Tốt nghiệp THPT
- Các ngành: Kế toán, QTKD, TCNH, Luật KT, Ngôn ngữ Anh
- Lịch học: Thứ 7 + Chủ nhật (sáng hoặc chiều)

**Chương trình 2: Liên thông CĐ → ĐH**
- Thời gian: 1.5 – 2 năm
- Điều kiện: Tốt nghiệp Cao đẳng cùng hoặc gần ngành
- Tiết kiệm 2–3 năm học so với học lại từ đầu

### 04 · LỊCH HỌC ĐIỂN HÌNH
- Bảng lịch học mẫu 1 tuần
- Buổi sáng T7, chiều T7, sáng CN
- Không có buổi nào trong tuần (không ảnh hưởng công việc)

### 05 · VÌ SAO VLVH TẠI DLA
- Gần trung tâm TP.HCM (VP Tân Thuận Q.7)
- Giảng viên linh hoạt với người đi làm
- Nội dung học gắn thực tế doanh nghiệp
- Chi phí thấp hơn học chính quy
- Bằng cấp tương đương — được nhà tuyển dụng công nhận

### 06 · TÍNH TOÁN LỢI ÍCH
- Bảng so sánh: Không học vs Học VLVH
- Mức lương tăng thêm khi có bằng ĐH
- Chi phí học chia nhỏ theo tháng → dễ chi trả

### 07 · QUY TRÌNH ĐĂNG KÝ ĐƠN GIẢN
- 4 bước: Liên hệ → Tư vấn → Nộp hồ sơ → Nhập học
- Có thể nộp online

### 08 · FORM — Đăng ký học VLVH
- Fields: Họ tên / SĐT / Công việc hiện tại / Trình độ (THPT/CĐ) / Ngành muốn học / Tỉnh/TP / Ca học ưa thích (sáng/chiều T7/CN)
- CTA: **"Đăng ký tư vấn lịch học ngay"**

### 09 · FAQ — VLVH
- Có cần nghỉ làm để đi học không?
- Liên thông có khác gì học lại từ đầu không?
- Bằng VLVH so với bằng chính quy có khác không?
- Học phí có thể đóng theo tháng không?

### 10 · FOOTER

---

---

# LP5 — Văn bằng 2 Chính quy

**File:** `van-bang-2/index.html`

## Đối tượng mục tiêu

- Người ĐÃ có bằng đại học, muốn học thêm ngành mới
- Người muốn chuyển ngành hoàn toàn (ví dụ: kỹ sư học thêm kế toán)
- Người cần bổ sung bằng cấp để đáp ứng yêu cầu công việc mới
- Người khởi nghiệp cần nền tảng kinh tế/luật/quản trị

## Thông điệp marketing chủ đạo

> **"1 người — 2 bằng đại học — Lợi thế gấp đôi trên thị trường"**  
> Chỉ 1.5 – 2 năm để có thêm bằng ĐH chính quy — không cần học lại từ đầu.

## Cấu trúc section (theo thứ tự)

### 01 · HERO — Khác biệt, chiến lược
- **Heading H1:** "Sở Hữu Văn Bằng 2 — Tăng Gấp Đôi Vũ Khí Cạnh Tranh"
- **Sub:** Dành cho người đã có bằng ĐH · Chỉ 1.5–2 năm · Bằng chính quy Bộ GD&ĐT cấp · Không cần học lại từ đầu
- **CTA chính (đỏ):** "Kiểm tra điều kiện của tôi"
- **CTA phụ:** "Tải đề cương chương trình VB2"
- **Visual:** Người chuyên nghiệp cầm 2 bằng, hoặc infographic "1 người - 2 bằng"

### 02 · AI NÊN HỌC VB2? — Use cases cụ thể
- Kỹ sư muốn học Quản trị Kinh doanh để lên làm quản lý
- Bác sĩ/dược sĩ học Luật Kinh tế để tự bảo vệ quyền lợi nghề nghiệp
- Nhân viên Kế toán muốn học Luật để làm pháp chế doanh nghiệp
- Chủ shop online muốn học Marketing/QTKD để scale business
- Kỹ sư xây dựng muốn học Tài chính để chuyển sang PE/investment

### 03 · 4 NGÀNH VĂN BẰNG 2 — Chi tiết
| Ngành | Thời gian | Phù hợp với |
|---|---|---|
| Kế toán | 1.5 năm | Tài chính, ngân hàng, doanh nghiệp |
| Quản trị Kinh doanh | 1.5–2 năm | Kỹ sư, bác sĩ, kỹ thuật muốn lên quản lý |
| Luật Kinh tế | 2 năm | HR, hành chính, doanh nhân, pháp chế |
| Tài chính Ngân hàng | 1.5–2 năm | Kế toán, kinh doanh muốn chuyên sâu tài chính |

### 04 · SO SÁNH: VB2 vs HỌC LẠI TỪ ĐẦU
- Bảng so sánh trực quan: Thời gian / Chi phí / Công nhận tín chỉ cũ / Giá trị bằng

### 05 · QUY TRÌNH XÉT TUYỂN VB2
- Điều kiện: Tốt nghiệp ĐH bất kỳ ngành
- Hồ sơ cần: Bằng ĐH + Bảng điểm + CCCD + Ảnh
- Không thi đầu vào — xét hồ sơ
- Thời gian xét: nhanh, công bố sớm

### 06 · GIÁ TRỊ THỰC TẾ — ROI của VB2
- Case study: Kỹ sư XD học thêm QTKD → tăng lương 40%
- Mức lương tham khảo người có 2 bằng ĐH
- Phỏng vấn tuyển dụng: CV với 2 bằng nổi bật hơn

### 07 · HỌC PHÍ VB2 & KẾ HOẠCH CHI PHÍ
- Tổng chi phí chương trình (hoặc "liên hệ tư vấn")
- Chia theo kỳ học / tháng để thấy khả thi

### 08 · FORM — Kiểm tra điều kiện & đăng ký
- Fields: Họ tên / SĐT / Email / Bằng ĐH ngành gì / Ngành VB2 muốn học / Mục tiêu cụ thể / Thời gian học
- CTA: **"Kiểm tra điều kiện &amp; Đăng ký ngay"**

### 09 · FAQ — Văn bằng 2
- Bằng VB2 có giá trị như bằng chính quy không?
- Tôi tốt nghiệp CĐ có học VB2 được không?
- Có được miễn học phần nào không nếu đã học rồi?
- Tốt nghiệp VB2 được cấp mấy bằng?

### 10 · FOOTER

---

---

## Yêu cầu kỹ thuật (dùng chung)

### File sharing
- `css/style.css` — Design system dùng chung hoàn toàn
- `js/main.js` — Logic JS dùng chung (scroll, nav, FAQ, form)
- Mỗi LP có `<head>` riêng với title, meta description, OG tags độc lập

### Path tương đối cho file dùng chung
```html
<!-- Trong các LP con (ví dụ dai-hoc-chinh-quy/index.html) -->
<link rel="stylesheet" href="../css/style.css">
<script src="../js/main.js"></script>
```

### SEO — Mỗi page riêng biệt

| Page | Title tag | Meta description |
|---|---|---|
| LP1 Chính quy | Tuyển Sinh Đại Học 2026 — 9 Ngành Đào Tạo | DLA | Xét tuyển đại học chính quy các ngành kế toán, QTKD, CNTT, luật... |
| LP2 Thạc sĩ | Tuyển Sinh Thạc Sĩ 2026 — Không Thi Đầu Vào | DLA | Chương trình Thạc sĩ QTKD, Tài chính, Xây dựng — học cuối tuần... |
| LP3 Từ xa | Học Đại Học Online 2026 — Bằng Thật, Học Mọi Nơi | DLA | 4 ngành học từ xa 100% online, bằng tương đương chính quy... |
| LP4 VLVH | Đại Học Vừa Làm Vừa Học 2026 — DLA | Đại học VLVH và liên thông CĐ lên ĐH — học cuối tuần không bỏ việc... |
| LP5 VB2 | Văn Bằng 2 Đại Học 2026 — 1.5 Năm | DLA | Văn bằng 2 chính quy kế toán, QTKD, luật, tài chính — 1.5-2 năm... |

---

## Checklist Verification

### Mỗi LP phải có
- [ ] `<title>` và `<meta description>` riêng
- [ ] H1 duy nhất, phù hợp đối tượng
- [ ] Hero CTA chính màu đỏ + CTA phụ outline
- [ ] Section ID chuẩn: `#hero`, `#programs`, `#form`, `#faq`, `#footer`
- [ ] Side nav dots hoạt động
- [ ] Floating CTA pulse animation
- [ ] Form validation
- [ ] FAQ accordion
- [ ] Responsive mobile (375px, 768px, 1440px)
- [ ] Footer đầy đủ: hotline, địa chỉ, liên kết

### Phân biệt rõ giữa 5 LP
- [ ] Hero heading khác nhau hoàn toàn (5 thông điệp khác nhau)
- [ ] Đối tượng được nêu rõ ngay từ đầu
- [ ] Form fields phù hợp từng nhóm (học sinh ≠ người đi làm ≠ có bằng ĐH)
- [ ] FAQ phục vụ đúng câu hỏi của đối tượng đó
- [ ] CTA text phù hợp tâm lý từng nhóm

---

## Open Questions

> **Cần team nội dung xác nhận:**
> 1. Học phí/tín chỉ cụ thể từng ngành, từng hệ
> 2. Điểm chuẩn xét tuyển học bạ 2025 (tham khảo cho LP1)
> 3. Lịch khai giảng các đợt 2026
> 4. Hotline Zalo (nếu có khác hotline chính)
> 5. File logo PNG/SVG
> 6. Danh sách ngành VLVH và VB2 đầy đủ và chính xác
> 7. Ảnh/video trường để đưa vào Hero section

*Cập nhật bởi: Antigravity AI — 21/04/2026*
