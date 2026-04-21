
# LANDING PAGE FORMAT CHUNG — DLA

> Áp dụng cho: **tất cả ngành / chương trình / hệ đào tạo** của **Trường Đại học Kinh tế Công nghiệp Long An**  
> Mã trường: **DLA**  
> Mục đích: dùng làm **khung landing page chuẩn** cho team nội dung, design và web; chỉ cần thay biến nội dung theo từng ngành/chương trình.

---

## 0. Phạm vi sử dụng

Khung này dùng cho các dạng landing page sau:
- Ngành đại học chính quy
- Chương trình Văn bằng 2
- Chương trình Liên thông
- Chương trình Vừa làm vừa học
- Chương trình sau đại học hoặc chương trình ngắn hạn nếu cần chuyển thể

> Nguyên tắc: **một bố cục chung, nhiều phiên bản nội dung**.  
> Không viết riêng cho một ngành cụ thể. Tất cả chỗ cần thay theo từng ngành/chương trình sẽ dùng biến trong ngoặc vuông.

---

## 1. Biến nội dung chuẩn cho từng landing page

Trước khi lên trang, team nội dung chỉ cần điền đủ bộ biến sau:

```yaml
school_name: "Trường Đại học Kinh tế Công nghiệp Long An"
school_code: "DLA"
program_type: "[Đại học chính quy / Văn bằng 2 / Liên thông / VLVH / Khác]"
program_name: "[Tên ngành / tên chương trình]"
program_slug: "[slug-url]"
short_tagline: "[Câu mô tả ngắn, 8-16 từ]"
short_intro: "[Đoạn mở đầu 2-3 câu]"
target_audience:
  - "[Đối tượng 1]"
  - "[Đối tượng 2]"
  - "[Đối tượng 3]"
  - "[Đối tượng 4]"
why_choose_program:
  - "[Lý do 1]"
  - "[Lý do 2]"
  - "[Lý do 3]"
  - "[Lý do 4]"
learning_outcomes_foundation:
  - "[Kiến thức nền tảng 1]"
  - "[Kiến thức nền tảng 2]"
learning_outcomes_major:
  - "[Kiến thức chuyên ngành 1]"
  - "[Kiến thức chuyên ngành 2]"
learning_outcomes_skills:
  - "[Kỹ năng 1]"
  - "[Kỹ năng 2]"
featured_courses:
  - "[Học phần 1]"
  - "[Học phần 2]"
  - "[Học phần 3]"
career_paths:
  - "[Vị trí việc làm 1]"
  - "[Vị trí việc làm 2]"
  - "[Vị trí việc làm 3]"
  - "[Vị trí việc làm 4]"
program_highlights:
  - "[Điểm nổi bật 1]"
  - "[Điểm nổi bật 2]"
  - "[Điểm nổi bật 3]"
  - "[Điểm nổi bật 4]"
admission_methods:
  - "[Phương thức 1]"
  - "[Phương thức 2]"
subject_combinations:
  - "[Tổ hợp 1]"
  - "[Tổ hợp 2]"
  - "[Tổ hợp 3]"
duration: "[Thời gian đào tạo]"
tuition: "[Học phí / cách tính học phí]"
location: "[Địa điểm học]"
contact_hotline: "[Hotline]"
contact_zalo: "[Zalo]"
contact_email: "[Email]"
contact_website: "[Website]"
cta_primary: "Đăng ký tư vấn ngay"
cta_secondary: "Nhận thông tin tuyển sinh"
faq:
  - q: "[Câu hỏi 1]"
    a: "[Trả lời 1]"
  - q: "[Câu hỏi 2]"
    a: "[Trả lời 2]"
```

---

## 2. Mục tiêu chung của landing page

- Giới thiệu rõ ngành/chương trình đang tuyển sinh
- Tăng tỷ lệ để lại thông tin tư vấn
- Giúp người xem hiểu nhanh: học gì, dành cho ai, ra làm gì, đăng ký thế nào
- Điều hướng nhanh, không để người xem phải cuộn mò
- CTA luôn hiện diện, dễ bấm, nhất là trên mobile

---

## 3. Cấu trúc tổng thể trang

### Thứ tự section chuẩn
1. Header / Navigation thông minh  
2. Hero banner  
3. Thông tin nhanh  
4. Chương trình này dành cho ai  
5. Vì sao nên học tại DLA  
6. Bạn sẽ được học gì  
7. Học phần tiêu biểu  
8. Học xong có thể làm gì  
9. Điểm nổi bật của chương trình  
10. Thông tin tuyển sinh  
11. Học bổng / hỗ trợ / dịch vụ tư vấn  
12. Form đăng ký tư vấn  
13. FAQ  
14. Footer điều hướng nhanh

> Có thể ẩn bớt 1-2 block nếu landing page ngắn, nhưng nên giữ đủ: **Hero – Đối tượng – Lợi ích – Tuyển sinh – Form**.

---

## 4. Navigation thông minh

### 4.1 Header nav đầy đủ

#### Thành phần
- Logo trường
- Tên trường: **Trường Đại học Kinh tế Công nghiệp Long An**
- Mã trường: **DLA**
- Menu anchor đến toàn bộ section
- Nút CTA nổi bật: **Đăng ký tư vấn ngay**

#### Gợi ý menu
- Giới thiệu
- Thông tin nhanh
- Đối tượng
- Vì sao DLA
- Nội dung học
- Học phần
- Cơ hội nghề nghiệp
- Điểm nổi bật
- Tuyển sinh
- Hỗ trợ
- Đăng ký tư vấn
- FAQ

#### Hành vi
- Click menu: scroll mượt đến section tương ứng
- Khi scroll: mục đang xem được highlight active
- Header sticky cố định trên đầu trang
- CTA trên header luôn hiển thị

#### Gợi ý active state
- Chữ sáng hơn
- Underline / border-bottom màu đỏ
- Hoặc pill active có line đỏ + vàng

---

### 4.2 Side nav dọc bên phải

#### Mục tiêu
Giúp điều hướng nhanh khi đã cuộn sâu trong trang.

#### Hành vi
- Xuất hiện sau khi scroll **300px**
- Nằm cố định bên phải màn hình
- Mỗi section là một chấm điều hướng
- Hover hiện label tên section
- Section hiện tại có **chấm vàng gold**, lớn hơn nhẹ, có glow nhẹ

#### Gợi ý label
- Hero
- Đối tượng
- Vì sao DLA
- Nội dung học
- Học phần
- Nghề nghiệp
- Tuyển sinh
- Form
- FAQ

#### Lưu ý
- Mobile có thể ẩn side nav hoặc chuyển thành nút mini
- Desktop hiển thị rõ nhưng không che nội dung

---

### 4.3 Footer điều hướng nhanh

#### Thành phần
Một cột riêng tên: **Điều hướng nhanh**

#### Link trong footer
- Giới thiệu chương trình
- Đối tượng phù hợp
- Vì sao chọn DLA
- Nội dung học
- Học phần tiêu biểu
- Cơ hội nghề nghiệp
- Thông tin tuyển sinh
- Đăng ký tư vấn
- Câu hỏi thường gặp

---

## 5. CTA luôn hiển thị

### 5.1 Nút CTA float cố định

#### Yêu cầu
Tạo nút đỏ cố định ở góc phải phía dưới màn hình.

#### Nội dung nút
**Đăng ký tư vấn ngay**

#### Hành vi
- Float cố định khi scroll
- Có animation pulse nhẹ
- Hover sáng hơn / shadow rõ hơn
- Click mở form hoặc modal đăng ký nhanh

#### Gợi ý style
- Màu nền: `#e63946`
- Chữ trắng
- Bo tròn mạnh
- Shadow nổi
- Có thể thêm icon mũi tên / chat / form

---

### 5.2 CTA lặp lại tại các section chính

CTA nên xuất hiện tại:
1. Hero  
2. Đối tượng  
3. Vì sao DLA  
4. Điểm nổi bật  
5. Tuyển sinh  
6. Form  
7. Footer

---

### 5.3 CTA theo ngữ cảnh từng section

#### Gợi ý CTA theo block
- Hero: **Đăng ký tư vấn ngay**
- Đối tượng: **Kiểm tra tôi có phù hợp không**
- Vì sao DLA: **Nhận tư vấn lộ trình học**
- Nội dung học: **Xem chương trình phù hợp với tôi**
- Học phần: **Nhận danh mục học phần**
- Nghề nghiệp: **Tư vấn cơ hội nghề nghiệp**
- Điểm nổi bật: **Tìm hiểu thêm về chương trình**
- Tuyển sinh: **Nhận hướng dẫn hồ sơ**
- Hỗ trợ: **Nhận tư vấn học phí và chính sách**
- Form: **Gửi đăng ký**
- Footer: **Liên hệ tư vấn ngay**

---

## 6. Màu sắc & Visual

### 6.1 Palette chính
- **Navy đậm**: màu nền chính, chắc và hiện đại
- **Đỏ action**: `#e63946` cho CTA
- **Teal accent**: `#0bc4aa` cho accent, icon, line phụ
- **Vàng gold**: highlight, active state, điểm nhấn giá trị

### 6.2 Vai trò màu
- Navy: background chính, section dark, header
- Đỏ: button, CTA, line action
- Teal: icon, border accent, chip phụ
- Gold: active nav, chỉ số nổi bật, marker vị trí hiện tại

### 6.3 Hero visual mạnh hơn
- Background tối
- Orbs gradient mờ phía sau
- Grid line mờ tạo chiều sâu
- Divider đỏ – vàng
- Chữ trắng / sáng nổi bật
- CTA đỏ nổi trên nền dark

### 6.4 Nhịp dark – light xen kẽ
- Hero: dark
- Quick info: sáng
- Đối tượng: sáng
- Vì sao DLA: dark
- Nội dung học: sáng
- Học phần: sáng hoặc dark nhẹ
- Nghề nghiệp: dark
- Điểm nổi bật: sáng
- Tuyển sinh: dark
- Hỗ trợ: sáng
- Form: nền nhấn riêng
- FAQ: sáng
- Footer: dark

---

## 7. Card, button, hover effect

### 7.1 Cards
- Hover lift lên nhẹ
- Border accent hiện rõ khi hover
- Shadow tăng nhẹ
- Có thể chuyển border sang đỏ / teal tùy block
- Card active có thể có line vàng hoặc glow nhẹ

### 7.2 Buttons
- Dùng gradient nhẹ
- Hover có glow shadow
- Transition mượt
- Bo góc hiện đại
- Button chính và phụ phân cấp rõ

### 7.3 Gợi ý phân loại button
- Primary CTA: đỏ
- Secondary CTA: navy / teal outline
- Hover primary: sáng hơn + glow đỏ nhẹ

---

# 8. TEMPLATE NỘI DUNG CHUẨN CHO 1 LANDING PAGE

## BLOCK 01 — HEADER / STICKY NAV

### Thành phần
- Logo trường
- Tên trường
- Mã trường: DLA
- Nav đầy đủ toàn bộ section
- Nút CTA đỏ: **Đăng ký tư vấn ngay**

### Hành vi
- Sticky
- Active highlight theo section đang xem
- Scroll smooth
- Mobile có hamburger + CTA riêng

---

## BLOCK 02 — HERO

### Nội dung mẫu
**[PROGRAM_NAME]**  
**[SHORT_TAGLINE]**

[SHORT_INTRO]

### CTA
- `Đăng ký tư vấn ngay`
- `Nhận thông tin tuyển sinh`

### Nội dung phụ hiển thị ngay dưới hero
- Trường đào tạo: **Trường Đại học Kinh tế Công nghiệp Long An**
- Mã trường: **DLA**
- Loại chương trình: **[PROGRAM_TYPE]**
- Phương thức tuyển sinh: **[ADMISSION_METHODS_SHORT]**
- Thời gian đào tạo: **[DURATION]**
- Địa điểm học: **[LOCATION]**

### Visual
- Dark hero
- Orbs gradient
- Grid line mờ
- Divider đỏ-vàng
- Card thông tin nhanh bên phải

---

## BLOCK 03 — THÔNG TIN NHANH

### Dạng hiển thị
Grid card

### Nội dung mẫu
- Trường đào tạo: Trường Đại học Kinh tế Công nghiệp Long An
- Mã trường: DLA
- Chương trình: [PROGRAM_NAME]
- Loại hình: [PROGRAM_TYPE]
- Đối tượng: [Tóm tắt ngắn đối tượng]
- Phương thức tuyển sinh: [Phương thức chính]
- Thời gian đào tạo: [DURATION]
- Địa điểm học: [LOCATION]
- Hotline: [CONTACT_HOTLINE]

### CTA context
- `Nhận thông tin đầy đủ`

---

## BLOCK 04 — CHƯƠNG TRÌNH NÀY DÀNH CHO AI

### Tiêu đề
**Chương trình này phù hợp với ai?**

### Nội dung mẫu
- [Đối tượng 1]
- [Đối tượng 2]
- [Đối tượng 3]
- [Đối tượng 4]
- [Đối tượng 5 nếu có]

### CTA context
- `Kiểm tra tôi có phù hợp không`

---

## BLOCK 05 — VÌ SAO NÊN HỌC TẠI DLA

### Tiêu đề
**Vì sao nên chọn [PROGRAM_NAME] tại DLA?**

### Dạng hiển thị
4 card lớn

### Nội dung mẫu
1. **Học để dùng được trong thực tế**  
   [Lý do / lợi ích 1]

2. **Tăng lợi thế cạnh tranh**  
   [Lý do / lợi ích 2]

3. **Lộ trình học rõ ràng**  
   [Lý do / lợi ích 3]

4. **Môi trường học tập tại DLA**  
   [Lý do / lợi ích 4]

### CTA context
- `Nhận tư vấn lộ trình học`

---

## BLOCK 06 — BẠN SẼ ĐƯỢC HỌC GÌ

### Tiêu đề
**Bạn sẽ được học gì?**

### Dạng hiển thị
3 cột hoặc tab

#### 1. Kiến thức nền tảng
- [Foundation 1]
- [Foundation 2]
- [Foundation 3]

#### 2. Kiến thức chuyên ngành
- [Major 1]
- [Major 2]
- [Major 3]

#### 3. Kỹ năng thực tế
- [Skill 1]
- [Skill 2]
- [Skill 3]

### CTA context
- `Xem nội dung học phù hợp`

---

## BLOCK 07 — HỌC PHẦN TIÊU BIỂU

### Tiêu đề
**Một số học phần tiêu biểu**

### Dạng hiển thị
2 cột list hoặc card slider

### Nội dung mẫu
- [Học phần 1]
- [Học phần 2]
- [Học phần 3]
- [Học phần 4]
- [Học phần 5]
- [Học phần 6]

### CTA context
- `Nhận danh mục học phần`

---

## BLOCK 08 — HỌC XONG CÓ THỂ LÀM GÌ

### Tiêu đề
**Học xong có thể làm gì?**

### Dạng hiển thị
2 cột

#### Cột 1 — Vị trí việc làm
- [Career 1]
- [Career 2]
- [Career 3]
- [Career 4]
- [Career 5]

#### Cột 2 — Giá trị nghề nghiệp
- Ứng dụng vào công việc hiện tại
- Mở rộng cơ hội nghề nghiệp
- Bổ sung năng lực chuyên môn
- Chuẩn bị cho mục tiêu thăng tiến hoặc chuyển hướng

### CTA context
- `Tư vấn cơ hội nghề nghiệp`

---

## BLOCK 09 — ĐIỂM NỔI BẬT CỦA CHƯƠNG TRÌNH

### Tiêu đề
**Điểm nổi bật của chương trình**

### Dạng hiển thị
5 value cards hoặc checklist mạnh

### Nội dung mẫu
- [Highlight 1]
- [Highlight 2]
- [Highlight 3]
- [Highlight 4]
- [Highlight 5 nếu có]

### CTA context
- `Tìm hiểu thêm về chương trình`

---

## BLOCK 10 — THÔNG TIN TUYỂN SINH

### Tiêu đề
**Thông tin tuyển sinh**

### Dạng hiển thị
2 cột
- trái: thông tin tuyển sinh
- phải: sticky box hướng dẫn hồ sơ / CTA

### Nội dung mẫu
- Trường tuyển sinh: **Trường Đại học Kinh tế Công nghiệp Long An**
- Mã trường: **DLA**
- Chương trình: **[PROGRAM_NAME]**
- Loại chương trình: **[PROGRAM_TYPE]**
- Đối tượng tuyển sinh: **[ELIGIBILITY]**
- Phương thức tuyển sinh:
  - [Method 1]
  - [Method 2]
  - [Method 3]
- Tổ hợp xét tuyển: [Tổ hợp / áp dụng nếu có]
- Thời gian đào tạo: [DURATION]
- Học phí: [TUITION]
- Địa điểm học: [LOCATION]
- Hồ sơ đăng ký:
  - Phiếu đăng ký
  - Bản sao văn bằng / học bạ / bảng điểm / CCCD theo từng hệ
  - Ảnh thẻ và giấy tờ liên quan

### CTA context
- `Nhận hướng dẫn hồ sơ`
- `Tư vấn ngay với bộ phận tuyển sinh`

---

## BLOCK 11 — HỌC BỔNG / HỖ TRỢ / DỊCH VỤ TƯ VẤN

### Tiêu đề
**Học bổng và hỗ trợ dành cho người học**

### Nội dung mẫu
- Tư vấn lộ trình học phù hợp
- Hướng dẫn hồ sơ và thủ tục đăng ký
- Giải đáp học phí, phương thức xét tuyển, thời gian học
- Hỗ trợ thông tin trong suốt quá trình làm hồ sơ
- [Thêm chính sách học bổng / hỗ trợ nếu có]

### CTA context
- `Nhận tư vấn học phí và chính sách`

---

## BLOCK 12 — FORM ĐĂNG KÝ TƯ VẤN

### Tiêu đề
**Đăng ký để được tư vấn chi tiết**

### Dạng hiển thị
Split layout
- trái: nội dung thuyết phục
- phải: form

### Form fields
- Họ và tên
- Số điện thoại
- Email
- Năm sinh
- Tỉnh/Thành phố
- Trình độ hiện tại
- Ngành / chương trình quan tâm
- Hình thức muốn được liên hệ: Điện thoại / Zalo / Email
- Nhu cầu tư vấn

### CTA chính
- `Gửi đăng ký`

### CTA phụ
- `Chat Zalo với tư vấn viên`
- `Tải thông tin tuyển sinh`

### Note dưới form
Bộ phận tuyển sinh sẽ liên hệ trong thời gian sớm nhất để tư vấn điều kiện học, hồ sơ và lộ trình phù hợp.

---

## BLOCK 13 — FAQ

### Tiêu đề
**Câu hỏi thường gặp**

### Bộ câu hỏi dùng chung
1. [PROGRAM_NAME] là gì?  
2. Chương trình này phù hợp với ai?  
3. Học xong có thể làm việc ở đâu?  
4. Phương thức tuyển sinh như thế nào?  
5. Hồ sơ đăng ký gồm những gì?  
6. Học phí được tính ra sao?  
7. Tôi có thể nhận tư vấn trước khi nộp hồ sơ không?

### CTA context
- `Cần tư vấn thêm? Đăng ký ngay`

---

## BLOCK 14 — FOOTER

### Thành phần
- Thông tin trường
- Liên hệ
- Cột điều hướng nhanh toàn bộ trang
- CTA cuối trang

### Nội dung mẫu
**TRƯỜNG ĐẠI HỌC KINH TẾ CÔNG NGHIỆP LONG AN**  
**Mã trường: DLA**

- Hotline: [CONTACT_HOTLINE]
- Zalo: [CONTACT_ZALO]
- Email: [CONTACT_EMAIL]
- Website: [CONTACT_WEBSITE]
- Cổng tuyển sinh: https://tuyensinh.daihoclongan.edu.vn

### CTA
- `Đăng ký tư vấn ngay`

---

# 9. Biến thể nội dung theo loại chương trình

## 9.1 Nếu là ngành đại học chính quy
Ưu tiên nhấn mạnh:
- Tổ hợp xét tuyển
- Thời gian đào tạo
- Cơ hội nghề nghiệp sau tốt nghiệp
- Học bổng / hỗ trợ tân sinh viên
- Trải nghiệm học tập và môi trường sinh viên

## 9.2 Nếu là Văn bằng 2
Ưu tiên nhấn mạnh:
- Dành cho người đã có văn bằng
- Tính ứng dụng vào công việc
- Lộ trình học phù hợp người đi làm
- Hồ sơ đăng ký và điều kiện đầu vào
- Giá trị bổ sung năng lực và hồ sơ nghề nghiệp

## 9.3 Nếu là Liên thông
Ưu tiên nhấn mạnh:
- Điều kiện liên thông
- Hồ sơ / bằng cấp cần có
- Lộ trình học tiếp nối
- Thời gian đào tạo rút gọn nếu có
- Giá trị nâng bậc trình độ

## 9.4 Nếu là Vừa làm vừa học
Ưu tiên nhấn mạnh:
- Lịch học linh hoạt
- Phù hợp người đi làm
- Nội dung ứng dụng
- Điều kiện đăng ký
- Tư vấn hồ sơ nhanh

---

# 10. Quy tắc viết nội dung cho team content

- Viết ngắn, rõ, dễ hiểu
- Ưu tiên câu trả lời cho 4 câu hỏi: **Học gì? Dành cho ai? Ra làm gì? Đăng ký thế nào?**
- Tránh mô tả chung chung kiểu “đào tạo chất lượng cao” nếu không có nội dung cụ thể đi kèm
- Mỗi block chỉ nên có 1 ý chính rõ
- Đoạn văn ngắn, ưu tiên bullet khi cần scan nhanh
- CTA phải rõ hành động
- Nếu có số liệu, phải kiểm tra lại với nguồn chính thức trước khi lên production

---

# 11. Yêu cầu cho designer

## Phong cách tổng thể
- Hiện đại, rõ, có lực
- Không nhạt, không quá an toàn
- Có nhịp dark/sáng rõ ràng
- CTA nổi bật ngay cả khi nhìn lướt

## Hiệu ứng nên có
- Active nav
- Smooth scroll
- Side nav chấm vàng
- Card hover lift
- Button glow hover
- CTA float pulse
- Divider đỏ-vàng ở các điểm nhấn lớn

## Ưu tiên responsive
- Mobile phải dễ bấm CTA
- Form không quá dài
- Nav cần xử lý gọn nhưng vẫn đủ điều hướng

---

# 12. Yêu cầu cho coder

## Section ID
- `#hero`
- `#quick-info`
- `#target-audience`
- `#why-dla`
- `#curriculum`
- `#courses`
- `#career`
- `#highlights`
- `#admission`
- `#support`
- `#form`
- `#faq`
- `#footer`

## Component nên tách
- `HeaderNav`
- `StickyCTA`
- `HeroSection`
- `QuickInfoCards`
- `AudienceSection`
- `BenefitsSection`
- `CurriculumSection`
- `CourseSection`
- `CareerSection`
- `HighlightsSection`
- `AdmissionSection`
- `SupportSection`
- `LeadForm`
- `FAQSection`
- `FooterNav`
- `SideNavDots`
- `FloatingCTAButton`

## Hành vi kỹ thuật cần có
- Smooth scroll to section
- Active section detection khi scroll
- Side nav hiện sau 300px
- Hover label side nav
- Floating CTA luôn hiển thị
- Pulse animation cho CTA float
- Button hover glow
- Card hover lift
- Responsive đầy đủ

## Tracking
- Click CTA theo vị trí
- Click side nav
- Click footer nav
- Submit form
- Click Zalo
- Download tài liệu tuyển sinh

---

# 13. Ghi chú ngắn đặt đầu file Figma / task dev

**Landing page format chung cho các ngành và chương trình tuyển sinh của Trường Đại học Kinh tế Công nghiệp Long An. Hướng thiết kế cần hiện đại, mạnh, có nhịp sáng–tối rõ ràng, điều hướng thông minh toàn trang, CTA luôn hiện diện và nổi bật. Có sticky header, side nav dọc bên phải, footer điều hướng nhanh, nút đăng ký tư vấn float góc phải bên dưới với pulse animation. Palette chính: navy đậm, đỏ action #e63946, teal accent #0bc4aa, vàng gold highlight. Nội dung từng landing page sẽ thay theo biến [PROGRAM_NAME], [PROGRAM_TYPE], [TARGET_AUDIENCE], [CAREER_PATHS]...**

---

# 14. Phiên bản rút gọn để copy nhanh cho CMS

```md
# [PROGRAM_NAME]
## [SHORT_TAGLINE]

[SHORT_INTRO]

### Thông tin nhanh
- Trường: Trường Đại học Kinh tế Công nghiệp Long An
- Mã trường: DLA
- Loại chương trình: [PROGRAM_TYPE]
- Thời gian đào tạo: [DURATION]
- Địa điểm học: [LOCATION]
- Hotline: [CONTACT_HOTLINE]

### Chương trình này dành cho ai?
- [Đối tượng 1]
- [Đối tượng 2]
- [Đối tượng 3]

### Vì sao nên học tại DLA?
- [Lý do 1]
- [Lý do 2]
- [Lý do 3]

### Bạn sẽ được học gì?
- Kiến thức nền tảng: [Foundation]
- Kiến thức chuyên ngành: [Major]
- Kỹ năng thực tế: [Skills]

### Học phần tiêu biểu
- [Course 1]
- [Course 2]
- [Course 3]

### Học xong có thể làm gì?
- [Career 1]
- [Career 2]
- [Career 3]

### Thông tin tuyển sinh
- Phương thức: [Methods]
- Tổ hợp xét tuyển: [Subject combinations]
- Học phí: [Tuition]
- Hồ sơ: [Documents]

### Đăng ký tư vấn
- Họ tên
- Số điện thoại
- Email
- Ngành quan tâm
```
