# Bản Thống Kê & Phân Tích UX/UI Templates (Tham chiếu: olv.vn -> Website Rocky)

> [!IMPORTANT]
> **Trạng thái tài liệu:** Bản thống kê nháp (Draft) để bạn kiểm tra, chọn lọc tính năng và điều chỉnh theo bản sắc thương hiệu **Rocky** trước khi chốt **bản Final** bàn giao cho chuyên viên thiết kế & lập trình web.

---

## 1. Tổng Quan Thống Kê Hệ Thống (Executive Summary)

Website tham chiếu **[olv.vn](https://www.olv.vn/)** là một website thương mại điện tử (E-commerce) ngành thời trang vận hành trên nền tảng **Haravan**, đi theo phong cách **Editorial thời trang hiện đại kết hợp tối ưu chuyển đổi mua hàng nhanh**.

### Bảng tổng hợp quy mô Templates & Thành phần

| Hạng mục | Số lượng thống kê trên OLV | Ghi chú quy mô cho Rocky |
| :--- | :--- | :--- |
| **Mẫu trang chính (Core E-commerce Templates)** | **5 mẫu** | Trang chủ, Danh mục SP, Chi tiết SP (PDP), Giỏ hàng, Tài khoản |
| **Mẫu trang bổ trợ (Supporting Templates)** | **6 mẫu** | Bộ sưu tập/Lookbook, Khuyến mãi, Hệ thống cửa hàng, Về chúng tôi, Chính sách (8 trang dùng chung 1 mẫu), Liên hệ/Tuyển dụng |
| **Tổng số Page Templates cần thiết kế** | **11 mẫu trang** | Có thể rút gọn tùy nhu cầu thực tế của Rocky |
| **Khối nội dung Trang chủ (Homepage Sections)** | **6 khối chính** | Chưa tính Announcement Bar, Header, Footer và Floating Button |
| **Mục Menu điều hướng cấp 1** | **5 mục** | Gồm 3 kiểu Mega-menu khác nhau (Text + Banner, Text + Poster BST, 8 cột Text) |
| **Thành phần tương tác chuyên sâu (UX Modules)** | **9 modules** | Quick-size hover, Smart Sticky Header, Filter Drawer, Infinite Scroll, Zoom ảnh, Lightbox Size Guide, Kiểm tra tồn kho cửa hàng, Instant Search Drawer, Mobile Sticky CTA Bar |

### Sơ đồ luồng trải nghiệm mua hàng (User Flow)

```mermaid
flowchart LR
    Home["Trang chủ (6 Sections)"] --> Nav["Mega-menu / Search Drawer"]
    Home --> Col["Trang Danh mục (4-5 cột + Filter Drawer)"]
    Nav --> Col
    Nav --> PDP["Chi tiết sản phẩm (PDP)"]
    Col -->|"Hover chọn size nhanh"| Toast["Toast thông báo giỏ hàng"]
    Col --> PDP
    PDP -->|"Xem bảng size / Tồn kho CH"| Modal["Popup Lightbox / Store Stock"]
    PDP -->|"Thêm vào giỏ"| Toast
    PDP -->|"Mua ngay"| Checkout["Thanh toán"]
    Toast --> Cart["Trang Giỏ hàng (/cart)"]
    Cart --> Checkout
```

---

## 2. Thống Kê Hệ Thống Thiết Kế (Design System Reference)

Chuyên viên UI cần nắm rõ cấu trúc biến thiết kế dưới đây. Khi áp dụng cho **Rocky**, ta giữ nguyên **tỷ lệ, phân cấp chữ và độ tương phản**, chỉ cần thay **bảng màu nhận diện & font** theo thương hiệu Rocky.

| Thuộc tính | Thông số thực tế trên OLV | Đề xuất áp dụng cho Rocky |
| :--- | :--- | :--- |
| **Font tiêu đề & UI** | `Montserrat` (viết hoa, đậm, rõ ràng cho Heading, Menu, Giá, Nút) | Giữ `Montserrat` hoặc đổi sang font không chân hiện đại của Rocky |
| **Font nội dung (Body)** | `Open Sans` (dễ đọc cho mô tả sản phẩm, chính sách) | Giữ `Open Sans` / `Inter` / `Be Vietnam Pro` |
| **Font điểm nhấn** | `Playfair Display` (chữ có chân mềm mại cho phong cách thời trang) | Tùy cá tính Rocky (nữ tính/cao cấp thì giữ serif; cá tính/thể thao thì bỏ) |
| **Màu nền trang chính** | Trắng `#FFFFFF` (khối phụ/voucher xám rất nhạt `#F9FAFB`) | Giữ nguyên nền trắng sạch để tôn ảnh sản phẩm |
| **Màu nền thanh điều hướng** | Hồng phấn pastel (`#FFD5EC` – `#FFD6EB`) dùng cho Header, Toolbar, Footer | Thay bằng **màu nền nhận diện (Secondary/Soft Brand Color)** của Rocky |
| **Màu nhấn thương hiệu** | Hồng sen đậm (`#FF4D9D` – `#E91E78`) cho tiêu đề section, link nhấn, viền active | Thay bằng **màu chủ đạo (Primary Brand Color)** của Rocky |
| **Màu chữ chính / phụ** | Đen than (`#111827` / `#333333`) và Xám (`#777777` cho giá gạch ngang) | Giữ nguyên để đảm bảo độ tương phản đọc tốt |
| **Màu giá khuyến mãi** | Đỏ (`#D92027`) hoặc Hồng đậm (`#EC2474`) | Giữ tông đỏ/cam hoặc màu nhấn nổi bật |
| **Màu nút CTA chính** | Nút đen (`#111827`), nút solid màu thương hiệu, hoặc nút outline viền màu | Thống nhất 1 hệ nút Primary Solid + Secondary Outline |
| **Bo góc (Border-radius)** | Bo nhẹ `4px – 8px` (card, nút, input); bo tròn `50%`/pill (swatch màu, badge, icon MXH) | Giữ đồng bộ toàn site |
| **Hệ thống Icon** | Nét mảnh tối giản (Line / Outline SVG) | Dùng bộ icon đồng nhất nét mảnh (như Lucide / Heroicons / FontAwesome Light) |

---

## 3. Thống Kê Cấu Trúc Khung Toàn Cục (Global Components)

Các khối này xuất hiện cố định ở mọi trang trên website:

### 3.1. Announcement Bar (Thanh thông báo trên cùng)
- **Giao diện:** Nền trắng `#FFFFFF`, cao ~`36px`, chữ in hoa căn giữa, có mũi tên `<` `>` chuyển qua lại tự động.
- **Nội dung (3 thông điệp chính sách USP):**
  1. Miễn phí vận chuyển cho mọi đơn hàng.
  2. Tích điểm 5% cho mọi đơn hàng.
  3. Hỗ trợ đổi/trả trong vòng 15 ngày.

### 3.2. Header & Mega-Menu (Tổng chiều cao kèm topbar: `110px` trên Desktop)
- **Hành vi cuộn trang (Smart Sticky):** Cuộn xuống thì Header tự ẩn để mở rộng không gian xem ảnh; ngay khi cuộn ngược lên thì Header lập tức ghim lại trên cùng màn hình (`y = 0`).
- **Bố cục 3 phần:**
  - **Bên trái — 5 mục Menu cấp 1 kèm 3 kiểu Mega-menu Full-width:**
    1. `SALE`: Nền trắng — Cột trái liệt kê chương trình khuyến mãi + Cột phải gồm 3 banner dọc minh họa.
    2. `BỘ SƯU TẬP`: Nền trắng — Cột trái liệt kê 5 BST mới nhất + Cột phải là dải poster dọc tỷ lệ `3:4`.
    3. `SẢN PHẨM`: Nền trắng — Chia **8 cột danh mục dạng text thuần** (Tất cả, Đầm, Áo, Chân váy, Quần, Áo dài, Set đồ, Phụ kiện), không dùng ảnh để người dùng quét mắt cực nhanh.
    4. `VỀ THƯƠNG HIỆU`: Panel nền pastel kèm nút `Khám phá ngay`.
    5. `CHIẾN DỊCH / GIFTBOX THEO MÙA`: Panel nền pastel kèm nút `Khám phá ngay`.
  - **Ở giữa:** Logo thương hiệu căn chính giữa.
  - **Bên phải — 6 icon nét mảnh:** Tài khoản, Giỏ hàng (có số đếm badge), Yêu thích (Wishlist), Tìm kiếm (mở Search Drawer), vạch ngăn dọc, Liên hệ, Hệ thống cửa hàng.

### 3.3. Footer (Chiều cao ~`337px`) & Nút Nổi (Floating Widget)
- **Footer đồng bộ màu nền Header, chia 4 cột:**
  1. **Về thương hiệu:** Giới thiệu, Sản phẩm, Tuyển dụng, Hệ thống cửa hàng.
  2. **Chính sách (8 trang):** Đổi trả, Giao hàng, Thanh toán, Giá, Điều khoản, Bảo mật, Dịch vụ chỉnh sửa số đo, Thành viên.
  3. **Liên hệ & Mạng xã hội:** Địa chỉ trụ sở, Hotline, Email hỗ trợ + 3 nút tròn MXH (Facebook, Instagram, TikTok).
  4. **Đăng ký nhận tin & Tin cậy:** Ô nhập Email + nút `GỬI`, logo `Đã thông báo Bộ Công Thương`, và dải icon phương thức thanh toán (`VISA`, `MC`, `JCB`, `MoMo`).
- **Floating Contact Button (góc dưới phải):** 1 nút tròn trắng duy nhất có bóng đổ; khi bấm sẽ bung 3 nút con (`Gọi ngay`, `Chat Zalo`, `Hệ thống cửa hàng`). Không gây rối màn hình bằng nhiều nút nổi rời rạc.
- **Popup quảng cáo khi mới vào trang:** **Không có** (giúp trải nghiệm vào web mượt, không làm phiền khách).

---

## 4. Thống Kê Chi Tiết Các Mẫu Trang (Page Templates)

### Template 1: Trang Chủ (`Homepage` — 6 Sections theo thứ tự)

| Thứ tự | Tên khối (Section) | Bố cục Desktop | Bố cục Mobile | Tỷ lệ ảnh & Điểm nhấn UX |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Hero Banner Slider** | Full-width (`~1425×618px`), nhiều slide | Full-width (ảnh riêng cho mobile) | Tỷ lệ ngang `~2.3:1`; nút pill `Khám phá ngay →` góc dưới trái; thanh indicator gạch ngang ở đáy. |
| **2** | **Product Carousel 1** (Ưu đãi / Chiến dịch) | Container có lề 2 bên, **5 SP/hàng** (~12 SP trượt ngang) | **2 SP/hàng** trượt ngang | Tiêu đề H2 nổi bật + link `Xem chi tiết →`, nút `<` `>` chuyển slide. |
| **3** | **Split Banner 50/50** | Full-width chia **2 cột 50/50** (cao ~`822px`) | Xếp chồng **1 cột** (2 ảnh dọc) | 2 khối nổi bật: *Được yêu thích nhất* & *Chương trình khuyến mãi*, chữ + nút `Xem chi tiết` phủ trên ảnh. |
| **4** | **Collection Showcase** (Bộ sưu tập) | Carousel ngang gồm 7 thẻ BST + 1 thẻ `Tất cả BST →` | Vuốt ngang 1.5–2 thẻ | Thẻ ảnh dọc tỷ lệ `3:4`, tên BST bên dưới hoặc overlay rõ ràng. |
| **5** | **Product Carousel 2** (Hàng mới về) | Container có lề, **5 SP/hàng** trượt ngang | **2 SP/hàng** trượt ngang | Gắn trực tiếp vào bộ sưu tập mới nhất (`New Arrivals`). |
| **6** | **Community / Lookbook** (Khách hàng & KOL) | Carousel ~**5 ảnh dọc** bo góc nhẹ | Vuốt ngang 2 ảnh | Có **thanh progress bar** màu thương hiệu chạy bên dưới; click ảnh nhảy thẳng vào sản phẩm mẫu mặc (Shop the Look). |

---

### Template 2: Thẻ Sản Phẩm (`Product Card` — Tái sử dụng toàn bộ website)

Đây là thành phần quan trọng nhất ảnh hưởng trực tiếp tới tỷ lệ chuyển đổi:

- **Khung ảnh:** Tỷ lệ dọc **`3:4`**, hỗ trợ lớp ảnh PNG trong suốt phủ viền ngoài khi chạy chiến dịch lớn (Sale sinh nhật, Noel, Tết...).
- **Nhãn trạng thái (Badges):**
  - Góc trên trái: Badge `% giảm giá` (`-30%`, `-50%`) và/hoặc badge `ĐẶT HÀNG TRƯỚC`.
  - Góc trên phải: Nút tròn `Trái tim` lưu Yêu thích (Wishlist).
- **Tương tác khi di chuột (Hover Desktop):**
  - Không đổi sang ảnh thứ 2 mà bật **thanh chọn size nhanh dạng nút pill** (`S`, `M`, `L`, `FS`...) ngay cạnh dưới ảnh.
  - Viền thẻ sáng lên theo màu thương hiệu; ở trang Danh mục hiện thêm nút outline `THÊM VÀO GIỎ HÀNG` bên dưới thẻ.
- **Thông tin dưới ảnh (tối giản, sạch mắt):**
  1. **Tên sản phẩm:** Cố định 1 dòng, dài quá tự cắt bằng dấu `...` để các thẻ thẳng hàng tuyệt đối.
  2. **Dòng giá:** Giá bán hiện tại nổi bật + Giá gốc gạch ngang màu xám (nếu đang giảm).
  3. **Biến thể màu (Color Swatches):** Chấm tròn ảnh màu thực tế (màu đang chọn có vòng viền màu nhấn); nếu quá nhiều màu sẽ gom hiển thị dạng `+1`, `+3`...

---

### Template 3: Trang Danh Mục Sản Phẩm (`Collection Page`)

- **Phần đầu trang (Tối giản tốc độ cao):** Không dùng Breadcrumb và không có Banner ảnh chiếm màn hình -> vào thẳng tiêu đề H1 danh mục và **Toolbar ngang nền pastel bo góc**:
  - Bên trái: Bộ đếm tổng sản phẩm (ví dụ `ALL (133)`).
  - Bên phải: Nút `Filter`, Dropdown `LỌC THEO`, và 2 nút chuyển nhanh bố cục **5 cột** (mặc định) hoặc **4 cột**.
- **Bộ lọc (`Filter Drawer`):** Khi bấm `Filter` mở ngăn kéo toàn màn hình với **4 nhóm đóng/mở (Accordion)**:
  1. `Danh mục`
  2. `Kích cỡ` (Quần áo)
  3. `Size giày dép` (có thể tùy biến theo mặt hàng Rocky)
  4. `Giá sản phẩm` (4 khoảng giá cố định: Dưới 500k, 500k–800k, 800k–1.2tr, Trên 1.2tr)
  - Đáy drawer cố định 2 nút: `Đặt lại` và `Áp dụng`.
- **Sắp xếp (`LỌC THEO` — 5 tùy chọn):** Mới nhất, Bán chạy, Giá thấp -> cao, Giá cao -> thấp, Sản phẩm còn hàng.
- **Tải trang & Phân trang:** Hiển thị **24 sản phẩm/lượt** và dùng **Infinite Scroll** (cuộn tới đáy tự động nạp thêm sản phẩm không cần bấm chuyển trang).

---

### Template 4: Trang Chi Tiết Sản Phẩm (`Product Detail Page - PDP`)

Bố cục chia **2 cột 50/50 trên Desktop** (không có breadcrumb):

| Khu vực | Chi tiết thành phần (Components) | Tương tác UX nổi bật |
| :--- | :--- | :--- |
| **Cột Trái (Thư viện ảnh)** | Dải 4+ ảnh nhỏ (thumbnail) xếp dọc bên trái + 1 ảnh chính lớn bên phải (tỷ lệ `3:4`). | Hover/click vào ảnh chính kích hoạt kính lúp **Zoom soi chất liệu vải** (ElevateZoom). |
| **Cột Phải (Thông tin mua hàng)** | 1. Tên SP (H1 in hoa đậm)<br>2. Đánh giá sao + Số lượng đã bán<br>3. Giá bán lớn + Giá gốc gạch ngang<br>4. Khối điểm thưởng tích lũy (`Nhận X điểm`)<br>5. Chọn `Kích cỡ` + link `Hướng dẫn lựa size`<br>6. Chọn `Màu sắc` (swatch tròn)<br>7. Chọn số lượng (`- 1 +`)<br>8. Banner combo/quà tặng mini<br>9. 2 nút CTA ngang hàng: `Thêm vào giỏ` & `Mua ngay`<br>10. Cam kết USP ngắn (Freeship, Đổi trả 15 ngày)<br>11. Nút `Xem cửa hàng còn sản phẩm` | - Click `Hướng dẫn lựa size` mở **Popup ảnh bảng số đo (Lightbox)**.<br>- Bấm `Thêm vào giỏ` khi chưa chọn size sẽ báo lỗi đỏ ngay tại chỗ.<br>- Hết hàng sẽ khóa nút (`Hết hàng`).<br>- Bấm `Xem cửa hàng còn sản phẩm` mở **Modal kiểm tra tồn kho cửa hàng** (hiển thị SKU, lọc theo Tỉnh/Thành, địa chỉ, SĐT, giờ mở cửa). |
| **Phần Dưới (Nội dung sâu)** | **3 Tab ngang:**<br>- `Dịch vụ` (giao hàng, đổi trả, sửa số đo)<br>- `Mô tả sản phẩm` (chi tiết, chất liệu, màu, bảng size)<br>- `Hướng dẫn bảo quản` (icon giặt/phơi/là) | Giúp trang không quá dài, người mua chủ động bấm tab cần xem. |
| **Khối Đánh giá** | Danh sách đánh giá khách hàng + **Thước đo độ vừa vặn** (`Nhỏ` — `Đúng kích thước` — `Lớn`). | Giảm tỷ lệ hoàn hàng do chọn nhầm size. |
| **Khối Gợi ý (3 Carousels)** | 1. `Sản phẩm mua cùng` (Phối đồ / Mix & Match)<br>2. `Sản phẩm tương tự`<br>3. `Sản phẩm đã xem` | Tăng giá trị trung bình đơn hàng (AOV) và giữ chân khách duyệt tiếp. |

---

### Template 5: Tìm Kiếm (`Search Drawer`) & Template 6: Giỏ Hàng (`Cart Page`)

- **Tìm kiếm (`Search Drawer`):**
  - Bấm icon kính lúp mở ngăn kéo trượt từ **cạnh trái**, ô nhập liệu gạch chân màu thương hiệu.
  - Hỗ trợ **Instant Search** (gõ chữ hiện ngay ~10 sản phẩm gợi ý có ảnh thumbnail, tên, giá).
  - Phía dưới có sẵn các link hỗ trợ nhanh (`Liên hệ`, `Hệ thống cửa hàng`, `FAQ`).
- **Phản hồi khi thêm giỏ hàng (Add-to-Cart):**
  - Hiện **Toast thông báo nổi ở góc trên phải** (ảnh SP, size/màu đã chọn, giá, nút `Đi đến giỏ hàng`) và cập nhật số lượng trên icon Header — **không mở ngăn kéo giỏ hàng che màn hình**, giúp khách tiếp tục mua sắm liền mạch.
- **Trang Giỏ hàng (`/cart` — 2 cột):**
  - **Cột trái:** Banner tặng voucher khi đăng ký tài khoản, **Thanh tiến trình Freeship (Freeship Progress Bar)**, danh sách sản phẩm kèm nút tăng/giảm số lượng và xóa.
  - **Cột phải (`Tóm tắt đơn hàng`):** Tổng tiền, nhắc số điểm thưởng nhận được, nút đậm `THANH TOÁN →` (không đặt ô nhập mã giảm giá/ghi chú ở trang này mà chuyển sang bước Checkout).
  - **Bên dưới:** 2 dải sản phẩm gợi ý mua thêm (`Sản phẩm mua cùng`, `Có thể bạn cũng thích`).

---

### Templates 7–11: Các Trang Bổ Trợ Hệ Thống

| Mẫu trang | Cấu trúc trình bày |
| :--- | :--- |
| **7. Bộ sưu tập / Lookbook** | Từng bộ sưu tập gồm ảnh editorial cỡ lớn theo chủ đề + carousel sản phẩm thuộc BST đó + nút `Xem thêm`. |
| **8. Trang Khuyến mãi** | Danh sách các banner chiến dịch giảm giá đang chạy, click vào dẫn tới từng danh mục sale tương ứng. |
| **9. Hệ thống cửa hàng** | Danh sách chi nhánh phân theo khu vực/tỉnh thành kèm địa chỉ, hotline (có thể nâng cấp thêm Google Maps cho Rocky). |
| **10. Về thương hiệu** | Landing page kể chuyện thương hiệu bằng các khối ảnh editorial full-width xen kẽ nội dung ngắn. |
| **11. Tài khoản, Chính sách & Liên hệ** | Form đăng nhập/đăng ký (hỗ trợ đăng nhập MXH), trang văn bản sạch cho bộ chính sách, form liên hệ & danh sách tuyển dụng. |

---

## 5. Thống Kê Chuyển Đổi Giao Diện Mobile (Responsive UX)

| Khu vực | Desktop (`1440px`) | Mobile (`390px`) |
| :--- | :--- | :--- |
| **Header** | 5 menu trái + Logo giữa + 6 icon phải | **Hamburger trái + Logo giữa + 2 icon phải** (Giỏ hàng, Tìm kiếm); các mục còn lại gom vào Drawer trượt |
| **Lưới sản phẩm** | 5 cột (chuyển được sang 4 cột) | **2 cột** đều nhau (~`178px`/thẻ), tối ưu khoảng nhìn |
| **Bộ lọc danh mục** | Drawer toàn màn hình | Drawer dọc gọn gàng, nút `Đặt lại` / `Áp dụng` ghim dưới đáy |
| **Thư viện ảnh PDP** | Thumbnail xếp **dọc bên trái** ảnh lớn | Thumbnail chuyển xếp **ngang bên dưới** ảnh lớn, vuốt chạm mượt |
| **Nút mua hàng PDP** | Đặt trong cột phải thông tin | Bổ sung **Sticky Bottom CTA Bar** cố định sát đáy màn hình (cao `44px`) chia đôi 2 nút `Thêm vào giỏ` & `Mua ngay` |

---

## 6. Đánh Giá Chuyên Môn: Điểm Nên Giữ & Điểm Nên Nâng Cấp Cho Rocky

> [!TIP]
> Khi dựng mới cho **Rocky**, chuyên viên web có thể sao chép toàn bộ cấu trúc bố cục & trải nghiệm tốt của OLV, đồng thời khắc phục một vài hạn chế nhỏ để web Rocky hiện đại và bán hàng tốt hơn.

### Những điểm mạnh UX/UI của OLV nên GIỮ NGUYÊN
1. **Chọn size nhanh ngay khi hover Product Card** (rút ngắn thao tác mua hàng cho khách quen).
2. **Smart Sticky Header** (thoáng mắt khi xem ảnh, tiện chuyển mục khi kéo lên).
3. **Nút Floating Liên hệ gom gọn 3 kênh** (không bị rác màn hình bởi quá nhiều icon Zalo/Mess/Call rời rạc).
4. **Kiểm tra tồn kho tại cửa hàng + Thước đo độ vừa vặn** trên PDP (tăng độ tin cậy, giảm hoàn đơn).
5. **Thanh Sticky CTA Bar ở đáy màn hình Mobile** (tăng mạnh tỷ lệ bấm mua trên điện thoại).
6. **Không bắn Popup quảng cáo ngay khi mới vào web** (giảm tỷ lệ thoát trang tức thì).

### Những điểm đề xuất NÂNG CẤP TỐT HƠN cho Rocky
1. **Thêm Breadcrumb ở Trang Danh mục & PDP:** OLV hiện đang bỏ qua Breadcrumb; thêm dòng điều hướng nhỏ (`Trang chủ > Danh mục > Tên SP`) sẽ rất tốt cho cả trải nghiệm quay lại và chuẩn SEO Google.
2. **Đổi ảnh thứ 2 khi hover Product Card:** Kết hợp hiển thị ảnh góc mặc khác (ví dụ ảnh mẫu đứng/ảnh cận vải) cùng dải chọn size nhanh sẽ tăng hứng thú xem sản phẩm.
3. **Bổ sung Side Cart Drawer (Giỏ hàng trượt cạnh phải):** Ngoài Toast thông báo, bấm icon Giỏ hàng hoặc `Thêm vào giỏ` có thể mở ngăn kéo giỏ hàng nhanh (có sẵn Freeship bar + nút Thanh toán) để khách đỡ phải load sang trang `/cart` mới.
4. **Công nghệ xây dựng hiện đại:** OLV đang dùng nền tảng Haravan với Bootstrap 3 (khá cũ); với Rocky, chuyên viên web nên triển khai trên công nghệ mới hơn (như Shopify / Haravan theme mới / Next.js + Tailwind CSS / WooCommerce tối ưu tốc độ) để điểm tốc độ tải trang (Core Web Vitals) cao hơn.

---

## 7. Checklist Các Mục Cần Bạn Xác Nhận Trước Khi Chốt Bản Final

Để tôi hoàn thiện **Tài liệu Yêu cầu Thiết kế & Kỹ thuật bản Final (UI/UX Spec)** dễ hiểu và sát thực tế nhất cho chuyên viên làm web Rocky, bạn vui lòng xem qua bản thống kê trên và xác nhận các điểm sau:

1. **Sản phẩm & Phong cách thương hiệu Rocky:** Rocky kinh doanh ngành hàng gì (thời trang nam/nữ/unisex, streetwear, đồ thể thao, giày dép, phụ kiện hay ngành hàng khác)? Tỷ lệ ảnh sản phẩm mong muốn vẫn là dọc `3:4` (hợp thời trang) hay vuông `1:1`?
2. **Màu sắc & Nhận diện (Branding):** Bạn đã có màu chủ đạo & font chữ của Rocky chưa (để thay cho tông Hồng Pastel của OLV), hay muốn giữ bố cục sạch nền trắng rồi chuyên viên tự phối theo bộ nhận diện Rocky?
3. **Danh mục & Số lượng mẫu trang:** Trong **11 mẫu trang** thống kê ở trên, Rocky có cần đủ hết không (ví dụ: có hệ thống cửa hàng vật lý để làm trang *Hệ thống cửa hàng* & tính năng *Kiểm tra tồn kho cửa hàng* không? Có chương trình *Tích điểm thành viên* và *Chỉnh sửa số đo* không?)?
4. **Các đề xuất nâng cấp (Mục 6):** Bạn muốn áp dụng những nâng cấp nào cho Rocky (thêm Breadcrumb, hover đổi ảnh thứ 2, dùng Cart Drawer trượt nhanh, tích hợp mã giảm giá ở giỏ hàng...)?
5. **Nền tảng kỹ thuật dự kiến:** Chuyên viên làm web của bạn sẽ dựng trên nền tảng nào (**Haravan, Sapo, Shopify, WordPress/WooCommerce** hay **code riêng**) để tôi viết mô tả kỹ thuật khớp đúng ngôn ngữ của đội ngũ thực hiện?
