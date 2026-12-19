# ROCKY Website Template (UX/UI Reference & Live Demo)

> **Xem Demo Web Trực Tiếp (GitHub Pages):** https://jenie2412.github.io/rocky-website-template/


Bộ mẫu giao diện website thương mại điện tử (E-commerce Templates) dành cho thương hiệu **ROCKY**, tham chiếu từ trải nghiệm UX/UI của `olv.vn` và tích hợp các nâng cấp hiện đại (Breadcrumb chuẩn SEO, hover đổi ảnh góc thứ 2 + chọn nhanh size, Side Cart Drawer, Mobile Sticky CTA Bar, tự động chạy ngang mượt ở Phần 2 – 5 – 6).

## Cấu trúc 7 Phần Trang Chủ (`index.html`)
1. **Ảnh bìa (Hero Banner Slider)** — Full-width, chạy slide tự động, nút `Khám phá ngay`.
2. **New Arrival (Hàng mới về)** — Tự động chạy ngang liên tục (tự tạm dừng khi di chuột/chạm tay), di chuột vào ảnh hiện góc chụp thứ 2 + thanh chọn nhanh Size.
3. **Banner Khuyến mãi / Hình ảnh BST mới** — Bố cục 50/50 (Desktop) / xếp dọc (Mobile).
4. **Các Bộ Sưu Tập Rocky đang có** — Thẻ poster dọc `3:4` kèm thẻ xem tất cả BST.
5. **Sản phẩm Best Seller** — Tự động chạy ngang đồng bộ với New Arrival.
6. **Feedback Khách hàng & Ảnh KOL/KOC chụp Daily** — Tự động chạy ngang kèm thanh progress bar, bấm vào ảnh mở thẳng sản phẩm mẫu mặc.
7. **Phần Thông tin (Footer 4 cột)** — Về Rocky, Chính sách, Liên hệ & MXH, Đăng ký nhận tin + Logo Bộ Công Thương + Phương thức thanh toán + 1 Nút Liên hệ nổi góc dưới phải.

## Bộ Mẫu Trang Trong Repo
| File | Mô tả |
| :--- | :--- |
| `index.html` | Trang chủ 7 phần (Header Smart Sticky + Mega-menu + 3 khối tự chạy ngang) |
| `collections.html` | Trang Danh mục sản phẩm (Toolbar pastel, Filter Drawer 4 nhóm Accordion, Sắp xếp 5 kiểu, chuyển 5/4 cột) |
| `product.html` | Trang Chi tiết sản phẩm PDP (Gallery dọc/ngang, Zoom soi vải, Popup Bảng size, Modal Tồn kho cửa hàng, 3 Tab, Fit Meter, Sticky CTA Mobile) |
| `cart.html` | Trang Giỏ hàng 2 cột (Freeship Progress Bar, Mã giảm giá thử nghiệm `ROCKY10`, Ghi chú đơn hàng) |
| `lookbook.html` | Trang Bộ sưu tập & Chương trình khuyến mãi |
| `pages.html` | Trang phụ hệ thống: Giới thiệu Rocky, Hệ thống cửa hàng, Chính sách, Liên hệ, Tài khoản & Yêu thích |
| `docs/final_spec_ui_ux_templates_rocky.md` | **Tài liệu Đặc tả UX/UI & Templates bản FINAL** bàn giao chuyên viên làm web |
| `docs/thong_ke_ux_ui_templates_olv_cho_rocky.md` | Bản thống kê phân tích UX/UI chi tiết từ `olv.vn` |

## Hướng Dẫn Nhanh Cho Chuyên Viên Làm Web
- **Đổi bộ nhận diện màu & font Rocky:** Mở file `assets/css/styles.css`, chỉ cần thay các biến CSS trong khối `:root` (`--brand-surface`, `--brand-primary`, `--cta-dark`, `--font-heading`, `--font-body`).
- **Thử nhanh 3 bảng màu ngay trên web:** Ở góc dưới bên phải Footer có sẵn 3 chấm đổi màu trực tiếp (*Pastel Blush*, *Warm Sand*, *Minimal Mono*).
- **Chạy local:** Mở trực tiếp `index.html` bằng Live Server hoặc bất kỳ HTTP server tĩnh nào.
