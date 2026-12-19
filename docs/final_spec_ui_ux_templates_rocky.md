# TÀI LIỆU ĐẶC TẢ GIAO DIỆN (UI/UX) & BỘ TEMPLATES WEBSITE ROCKY (BẢN FINAL)

> [!NOTE]
> **Mục đích tài liệu:** Tài liệu yêu cầu thiết kế giao diện (UI), trải nghiệm người dùng (UX) và chức năng chuẩn hóa dành cho **UI/UX Designer** và **Web Developer** triển khai website thương mại điện tử cho thương hiệu **Rocky**.
> **Website tham chiếu:** [olv.vn](https://www.olv.vn/) (đã được chuẩn hóa cấu trúc template và tích hợp thêm các nâng cấp về UX, SEO và tốc độ tải trang).

---

## 1. Tổng Quan Dự Án & Kiến Trúc Hệ Thống

### 1.1. Triết lý UX/UI chủ đạo
- **Editorial sạch sẽ, tôn vinh sản phẩm:** Nền trang trắng tinh gọn kết hợp dải màu nhận diện dịu nhẹ ở Header/Toolbar/Footer giúp hình ảnh sản phẩm nổi bật tối đa.
- **Tối ưu chuyển đổi không gián đoạn (Frictionless Shopping):** Không bắn popup quảng cáo khi mới vào trang; hỗ trợ chọn size nhanh ngay trên danh sách sản phẩm; thanh mua hàng cố định ở đáy màn hình trên Mobile.
- **Mobile-First & Responsive mượt mà:** Mọi tương tác (lọc sản phẩm, xem ảnh, chọn size, thanh toán) đều tối ưu cho thao tác một tay trên điện thoại (`390px`) bên cạnh màn hình rộng Desktop (`1440px`).

### 1.2. Sơ đồ kiến trúc trang (Sitemap)

```mermaid
flowchart TD
    Home["01. Trang chủ (Homepage)"]
    Home --> Nav["Thanh điều hướng & Mega-menu"]
    Home --> Search["04. Search Drawer (Instant Search)"]
    Nav --> Col["02. Trang Danh mục (Collection)"]
    Nav --> Sale["07. Trang Khuyến mãi"]
    Nav --> Lookbook["06. Trang Bộ sưu tập / Lookbook"]
    Nav --> About["09. Trang Giới thiệu Rocky"]
    Nav --> Stores["08. Hệ thống cửa hàng (Tùy chọn)"]
    Col --> PDP["03. Chi tiết sản phẩm (PDP)"]
    Search --> PDP
    Lookbook --> PDP
    PDP --> Cart["05. Giỏ hàng (Cart Drawer + /cart)"]
    Cart --> Checkout["Thanh toán (Checkout)"]
    Home --> Account["10. Tài khoản & Thành viên"]
    Home --> Policies["11. Chính sách / Liên hệ / Tuyển dụng"]
```

### 1.3. Danh mục 11 Page Templates & Phân loại triển khai

| Mã | Tên Mẫu Trang (Template) | Mức độ | Ghi chú bàn giao cho chuyên viên web |
| :---: | :--- | :---: | :--- |
| **T01** | Trang chủ (Homepage — 6 Sections) | **Bắt buộc** | Mọi khối đều cấu hình động được trong trang Quản trị (Admin/CMS). |
| **T02** | Trang Danh mục / Bộ sưu tập (`Collection`) | **Bắt buộc** | Dùng chung cho tất cả danh mục, hàng mới về, hàng giảm giá. |
| **T03** | Trang Chi tiết Sản phẩm (`PDP`) | **Bắt buộc** | Tích hợp đầy đủ biến thể, bảng size, tab nội dung, đánh giá, gợi ý. |
| **T04** | Tìm kiếm (`Search Drawer` + Trang kết quả) | **Bắt buộc** | Gợi ý tức thì khi gõ + trang xem toàn bộ kết quả. |
| **T05** | Giỏ hàng (`Cart Drawer` + Trang `/cart`) | **Bắt buộc** | Kết hợp giỏ hàng trượt nhanh và trang giỏ hàng đầy đủ 2 cột. |
| **T06** | Bộ sưu tập / Lookbook | **Bắt buộc** | Trình bày ảnh editorial theo chiến dịch kèm dải sản phẩm mua ngay. |
| **T07** | Trang Khuyến mãi (`Sale Hub`) | **Bắt buộc** | Gom các banner chương trình ưu đãi đang diễn ra. |
| **T08** | Hệ thống cửa hàng (`Store Locator`) | **Tùy chọn** | Bật nếu Rocky có cửa hàng vật lý (nên nhúng thêm Google Maps). |
| **T09** | Giới thiệu thương hiệu (`About Us`) | **Bắt buộc** | Dạng Landing page ảnh lớn kể chuyện thương hiệu. |
| **T10** | Tài khoản khách hàng (`Account`) | **Bắt buộc** | Đăng nhập/Đăng ký (Email + MXH), lịch sử đơn hàng, sổ địa chỉ, Wishlist. |
| **T11** | Trang nội dung văn bản (`Policy / Contact / Blog`) | **Bắt buộc** | Dùng chung 1 layout chuẩn sạch cho 8 trang chính sách, Liên hệ, Tuyển dụng. |

---

## 2. Hệ Thống Thiết Kế (Design System & Design Tokens)

> [!IMPORTANT]
> **Lưu ý cho UI Designer & Frontend Developer:** Toàn bộ màu sắc và font chữ phải được khai báo qua **CSS Variables / Design Tokens** để dễ dàng áp đúng bộ nhận diện thương hiệu **Rocky** (Brand Guideline) mà không phải sửa từng thành phần rời rạc.

### 2.1. Bảng Biến Màu (Color Tokens)

| Token | Vai trò giao diện | Tham chiếu OLV | Quy tắc áp dụng cho Rocky |
| :--- | :--- | :--- | :--- |
| `--bg-page` | Nền chính toàn bộ website | `#FFFFFF` | Giữ trắng `#FFFFFF` để tôn ảnh sản phẩm. |
| `--bg-subtle` | Nền khối phụ, box voucher, bảng thông số | `#F9FAFB` | Xám cực nhạt tạo độ tách lớp nhẹ. |
| `--brand-surface` | Nền Header, Footer, Thanh Toolbar Danh mục | `#FFD5EC` (Hồng pastel) | Thay bằng **màu nền nhận diện dịu (Soft Brand Color)** hoặc màu trung tính cao cấp của Rocky. |
| `--brand-primary` | Màu nhấn tiêu đề H2, link nhấn, viền active, progress bar | `#E91E78` (Hồng sen) | Thay bằng **màu chủ đạo thương hiệu Rocky** (đảm bảo độ tương phản WCAG AA trên nền trắng). |
| `--price-sale` | Màu hiển thị giá giảm & badge `% Sale` | `#D92027` / `#EC2474` | Tông đỏ/cam đậm hoặc màu nhấn nổi bật, dễ nhận diện khuyến mãi. |
| `--text-primary` | Chữ chính (tiêu đề, tên SP, giá gốc không sale) | `#111827` | Đen than sâu, tránh đen tuyệt đối `#000` gây gắt mắt. |
| `--text-secondary` | Chữ phụ, mô tả ngắn, giá gốc gạch ngang | `#6B7280` / `#777777` | Xám trung tính. |
| `--cta-dark` | Nút bấm mạnh (`Thanh toán`, `Mua ngay`, size đang chọn) | `#111827` | Đen than hoặc màu đậm chủ đạo Rocky, chữ trắng `#FFFFFF`. |
| `--border-default` | Viền thẻ, ô input, đường kẻ phân cách | `#E5E7EB` | Xám mảnh `1px`. |

### 2.2. Hệ thống Chữ (Typography Scale)

- **Font Tiêu đề & UI (`--font-heading`):** `Montserrat` (hoặc font không chân thương hiệu Rocky, hỗ trợ đủ dấu Tiếng Việt). Dùng chữ in hoa (`uppercase`), độ dày `600–700`, `letter-spacing: 0.03em–0.05em`.
- **Font Nội dung (`--font-body`):** `Open Sans` (hoặc `Inter` / `Be Vietnam Pro`). Dùng độ dày `400–500`, `line-height: 1.5–1.6`.
- **Font Điểm nhấn (`--font-editorial` — Tùy chọn):** `Playfair Display` (dùng cho tiêu đề Lookbook/Editorial nếu phong cách Rocky mang hơi hướng thời trang tinh tế).

| Cấp độ chữ | Desktop (`1440px`) | Mobile (`390px`) | Kiểu chữ |
| :--- | :---: | :---: | :--- |
| **H1 (Tiêu đề trang / Tên SP PDP)** | `24px – 28px` | `20px – 22px` | Bold (`700`), Uppercase |
| **H2 (Tiêu đề khối Trang chủ)** | `20px – 24px` | `18px – 20px` | Bold (`700`), Uppercase, màu `--brand-primary` |
| **H3 (Tên SP trên Product Card)** | `14px` | `13px` | Medium (`500`), giới hạn 1 dòng (`ellipsis`) |
| **Giá sản phẩm (Card / PDP)** | `14px` / `22px` | `13px` / `20px` | Bold (`700`) |
| **Body text (Mô tả, Chính sách)** | `14px – 15px` | `14px` | Regular (`400`) |
| **Menu & Nút bấm (Button/Nav)** | `13px – 14px` | `13px` | SemiBold (`600`), Uppercase |
| **Nhãn nhỏ (Badge, Tag, Caption)** | `11px – 12px` | `11px` | SemiBold (`600`) |

### 2.3. Lưới, Khoảng cách, Hình khối & Quy chuẩn Ảnh

- **Breakpoints:**
  - Desktop rộng: `≥ 1280px` (Container nội dung tối đa `1360px–1440px`, lề 2 bên `24px–40px`).
  - Tablet: `768px – 1279px` (Lưới sản phẩm 3–4 cột).
  - Mobile: `< 768px` (Lề 2 bên `12px–16px`, lưới sản phẩm cố định **2 cột**, khoảng cách giữa 2 cột `10px–12px`).
- **Bo góc (Border-radius):** `4px–8px` cho thẻ ảnh, nút bấm, ô nhập liệu, thanh toolbar; `9999px` (pill/tròn) cho swatch màu, nút floating, icon mạng xã hội và nút pill chọn size nhanh.
- **Iconography:** Sử dụng duy nhất 1 bộ icon **nét mảnh (Line/Outline SVG, `stroke-width: 1.5px`)** đồng bộ toàn site (ví dụ: `Lucide Icons` hoặc `Heroicons`).

#### Quy chuẩn kích thước Ảnh đầu vào (Media Asset Guidelines)
Chuyên viên web cần cài đặt CSS `aspect-ratio` + `object-fit: cover` theo đúng tỷ lệ dưới đây để ảnh không bao giờ bị méo hay nhảy bố cục (CLS):

| Vị trí ảnh | Tỷ lệ chuẩn | Kích thước khuyến nghị (px) | Định dạng tối ưu |
| :--- | :---: | :---: | :---: |
| **Hero Banner Desktop** | `~2.3 : 1` | `1920 × 830` | WebP / JPG |
| **Hero Banner Mobile** | `3 : 4` (hoặc `4 : 5`) | `900 × 1200` | WebP / JPG |
| **Split Banner 50/50** | `~4 : 5` | `960 × 1200` | WebP / JPG |
| **Ảnh Sản phẩm & Lookbook** | **`3 : 4`** *(đổi `1:1` nếu Rocky bán đồ phụ kiện/giày)* | `1200 × 1600` | WebP / JPG |
| **Khung sự kiện đè ảnh SP** | `3 : 4` | `1200 × 1600` | PNG trong suốt |
| **Ảnh đại diện màu (Swatch)** | `1 : 1` | `64 × 64` | WebP / JPG |

---

## 3. Đặc Tả Khung Toàn Cục (Global Layout Specs)

### 3.1. Announcement Bar (Thanh thông báo trên đỉnh)
- **Vị trí & Kích thước:** Trên cùng màn hình, cao `36px`, nền trắng `#FFFFFF`, chữ in hoa căn giữa màu `--brand-primary`.
- **Chức năng:** Slider chạy ngang tự động (3–4 giây/lượt) có mũi tên `<` `>` 2 bên. Cho phép Admin thêm/sửa danh sách câu thông báo (mặc định 3 USP: *Miễn phí vận chuyển*, *Tích điểm thành viên*, *Đổi/trả trong 15 ngày*).

### 3.2. Header & Mega-Menu
- **Chiều cao tổng (gồm Topbar + Nav):** `~110px` trên Desktop, `~90px` trên Mobile. Nền `--brand-surface`.
- **Hành vi Smart Sticky (Bắt buộc):**
  - Khi người dùng cuộn xuống (`scrollDown` vượt qua `120px`): trượt ẩn Header lên trên mượt mà (`transform: translateY(-100%)`).
  - Khi người dùng cuộn ngược lên (`scrollUp`): hiện lại ngay Header ghim cố định đỉnh trang (`position: fixed; top: 0; z-index: 100`).
- **Bố cục Desktop (3 vùng cân đối):**
  - **Vùng Trái — 5 Mục Menu Cấp 1 kèm 3 Kiểu Mega-menu Full-width:**
    1. `SALE` *(Mega-menu Kiểu A — Text + Banner)*: Nền trắng; cột trái liệt kê link các chương trình sale + `Xem tất cả`; bên phải là 3 banner dọc tỷ lệ `3:4`.
    2. `BỘ SƯU TẬP` *(Mega-menu Kiểu B — Text + Poster)*: Nền trắng; cột trái liệt kê 5 BST mới nhất; bên phải là dải thẻ poster dọc của từng BST.
    3. `SẢN PHẨM` *(Mega-menu Kiểu C — Danh mục đa cột)*: Nền trắng; chia tối đa **6–8 cột text thuần** theo nhóm hàng của Rocky (không dùng ảnh để khách quét mắt tìm sản phẩm tức thì).
    4. `VỀ ROCKY` *(Panel giới thiệu)*: Nền `--brand-surface` + mô tả ngắn + nút outline `Khám phá ngay`.
    5. `CHIẾN DỊCH / QUÀ TẶNG` *(Panel nổi bật theo mùa)*: Bật/tắt linh hoạt theo sự kiện (Tết, Noel, Sinh nhật...).
  - **Vùng Giữa:** Logo Rocky căn giữa (click quay về Trang chủ).
  - **Vùng Phải (6 Icon nét mảnh):** `Tài khoản`, `Giỏ hàng` (có chấm tròn đếm số lượng cập nhật real-time), `Yêu thích (Wishlist)`, `Tìm kiếm`, vạch ngăn dọc `1px`, `Liên hệ`, `Hệ thống cửa hàng`.
- **Bố cục Mobile (`< 768px`):**
  - Trái: Icon **Hamburger** mở Menu Drawer trượt ngang chứa toàn bộ danh mục dạng Accordion (bấm dấu `+`/`>` để xổ cấp con) cùng các link Tài khoản, Yêu thích, Liên hệ, Cửa hàng.
  - Giữa: Logo Rocky.
  - Phải: 2 icon quan trọng nhất là **Tìm kiếm** và **Giỏ hàng** (kèm badge đếm số).

### 3.3. Footer & Floating Contact Widget
- **Footer Desktop (4 cột, nền `--brand-surface`, cao ~`330px–360px`):**
  - **Cột 1 (`VỀ ROCKY`):** Giới thiệu, Sản phẩm, Tuyển dụng, Hệ thống cửa hàng.
  - **Cột 2 (`CHÍNH SÁCH`):** Danh sách link tới tối đa 8 trang chính sách (Đổi trả, Giao hàng, Thanh toán, Giá, Điều khoản, Bảo mật, Thành viên, Dịch vụ hỗ trợ).
  - **Cột 3 (`LIÊN HỆ & MẠNG XÃ HỘI`):** Địa chỉ, Hotline (bấm gọi trực tiếp `tel:`), Email (`mailto:`) + 3 nút tròn icon Facebook, Instagram, TikTok.
  - **Cột 4 (`ĐĂNG KÝ NHẬN TIN & TIN CẬY`):** Ô nhập Email + nút solid `GỬI` (có thông báo xác nhận thành công/lỗi định dạng email), Logo chứng nhận Bộ Công Thương, dải icon Phương thức thanh toán (`VISA`, `MasterCard`, `JCB`, `MoMo`, `COD`).
  - *Trên Mobile:* 4 cột xếp dọc, Cột 1 & 2 nên làm dạng Accordion đóng/mở gọn gàng để Footer không bị quá dài.
- **Floating Contact Button (Góc dưới phải màn hình):**
  - 1 nút tròn trắng duy nhất có bóng đổ nhẹ (`48×48px`). Bấm vào bung dọc 3 nút hành động: `Gọi ngay`, `Chat Zalo`, `Hệ thống cửa hàng`.
  - *Quy tắc Mobile:* Đặt cao hơn thanh Sticky CTA Bar ở trang PDP (`bottom: 72px`) để không đè lên nút `Mua ngay`.
- **Popup mở đầu trang:** **Tắt mặc định** để đảm bảo trải nghiệm vào trang nhanh, sạch.

---

## 4. Đặc Tả Chi Tiết Component Cốt Lõi & 11 Mẫu Trang

### 4.1. Component Cốt Lõi: Thẻ Sản Phẩm (`Product Card`)

Được tái sử dụng ở Trang chủ, Danh mục, Tìm kiếm và các dải Gợi ý sản phẩm.

```text
+-----------------------------------+
| [-30%]                       [♡]  |  <- Badges góc trên trái & nút Wishlist trên phải
|                                   |
|         ẢNH SẢN PHẨM (3:4)        |  <- Hover Desktop: đổi sang ảnh góc 2 (nâng cấp)
|      (Hỗ trợ phủ khung PNG)       |
|                                   |
|  [ S ]  [ M ]  [ L ]  [ XL ]      |  <- Hover Desktop: trượt lên thanh chọn size nhanh
+-----------------------------------+
| Tên sản phẩm tối đa 1 dòng...     |  <- text-overflow: ellipsis
| 450,000₫   650,000₫               |  <- Giá sale nổi bật + giá gốc gạch ngang xám
| (●) (○) (○) +2                    |  <- Color Swatches tròn (bấm đổi ảnh theo màu)
| [     THÊM VÀO GIỎ HÀNG     ]     |  <- Hiện thêm khi hover trên trang Danh mục
+-----------------------------------+
```

- **Quy tắc tương tác chi tiết:**
  1. **Trạng thái Hover (Desktop):**
     - Ảnh mượt mà chuyển sang **ảnh sản phẩm số 2** (nâng cấp so với OLV) để khách xem thêm góc dáng/chi tiết.
     - Trượt lên thanh pill chọn size nhanh ở cạnh dưới ảnh. Size nào hết hàng hiển thị mờ và gạch chéo (disabled). Click trực tiếp vào 1 size còn hàng sẽ **thêm ngay sản phẩm đó vào giỏ** mà không cần mở trang chi tiết.
     - Viền thẻ sáng lên bằng màu `--brand-primary`.
  2. **Color Swatches:** Hiển thị tối đa 4–5 chấm màu dạng ảnh tròn nhỏ (`20×20px`). Nếu nhiều màu hơn thì hiện nhãn `+N`. Khi bấm vào chấm màu khác, ảnh sản phẩm trên thẻ lập tức đổi sang ảnh tương ứng với màu đó.
  3. **Khung chiến dịch (Campaign Overlay):** Admin có thể gắn tag cho sản phẩm để tự động phủ lớp ảnh khung PNG sự kiện (Sale Sinh nhật, Black Friday, Tết...) lên viền ngoài ảnh sản phẩm.
  4. **Trên Mobile (không có hover):** Ẩn thanh chọn size hover để tránh che ảnh; người dùng chạm trực tiếp vào thẻ để mở trang Chi tiết sản phẩm (PDP).

---

### 4.2. Template 01 — Trang Chủ (`Homepage` — Đã chốt bố cục 7 phần cho Rocky)

Bao gồm **6 khối nội dung chính + Phần 7 Thông tin (Footer)** xếp nối tiếp từ trên xuống dưới. Toàn bộ ảnh, tiêu đề, đường dẫn và bộ sưu tập nguồn phải điều chỉnh được trong Admin:

1. **Phần 1 — Ảnh bìa (Hero Banner Slider):**
   - Full-width (`100%`), hỗ trợ nhiều slide (tự động chuyển sau 5s, hỗ trợ kéo vuốt trên Mobile).
   - Ảnh Desktop (ngang) và Ảnh Mobile (dọc) tải **riêng biệt** (responsive `<picture>`).
   - Góc dưới trái có nút pill `Khám phá ngay →`; đáy giữa có thanh indicator gạch ngang mảnh.
2. **Phần 2 — New Arrival (Hàng mới về — Tự động chạy ngang):**
   - Bọc trong Container có lề 2 bên. Hàng tiêu đề gồm H2 bên trái (`NEW ARRIVAL`) và link `Xem tất cả →` bên phải.
   - Carousel **tự động chạy trượt ngang mượt mà** (hiển thị **5 SP/hàng trên Desktop**, **2 SP trên Mobile**, có nút `<` `>` chuyển thủ công và **tự tạm dừng khi khách di chuột hoặc chạm tay** để xem/chọn size).
3. **Phần 3 — Banner Khuyến mãi hoặc Hình ảnh BST mới:**
   - Full-width chia **2 cột bằng nhau 50/50 trên Desktop** (xếp dọc **1 cột trên Mobile**), hoặc linh hoạt chuyển thành 1 banner ngang lớn tùy chiến dịch.
   - Đặt nổi bật **Chương trình khuyến mãi** và/hoặc **Hình ảnh BST mới**, phủ tiêu đề + nút `Xem chi tiết`.
4. **Phần 4 — Các Bộ Sưu Tập Rocky đang có (Collection Showcase):**
   - Dải thẻ poster dọc tỷ lệ `3:4` giới thiệu lần lượt các Bộ sưu tập của Rocky, kết thúc bằng 1 thẻ điều hướng `Tất cả Bộ sưu tập →`.
5. **Phần 5 — Sản phẩm Best Seller (Bán chạy nhất — Tự động chạy ngang):**
   - Đồng bộ hoàn toàn cấu trúc thẻ sản phẩm và hiệu ứng **tự động chạy trượt ngang** (tự tạm dừng khi di chuột/chạm tay) giống Phần 2 New Arrival (**5 SP Desktop / 2 SP Mobile**).
6. **Phần 6 — Feedback Khách hàng & Ảnh KOL/KOC chụp Daily (Tự động chạy ngang):**
   - Dải ảnh dọc `3:4` bo góc nhẹ **tự động chạy trượt ngang** liên tục (tự tạm dừng khi di chuột/chạm tay, hiển thị **5 ảnh Desktop / 2 ảnh Mobile**), kèm **thanh progress bar** chạy phía dưới.
   - Bấm vào từng ảnh dẫn thẳng tới sản phẩm mẫu đang mặc (Shop the Look).
7. **Phần 7 — Phần Thông tin (Footer):**
   - Cấu trúc 4 cột như đặc tả ở Mục 3.3 (Về Rocky, Chính sách, Liên hệ & MXH, Đăng ký nhận tin + Bộ Công Thương + Phương thức thanh toán) kèm nút Liên hệ nổi góc dưới phải.

---

### 4.3. Template 02 — Trang Danh Mục Sản Phẩm (`Collection Page`)

- **Đầu trang:**
  - **Breadcrumb chuẩn SEO (Nâng cấp cho Rocky):** `Trang chủ / Sản phẩm / [Tên danh mục]` cỡ nhỏ `12px`, màu xám nhạt.
  - Tiêu đề danh mục `H1` in hoa đậm căn trái.
  - **Thanh Toolbar ngang (nền `--brand-surface`, bo góc `6px`, padding `12px 16px`):**
    - Trái: Hiển thị tổng số lượng sản phẩm khớp bộ lọc (ví dụ `TẤT CẢ (133)`).
    - Phải: Nút mở bộ lọc `Filter` (kèm số lượng bộ lọc đang áp dụng), Dropdown `Sắp xếp theo`, và **2 nút icon chuyển đổi chế độ xem lưới** (5 cột mặc định / 4 cột trên Desktop; ẩn trên Mobile vì Mobile cố định 2 cột).
- **Ngăn kéo Bộ lọc (`Filter Drawer`):**
  - Mở trượt mượt (Drawer toàn màn hình hoặc trượt phải rộng `380px–420px` trên Desktop, `100%` trên Mobile).
  - Chia **4 nhóm đóng/mở (Accordion)** có thể tùy chỉnh thuộc tính theo ngành hàng Rocky:
    1. `Danh mục sản phẩm` (Checkbox nhiều lựa chọn)
    2. `Kích cỡ / Size` (Dạng nút ô vuông dễ chạm)
    3. `Màu sắc` (Chấm màu kèm tên màu)
    4. `Mức giá` (Các mốc giá cài sẵn theo phân khúc của Rocky + thanh trượt tùy chọn)
  - Cố định đáy Drawer 2 nút: `Đặt lại` (outline) và `Áp dụng` (solid `--cta-dark`).
  - Hỗ trợ đồng bộ tham số lên URL (ví dụ `?size=M&sort=price-asc`) để khách copy link gửi bạn bè hoặc bấm Back không mất bộ lọc.
- **Tùy chọn Sắp xếp (`Sort` — 5 tiêu chí):** Mới nhất, Bán chạy nhất, Giá từ thấp đến cao, Giá từ cao đến thấp, Sản phẩm còn hàng.
- **Tải dữ liệu & Trạng thái:**
  - Hiển thị **24 sản phẩm/lần**, sử dụng **Infinite Scroll** tự động nạp trang tiếp theo bằng AJAX (kèm hiệu ứng Skeleton loading mượt mà; khuyến nghị thêm nút `Xem thêm` làm fallback hoặc nút giữ lại Footer dễ tiếp cận).
  - Nếu lọc không có kết quả: hiển thị trạng thái trống (Empty State) kèm nút `Xóa bộ lọc`.

---

### 4.4. Template 03 — Trang Chi Tiết Sản Phẩm (`Product Detail Page - PDP`)

#### A. Khu vực phía trên (Above the Fold — 2 cột 50/50 trên Desktop, 1 cột trên Mobile)

- **Breadcrumb (Nâng cấp):** `Trang chủ / [Danh mục] / [Tên sản phẩm]`.
- **Cột Trái — Thư viện Ảnh Sản Phẩm:**
  - **Desktop:** Cột thumbnail nhỏ xếp **dọc bên trái** (hiển thị 4–5 ảnh, có cuộn nếu nhiều hơn) + Ảnh lớn chính bên phải (tỷ lệ `3:4`).
  - **Mobile:** Ảnh lớn trượt ngang (swipe) + Dải thumbnail xếp **ngang bên dưới**.
  - **Tương tác Zoom & Lightbox:** Hover trên Desktop kích hoạt kính lúp soi chất liệu; Click vào ảnh mở **Lightbox toàn màn hình** hỗ trợ pinch-to-zoom trên điện thoại. Hỗ trợ thêm 1 video ngắn ở vị trí ảnh thứ 2 (tùy chọn).
- **Cột Phải — Hộp Thông Tin Mua Hàng (theo đúng thứ tự từ trên xuống):**
  1. **Tên sản phẩm (`H1`):** In hoa đậm + Mã SKU nhỏ bên dưới/bên cạnh.
  2. **Đánh giá & Lượt bán:** Số sao trung bình + `(X đánh giá) | Đã bán Y` (click vào cuộn xuống khu vực đánh giá).
  3. **Giá sản phẩm:** Giá bán hiện tại nổi bật + Giá gốc gạch ngang + Badge `% tiết kiệm`.
  4. **Box điểm thưởng (Tùy chọn):** Hiển thị gọn trong box nền `--bg-subtle` (ví dụ: *Nhận X điểm thành viên khi mua sản phẩm này*).
  5. **Bộ chọn Kích cỡ (Size Selector):** Các nút chữ nhật bo góc `4px`; chọn chuyển nền `--cta-dark` chữ trắng; size hết hàng làm mờ gạch chéo. Ngay cạnh tiêu đề là link `Hướng dẫn chọn size` mở **Popup Lightbox bảng thông số đo**.
  6. **Bộ chọn Màu sắc (Color Swatch):** Dạng ảnh tròn nhỏ, chọn màu sẽ tự động đồng bộ chuyển sang bộ ảnh của màu đó.
  7. **Chọn số lượng:** Bộ đếm `- [1] +` (giới hạn không vượt quá tồn kho thực tế).
  8. **Banner Ưu đãi / Combo mini (Tùy chọn):** Dải thông báo nhỏ ngay trên nút mua (ví dụ combo quà tặng, mua 2 giảm thêm).
  9. **Cặp nút CTA ngang hàng:**
     - `THÊM VÀO GIỎ` (Outline hoặc màu thương hiệu) và `MUA NGAY` (Solid `--cta-dark`, dẫn thẳng tới trang Checkout).
     - **Validation rõ ràng:** Nếu khách bấm mua khi chưa chọn size -> báo dòng chữ đỏ ngay dưới mục Kích cỡ (`"Vui lòng chọn kích cỡ"`) và rung nhẹ vùng chọn size. Nếu hết hàng -> khóa nút thành `TẠM HẾT HÀNG`.
  10. **Dải USP ngắn:** 2–3 dòng icon nhỏ cam kết (Freeship, Đổi trả 15 ngày, Kiểm tra hàng).
  11. **Nút `Xem cửa hàng còn sản phẩm` (Module Tùy chọn):** Mở **Modal kiểm tra tồn kho cửa hàng** hiển thị mã SKU theo size/màu đang chọn, bộ lọc theo Tỉnh/Thành phố, trạng thái `Còn hàng / Sắp hết`, địa chỉ, SĐT và giờ mở cửa.

#### B. Khu vực Nội dung Sâu & Gợi ý (Phía dưới)

- **3 Tab ngang (chuyển đổi không tải lại trang):**
  1. `Mô tả sản phẩm`: Chi tiết thiết kế, chất liệu, form dáng, bảng size chi tiết.
  2. `Dịch vụ & Chính sách`: Quy định giao hàng, đổi trả 15 ngày, hỗ trợ sau bán.
  3. `Hướng dẫn bảo quản`: Icon trực quan + lưu ý giặt/phơi/bảo quản.
- **Khối Đánh giá Khách hàng (Reviews + Fit Meter):**
  - Danh sách nhận xét có đính kèm ảnh thực tế từ người mua.
  - **Thước đo độ vừa vặn (Fit Scale):** Thanh 3 mức `Hơi nhỏ` — `Đúng kích thước` — `Hơi rộng` tổng hợp từ khách đã mua giúp giảm tỷ lệ đổi trả.
- **3 Dải Sản phẩm Gợi ý (Carousels — 5 SP Desktop / 2 SP Mobile):**
  1. `Sản phẩm mua cùng` (Phối đồ / Mix & Match)
  2. `Sản phẩm tương tự` (Cùng danh mục / mức giá)
  3. `Sản phẩm bạn đã xem` (Lưu tự động theo trình duyệt khách hàng)

#### C. Thanh Mua Hàng Cố Định Trên Mobile (Sticky Bottom CTA Bar)
- Khi cuộn qua khỏi cặp nút mua hàng trên Mobile, thanh bar cao `52px` (có đệm `safe-area-inset-bottom` cho iPhone) tự động ghim sát đáy màn hình, chứa 2 nút ngang bằng nhau: `THÊM VÀO GIỎ` và `MUA NGAY`.

---

### 4.5. Template 04 — Tìm Kiếm (`Search Drawer`) & Template 05 — Giỏ Hàng (`Cart`)

#### A. Tìm kiếm (`Search Drawer`)
- Click icon Kính lúp trên Header mở **Drawer trượt từ cạnh trái** (rộng ~`420px` trên Desktop, `100%` trên Mobile), tự động focus con trỏ vào ô nhập liệu có đường gạch chân màu `--brand-primary`.
- **Instant Search (Debounce 300ms):** Vừa gõ vừa hiển thị ngay tối đa **8–10 sản phẩm khớp từ khóa** gồm: ảnh thumbnail nhỏ (`3:4`), tên sản phẩm, giá bán + nút `Xem tất cả kết quả (X)` dẫn tới trang kết quả tìm kiếm dùng chung layout với Collection Page.
- Khi chưa gõ chữ: hiển thị **Từ khóa tìm kiếm phổ biến** và các liên kết hỗ trợ nhanh (`Liên hệ`, `Hệ thống cửa hàng`, `Câu hỏi thường gặp`).

#### B. Trải nghiệm Giỏ hàng (Nâng cấp kết hợp OLV + Best Practice)
- **Khi bấm `Thêm vào giỏ`:**
  - Cập nhật tức thì badge số lượng trên Header.
  - **Phương án chuẩn (Khuyến nghị):** Mở **Side Cart Drawer trượt từ cạnh phải** (rộng `420px` Desktop / `100%` Mobile) để khách thấy ngay sản phẩm vừa thêm, thanh tiến trình Freeship, nút tăng/giảm số lượng, nút `Xem giỏ hàng` và nút `THANH TOÁN NGAY`. *(Có thể chuyển sang chế độ chỉ hiện Toast góc trên phải như OLV trong cấu hình nếu muốn).*
- **Trang Giỏ hàng đầy đủ (`/cart` — Bố cục 2 cột trên Desktop):**
  - **Cột Trái (~65%):**
    - **Thanh tiến trình Freeship (Freeship Progress Bar):** Tính động theo tổng đơn (ví dụ: *"Mua thêm 120,000₫ để được Miễn phí vận chuyển"* -> đầy thanh chuyển màu xanh *"Bạn đã được Miễn phí vận chuyển!"*).
    - Banner nhỏ nhắc đăng nhập/đăng ký nhận voucher ưu đãi.
    - Danh sách sản phẩm: ảnh nhỏ, tên, biến thể Màu/Size (nên cho phép đổi nhanh hoặc hiển thị rõ), đơn giá, bộ chọn số lượng `- 1 +`, nút xóa `×`.
  - **Cột Phải (~35% — Sticky `Tóm tắt đơn hàng`):**
    - Tạm tính, ô **Nhập mã giảm giá (Coupon)** & ô **Ghi chú đơn hàng** *(Nâng cấp thêm so với OLV)*.
    - Nhắc số điểm thưởng nhận được (nếu bật tính năng thành viên).
    - Nút solid lớn `TIẾN HÀNH THANH TOÁN →`.
  - **Phần Dưới:** 2 carousel gợi ý mua thêm (`Sản phẩm mua cùng` & `Có thể bạn cũng thích`).

---

### 4.6. Templates 06–11 — Các Trang Bổ Trợ Hệ Thống

- **T06 — Bộ sưu tập / Lookbook (`/collections` hoặc `/pages/bo-suu-tap`):** Trình bày từng bộ sưu tập thành các block xếp dọc gồm: Ảnh banner editorial lớn + Tên & mô tả ngắn BST + Carousel sản phẩm của BST đó + Nút `Xem thêm`.
- **T07 — Trang Khuyến mãi (`/pages/promotions`):** Danh sách banner các chương trình ưu đãi đang hiệu lực, có thể gắn đồng hồ đếm ngược (Countdown) cho Flash Sale.
- **T08 — Hệ thống cửa hàng (`/pages/stores` — Tùy chọn):** Bộ lọc chọn Tỉnh/Thành phố + Danh sách chi nhánh (Tên cửa hàng, Địa chỉ, SĐT, Giờ mở cửa, nút `Chỉ đường Google Maps`).
- **T09 — Về Rocky (`/pages/about`):** Các block nội dung linh hoạt (Ảnh full-width, Ảnh trái – Chữ phải, Giá trị cốt lõi).
- **T10 — Tài khoản (`/account`):** Giao diện 2 tab gọn gàng `Đăng nhập` / `Đăng ký`, hỗ trợ nút đăng nhập nhanh Google / Facebook; bên trong gồm Quản lý đơn hàng, Thông tin cá nhân, Sổ địa chỉ, Danh sách Yêu thích (Wishlist).
- **T11 — Chính sách, Liên hệ & Tuyển dụng:** Khung bài viết 1 cột đọc dễ chịu (`max-width: 820px`, căn giữa), thanh mục lục bên trái cho 8 trang chính sách; trang Liên hệ có Form gửi tin nhắn + thông tin hotline/bản đồ.

---

## 5. Yêu Cầu Kỹ Thuật, Quản Trị (CMS), Hiệu Năng & SEO

Chuyên viên lập trình cần đáp ứng các tiêu chuẩn kỹ thuật sau bất kể triển khai trên **Haravan, Sapo, Shopify, WordPress/WooCommerce** hay **Code riêng (Next.js/Tailwind)**:

1. **Nền tảng Front-end hiện đại:** Không sử dụng framework cũ (như Bootstrap 3 trên OLV). Sử dụng CSS Grid/Flexbox hiện đại (Tailwind CSS hoặc SCSS module gọn nhẹ), JavaScript thuần/modern framework tối ưu dung lượng tải.
2. **Quản trị động 100% không cần sửa code:** Admin Rocky có thể tự thao tác:
   - Bật/tắt và sửa nội dung 3 dòng Announcement Bar.
   - Thay đổi ảnh Desktop & Mobile của Hero Banner, Split Banner, thứ tự các Section trang chủ.
   - Cài đặt ngưỡng tiền để kích hoạt thanh Freeship Progress Bar.
   - Gắn/gỡ khung PNG chiến dịch lên ảnh sản phẩm theo tag hoặc bộ sưu tập.
   - Bật/tắt các module tùy chọn (Tích điểm thành viên, Kiểm tra tồn kho cửa hàng, Banner Combo PDP).
3. **Hiệu năng & Core Web Vitals:**
   - Định dạng ảnh tự động nén sang **WebP/AVIF**, áp dụng `loading="lazy"` cho tất cả ảnh bên dưới màn hình đầu tiên (riêng ảnh Hero đầu tiên dùng `fetchpriority="high"`).
   - Mục tiêu PageSpeed Insights: **LCP < 2.5s**, **CLS < 0.1**, **INP < 200ms**.
4. **SEO & Đo lường chuyển đổi (Tracking):**
   - Đúng cấu trúc thẻ Heading (mỗi trang duy nhất 1 thẻ `<h1>`), đủ `alt` ảnh sản phẩm, có Breadcrumb Schema, Product Schema (giá, tồn kho, đánh giá sao) và Open Graph chia sẻ Facebook/Zalo.
   - Gắn sẵn sự kiện đo lường chuẩn cho **Google Analytics 4 (GA4), Meta Pixel, TikTok Pixel**: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `search`.

---

## 6. Checklist Nghiệm Thu Trước Khi Go-Live (Acceptance Criteria)

Chủ thương hiệu Rocky và chuyên viên làm web cùng kiểm tra chéo danh sách này trước khi nghiệm thu bàn giao:

- [ ] **Hiển thị chuẩn trên 2 khung chính:** Desktop (`1440×900`) và Mobile (`390×844` trên cả Safari iOS và Chrome Android), không vỡ khung hay tràn cuộn ngang.
- [ ] **Header Smart Sticky hoạt động đúng:** Cuộn xuống ẩn mượt, cuộn lên hiện ngay lập tức; Mega-menu không bị che khuất hay nhấp nháy.
- [ ] **Product Card đạt chuẩn:** Đủ ảnh `3:4`, badge giảm giá, nút wishlist, hover đổi ảnh 2 + hiện chọn size nhanh trên Desktop, bấm chấm màu đổi đúng ảnh sản phẩm.
- [ ] **Trang Danh mục:** Đổi lưới 5/4 cột chạy mượt; Filter Drawer lọc đúng kết hợp nhiều điều kiện; Infinite Scroll tải mượt không trùng lặp sản phẩm.
- [ ] **Trang Chi tiết SP (PDP):** Zoom ảnh rõ nét; báo lỗi khi quên chọn size; mở đúng popup Bảng size; hết hàng khóa nút mua; thanh Sticky CTA Mobile hiện rõ và không bị nút Floating Liên hệ đè lên.
- [ ] **Tìm kiếm & Giỏ hàng:** Gõ từ khóa ra kết quả Instant Search dưới 1 giây; thêm/xóa/tăng giảm số lượng trong giỏ tính tổng tiền và thanh tiến trình Freeship chính xác 100%.
- [ ] **Quản trị Admin:** Người không biết code có thể tự đổi banner trang chủ, thông điệp topbar và thêm sản phẩm mới có màu/size thành công.
- [ ] **SEO & Tốc độ:** Đủ Breadcrumb, không lỗi link 404, ảnh nạp nhanh, các sự kiện Pixel/GA4 bắn tín hiệu chính xác.
