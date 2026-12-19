/* ==========================================================================
   ROCKY DENIM — CORE APP LOGIC (SHELL, AUTO CAROUSEL, CART, SEARCH, VOUCHER)
   ========================================================================== */

(function () {
  const CART_KEY = 'rocky_denim_cart_v2';
  const WISHLIST_KEY = 'rocky_denim_wishlist_v2';
  const RECENT_KEY = 'rocky_denim_recent_v2';
  const THEME_KEY = 'rocky_denim_theme_v2';

  const ICONS = {
    chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    chevronDown: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    user: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',
    bag: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };

  function formatMoney(v) {
    return Number(v || 0).toLocaleString('vi-VN') + '₫';
  }

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
  }
  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateHeaderBadges();
    renderCartDrawer();
  }
  function getWishlist() {
    try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); } catch { return []; }
  }
  function saveWishlist(ids) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
    updateHeaderBadges();
  }

  function addToCart(productId, size, colorName, qty = 1, openDrawer = true) {
    const product = ROCKY_DATA.products.find(p => p.id === productId);
    if (!product) return;
    const chosenSize = size || (product.sizes.find(s => s.inStock)?.label || 'M/28');
    const chosenColor = colorName || product.colors[0].name;
    const colorObj = product.colors.find(c => c.name === chosenColor) || product.colors[0];

    const cart = getCart();
    const existing = cart.find(i => i.id === productId && i.size === chosenSize && i.color === chosenColor);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: productId,
        sku: product.sku,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        size: chosenSize,
        color: chosenColor,
        image: colorObj.img || product.images[0],
        qty
      });
    }
    saveCart(cart);
    if (openDrawer) {
      openCartDrawer();
    } else {
      showToast(product, chosenSize, chosenColor);
    }
  }

  function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart(cart);
    if (typeof window.renderCartPage === 'function') window.renderCartPage();
  }

  function removeCartItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    if (typeof window.renderCartPage === 'function') window.renderCartPage();
  }

  function toggleWishlist(productId) {
    let ids = getWishlist();
    const exists = ids.includes(productId);
    ids = exists ? ids.filter(id => id !== productId) : [...ids, productId];
    saveWishlist(ids);
    document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach(el => {
      el.classList.toggle('active', !exists);
    });
    showSimpleToast(exists ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích');
  }

  function trackRecent(productId) {
    try {
      let list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      list = [productId, ...list.filter(id => id !== productId)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch {}
  }

  function getRecentIds() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
  }

  /* ---- Render Product Card (Hover đổi ảnh góc 2 + Chọn Size nhanh) ---- */
  function renderProductCard(product, options = {}) {
    const wishlist = getWishlist();
    const isWished = wishlist.includes(product.id);
    const mainImg = product.images[0];
    const hoverImg = product.images[1] || product.images[0];

    const badgesHtml = (product.badges || []).map(b => {
      const cls = b.includes('%') ? 'badge-sale' : (b.includes('TOP') || b === 'HOT' || b === 'BEST SELLER' ? 'badge-hot' : 'badge-new');
      return `<span class="badge ${cls}">${b}</span>`;
    }).join('');

    const quickSizesHtml = product.sizes.map(s => `
      <button type="button" class="quick-size-pill" ${!s.inStock ? 'disabled' : ''}
        data-quick-add="${product.id}" data-size="${s.label}" title="Thêm nhanh size ${s.label}">
        ${s.label}
      </button>
    `).join('');

    const swatchesHtml = product.colors.slice(0, 4).map((c, idx) => `
      <button type="button" class="swatch-dot ${idx === 0 ? 'active' : ''}"
        style="background-color:${c.hex}"
        data-swatch-img="${c.img}" data-swatch-color="${c.name}"
        aria-label="Màu ${c.name}" title="${c.name}"></button>
    `).join('') + (product.colors.length > 4 ? `<span class="swatch-more">+${product.colors.length - 4}</span>` : '');

    return `
      <article class="product-card" data-product-id="${product.id}" data-selected-color="${product.colors[0].name}">
        <div class="product-media">
          <a href="product.html?id=${product.id}" aria-label="${product.name}">
            <img src="${mainImg}" alt="${product.name}" class="img-main" loading="lazy" />
            <img src="${hoverImg}" alt="${product.name}" class="img-hover" loading="lazy" />
          </a>
          <div class="card-badges">${badgesHtml}</div>
          <button type="button" class="wishlist-btn ${isWished ? 'active' : ''}" data-id="${product.id}" aria-label="Lưu yêu thích">
            ${ICONS.heart}
          </button>
          <div class="quick-size-bar">${quickSizesHtml}</div>
        </div>
        <div class="product-info">
          <div class="product-sku-line">${product.sku}</div>
          <h3 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <div class="product-prices">
            <span class="price-current ${product.oldPrice ? 'on-sale' : ''}">${formatMoney(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatMoney(product.oldPrice)}</span>` : ''}
          </div>
          <div class="product-swatches">${swatchesHtml}</div>
          ${options.showAddButton ? `<button type="button" class="btn btn-outline card-add-btn" data-quick-add="${product.id}">Thêm vào giỏ hàng</button>` : ''}
        </div>
      </article>
    `;
  }

  /* ---- Auto-Scrolling Horizontal Carousel (Phần 2, 5, 6) ---- */
  function initAutoCarousel(viewportId, options = {}) {
    const viewport = document.getElementById(viewportId);
    if (!viewport) return;
    const track = viewport.querySelector('.auto-carousel-track');
    if (!track) return;

    const originalHTML = track.innerHTML;
    track.innerHTML = originalHTML + originalHTML;

    const speed = options.speed || 0.65;
    let paused = false;
    const progressFill = options.progressId ? document.getElementById(options.progressId) : null;

    function tick() {
      if (!paused) {
        viewport.scrollLeft += speed;
        const half = track.scrollWidth / 2;
        if (viewport.scrollLeft >= half) {
          viewport.scrollLeft -= half;
        }
        if (progressFill && half > 0) {
          const pct = (viewport.scrollLeft / half) * 255;
          progressFill.style.transform = `translateX(${pct}%)`;
        }
      }
      requestAnimationFrame(tick);
    }

    viewport.addEventListener('mouseenter', () => { paused = true; });
    viewport.addEventListener('mouseleave', () => { paused = false; });
    viewport.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    viewport.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 1600); }, { passive: true });

    if (options.prevBtnId) {
      document.getElementById(options.prevBtnId)?.addEventListener('click', () => {
        paused = true;
        viewport.scrollBy({ left: -285, behavior: 'smooth' });
        setTimeout(() => { paused = false; }, 2200);
      });
    }
    if (options.nextBtnId) {
      document.getElementById(options.nextBtnId)?.addEventListener('click', () => {
        paused = true;
        viewport.scrollBy({ left: 285, behavior: 'smooth' });
        setTimeout(() => { paused = false; }, 2200);
      });
    }

    requestAnimationFrame(tick);
  }

  /* ---- Global Header, Mega-Menu, Drawers & Footer ---- */
  function renderGlobalShell() {
    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="site-header-spacer"></div>
        <header class="site-header" id="site-header">
          <div class="announcement-bar">
            <button type="button" class="announcement-btn prev" id="ann-prev" aria-label="Thông báo trước">${ICONS.chevronLeft}</button>
            <div class="announcement-text" id="ann-text">${ROCKY_DATA.announcements[0]}</div>
            <button type="button" class="announcement-btn next" id="ann-next" aria-label="Thông báo sau">${ICONS.chevronRight}</button>
          </div>
          <div class="nav-bar">
            <div class="container nav-inner">
              <div>
                <button type="button" class="icon-btn hamburger-btn" id="open-mobile-menu" aria-label="Mở menu">${ICONS.menu}</button>
                <nav class="nav-left" aria-label="Menu chính">
                  <div class="nav-item">
                    <a href="collections.html?cat=sale" class="nav-link sale-link">SALE ${ICONS.chevronDown}</a>
                    <div class="mega-menu">
                      <div class="container mega-split">
                        <ul class="mega-list">
                          <li><a href="index.html#loyalty-promo" style="color:var(--price-sale);">THE RETURN CLUB — GIẢM 10% KHÁCH CŨ</a></li>
                          <li><a href="collections.html?cat=sale">WEB EXCLUSIVE DEALS</a></li>
                          <li><a href="collections.html?cat=best-seller">TOP BEST SELLERS ƯU ĐÃI</a></li>
                          <li><a href="collections.html?cat=sale" class="view-all-link">Xem toàn bộ ưu đãi →</a></li>
                        </ul>
                        <div class="mega-posters" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
                          <a class="mega-poster-card" href="index.html#loyalty-promo">
                            <img src="assets/images/promo-loyalty.jpg" alt="Giảm 10% khách cũ" /><span>Khách Cũ -10% (ROCKYBACK10)</span>
                          </a>
                          <a class="mega-poster-card" href="collections.html?cat=best-seller">
                            <img src="assets/images/bs-1a.jpg" alt="Wild Flare" /><span>Hero SKU: Wild Flare</span>
                          </a>
                          <a class="mega-poster-card" href="collections.html?cat=new-arrival">
                            <img src="assets/images/na-1a.jpg" alt="Napoleon Noir" /><span>Combo Set Napoleon</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="nav-item">
                    <a href="lookbook.html" class="nav-link">BỘ SƯU TẬP ${ICONS.chevronDown}</a>
                    <div class="mega-menu">
                      <div class="container mega-split">
                        <ul class="mega-list">
                          ${ROCKY_DATA.collections.map(c => `<li><a href="collections.html?col=${c.id}">${c.name} — ${c.season}</a></li>`).join('')}
                          <li><a href="lookbook.html" class="view-all-link">Tất cả Bộ sưu tập →</a></li>
                        </ul>
                        <div class="mega-posters">
                          ${ROCKY_DATA.collections.map(c => `
                            <a class="mega-poster-card" href="collections.html?col=${c.id}">
                              <img src="${c.image}" alt="${c.name}" />
                              <span>${c.name}</span>
                            </a>
                          `).join('')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="nav-item">
                    <a href="collections.html" class="nav-link">SẢN PHẨM ${ICONS.chevronDown}</a>
                    <div class="mega-menu">
                      <div class="container mega-columns">
                        <div>
                          <h4 class="mega-col-title">Nổi bật</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html">Tất cả sản phẩm</a></li>
                            <li><a href="collections.html?cat=new-arrival">New Arrival '26</a></li>
                            <li><a href="collections.html?cat=best-seller">Top Best Sellers</a></li>
                            <li><a href="collections.html?cat=sale">Ưu đãi Website</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 class="mega-col-title">Quần Loe / Flare</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html?cat=quan-loe">Wild Flare Cạp V</a></li>
                            <li><a href="collections.html?cat=quan-loe">Loe Y2K Trendy</a></li>
                            <li><a href="collections.html?cat=quan-loe">Bootcut Lowline</a></li>
                            <li><a href="collections.html?cat=quan-loe">Shadow Vintage</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 class="mega-col-title">Ống Suông / Boy</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html?cat=ong-suong">Black Tag Wash Xanh</a></li>
                            <li><a href="collections.html?cat=ong-suong">Brown Tag Trắng</a></li>
                            <li><a href="collections.html?cat=ong-suong">Forge Regular Unisex</a></li>
                            <li><a href="collections.html?cat=ong-suong">Boy Rách Distressed</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 class="mega-col-title">Cargo & Baggy</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html?cat=cargo-baggy">Baggy Chỉ Nổi Stitch</a></li>
                            <li><a href="collections.html?cat=cargo-baggy">Cargo Camo Multi-Pocket</a></li>
                            <li><a href="collections.html?cat=cargo-baggy">Boy Thụng Cobalt Tracy</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 class="mega-col-title">Set & Jacket</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html?cat=set-ao">Set Napoleon Đen</a></li>
                            <li><a href="collections.html?cat=set-ao">Set Napoleon Trắng</a></li>
                          </ul>
                        </div>
                        <div>
                          <h4 class="mega-col-title">Jorts & Short</h4>
                          <ul class="mega-col-links">
                            <li><a href="collections.html?cat=jorts-short">Jorts Chỉ Nổi Red Tag</a></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="nav-item">
                    <a href="pages.html?p=about" class="nav-link">VỀ ROCKY ${ICONS.chevronDown}</a>
                    <div class="mega-menu pastel-panel">
                      <div class="container">
                        <p style="max-width:580px;margin:0 auto 20px;font-size:14px;color:var(--text-secondary);">
                          <strong style="color:#fff;">ROCKY DENIM</strong> — Local Brand denim mang DNA sắc lạnh, bản lĩnh và kỹ nghệ xử lý wash thủ công chuẩn mực.
                        </p>
                        <a href="pages.html?p=about" class="btn btn-outline">Khám phá câu chuyện ROCKY →</a>
                      </div>
                    </div>
                  </div>
                </nav>
              </div>

              <!-- Giữa: Logo thật ROCKY DENIM -->
              <a href="index.html" class="brand-logo" aria-label="ROCKY DENIM Trang chủ">
                <img src="assets/images/logo-rocky-white.png" alt="ROCKY Logo" class="brand-logo-img" />
              </a>

              <!-- Phải: Icons tiện ích -->
              <div class="nav-right">
                <a href="pages.html?p=account" class="icon-btn desktop-only-icon" title="Tài khoản">${ICONS.user}</a>
                <button type="button" class="icon-btn" id="open-cart-btn" title="Giỏ hàng">
                  ${ICONS.bag}
                  <span class="icon-badge" id="header-cart-count">0</span>
                </button>
                <a href="pages.html?p=wishlist" class="icon-btn desktop-only-icon" title="Yêu thích">
                  ${ICONS.heart}
                  <span class="icon-badge" id="header-wish-count" style="display:none">0</span>
                </a>
                <button type="button" class="icon-btn" id="open-search-btn" title="Tìm kiếm">${ICONS.search}</button>
                <span class="nav-divider"></span>
                <a href="pages.html?p=contact" class="icon-btn desktop-only-icon" title="Liên hệ">${ICONS.phone}</a>
                <a href="pages.html?p=stores" class="icon-btn desktop-only-icon" title="Hệ thống cửa hàng">${ICONS.pin}</a>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <img src="assets/images/logo-rocky-white.png" alt="ROCKY DENIM" style="height:54px;margin-bottom:14px;mix-blend-mode:lighten;" />
                <ul class="footer-links">
                  <li><a href="pages.html?p=about">Về thương hiệu ROCKY DENIM</a></li>
                  <li><a href="collections.html">Tất cả sản phẩm Denim</a></li>
                  <li><a href="lookbook.html">Bộ sưu tập & Lookbook</a></li>
                  <li><a href="pages.html?p=stores">Hệ thống cửa hàng & Ký gửi</a></li>
                </ul>
              </div>
              <div>
                <h4 class="footer-title">CHÍNH SÁCH & ĐẶC QUYỀN</h4>
                <ul class="footer-links">
                  <li><a href="index.html#loyalty-promo" style="color:var(--accent-gold);">Ưu đãi -10% Khách hàng cũ (ROCKYBACK10)</a></li>
                  <li><a href="pages.html?p=policies">Chính sách đổi size trong 15 ngày</a></li>
                  <li><a href="pages.html?p=policies">Chính sách giao hàng & kiểm hàng</a></li>
                  <li><a href="pages.html?p=policies">Phương thức thanh toán</a></li>
                  <li><a href="pages.html?p=policies">Chính sách bảo mật & Điều khoản</a></li>
                </ul>
              </div>
              <div>
                <h4 class="footer-title">LIÊN HỆ & KẾT NỐI</h4>
                <ul class="footer-links">
                  <li>Address: <span style="color:#fff;">20/5E Nguyễn Thị Thảnh, Hóc Môn, HCM</span></li>
                  <li>Hotline CSKH: <a href="tel:0901234567"><strong style="color:#fff;">090 123 4567</strong></a></li>
                  <li>Email: <a href="mailto:support@rockydenim.vn">support@rockydenim.vn</a></li>
                  <li>Visit us HCM 👉🏻 <a href="https://www.instagram.com/tandinh.compound/" target="_blank" rel="noopener" style="color:#fff;font-weight:600;">@tandinh.compound</a> · <a href="https://www.instagram.com/fumaison.compound/" target="_blank" rel="noopener" style="color:#fff;font-weight:600;">@fumaison.compound</a></li>
                  <li>Đà Nẵng: <span style="color:#fff;">Tổ hợp Aura Compound</span></li>
                </ul>
                <div class="social-row">
                  <a href="#facebook" class="social-circle" title="Facebook ROCKY">FB</a>
                  <a href="#instagram" class="social-circle" title="Instagram ROCKY">IG</a>
                  <a href="#tiktok" class="social-circle" title="TikTok ROCKY">TT</a>
                </div>
              </div>
              <div>
                <h4 class="footer-title">THE ROCKY INSIDER LIST</h4>
                <p style="font-size:12px;color:var(--text-secondary);margin:0 0 12px;">Nhận thông báo sớm về các bản Drop giới hạn & mã giảm giá độc quyền Website.</p>
                <form class="newsletter-form" id="footer-newsletter">
                  <input type="email" required placeholder="Nhập email hoặc SĐT thành viên..." aria-label="Email nhận tin" />
                  <button type="submit" class="btn btn-primary" style="padding:0 16px;height:42px;">GỬI</button>
                </form>
                <div class="bct-badge">✓ ĐÃ THÔNG BÁO BỘ CÔNG THƯƠNG</div>
                <div class="payment-pills">
                  <span class="payment-pill">VISA</span>
                  <span class="payment-pill">MASTERCARD</span>
                  <span class="payment-pill">JCB</span>
                  <span class="payment-pill">MOMO</span>
                  <span class="payment-pill">COD</span>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <div>© 2026 ROCKY DENIM VIETNAM. Demo Website Tone Tối — Bản chuẩn bàn giao UX/UI.</div>
              <div class="theme-switcher" title="Thử 3 sắc độ tone tối sang của ROCKY">
                <span>Sắc độ Dark Tone:</span>
                <button type="button" class="theme-chip" data-set-theme="default" style="background:#09090b" title="Obsidian Noir (Mặc định)"></button>
                <button type="button" class="theme-chip" data-set-theme="graphite" style="background:#2b2f38" title="Graphite Champagne"></button>
                <button type="button" class="theme-chip" data-set-theme="crimson" style="background:#7f1d1d" title="Noir Crimson"></button>
              </div>
            </div>
          </div>
        </footer>

        <!-- Floating Contact Button -->
        <div class="floating-contact" id="floating-contact">
          <div class="floating-menu">
            <a href="tel:0901234567" class="floating-item">${ICONS.phone} Hotline: 090 123 4567</a>
            <a href="pages.html?p=contact" class="floating-item">${ICONS.chat} Chat Zalo tư vấn Size</a>
            <a href="pages.html?p=stores" class="floating-item">${ICONS.pin} Hệ thống cửa hàng</a>
          </div>
          <button type="button" class="floating-trigger" id="floating-trigger" aria-label="Liên hệ nhanh ROCKY">${ICONS.chat}</button>
        </div>

        <div class="drawer-backdrop" id="global-backdrop"></div>

        <!-- Mobile Menu Drawer -->
        <aside class="drawer-panel left" id="mobile-menu-drawer" aria-label="Menu di động">
          <div class="drawer-header">
            <h3 class="drawer-title">ROCKY DENIM MENU</h3>
            <button type="button" class="icon-btn" data-close-drawers>${ICONS.close}</button>
          </div>
          <div class="drawer-body">
            <ul class="mega-list" style="gap:16px;">
              <li><a href="index.html">TRANG CHỦ</a></li>
              <li><a href="collections.html?cat=new-arrival">NEW ARRIVAL — ARCHIVE '26</a></li>
              <li><a href="collections.html?cat=best-seller">BEST SELLERS — BÁN CHẠY</a></li>
              <li><a href="collections.html?cat=sale" style="color:var(--price-sale);">ƯU ĐÃI KHÁCH CŨ -10% & SALE</a></li>
              <li><a href="lookbook.html">BỘ SƯU TẬP (LOOKBOOK)</a></li>
              <li><a href="collections.html">TẤT CẢ SẢN PHẨM</a></li>
              <li style="border-top:1px solid var(--border-default);padding-top:14px;"><a href="pages.html?p=about">VỀ ROCKY DENIM</a></li>
              <li><a href="pages.html?p=stores">HỆ THỐNG CỬA HÀNG</a></li>
              <li><a href="pages.html?p=account">TÀI KHOẢN THÀNH VIÊN</a></li>
              <li><a href="pages.html?p=wishlist">SẢN PHẨM YÊU THÍCH</a></li>
              <li><a href="pages.html?p=contact">LIÊN HỆ HỖ TRỢ</a></li>
            </ul>
          </div>
        </aside>

        <!-- Search Drawer -->
        <aside class="drawer-panel left" id="search-drawer" aria-label="Tìm kiếm sản phẩm">
          <div class="drawer-header">
            <h3 class="drawer-title">TÌM KIẾM ROCKY DENIM</h3>
            <button type="button" class="icon-btn" data-close-drawers>${ICONS.close}</button>
          </div>
          <div class="drawer-body">
            <input type="search" id="instant-search-input" class="search-underline-input" placeholder="Tìm Wild Flare, Napoleon, Black Tag, Cargo..." autocomplete="off" />
            <div id="instant-search-results"></div>
            <div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border-default);">
              <div style="font-family:var(--font-heading);font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--text-secondary);margin-bottom:10px;">Từ khóa nổi bật</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <a href="collections.html?q=Wild%20Flare" class="filter-tag">Wild Flare</a>
                <a href="collections.html?q=Napoleon" class="filter-tag">Set Napoleon</a>
                <a href="collections.html?q=Black%20Tag" class="filter-tag">Black Tag</a>
                <a href="collections.html?q=Cargo" class="filter-tag">Cargo Camo</a>
              </div>
            </div>
          </div>
        </aside>

        <!-- Side Cart Drawer -->
        <aside class="drawer-panel right" id="cart-drawer" aria-label="Giỏ hàng">
          <div class="drawer-header">
            <h3 class="drawer-title">GIỎ HÀNG (<span id="drawer-cart-count">0</span>)</h3>
            <button type="button" class="icon-btn" data-close-drawers>${ICONS.close}</button>
          </div>
          <div class="drawer-body" id="cart-drawer-body"></div>
          <div class="drawer-footer" id="cart-drawer-footer"></div>
        </aside>

        <div class="toast-container" id="toast-container"></div>
      `;
    }

    initAnnouncementBar();
    initSmartStickyHeader();
    initGlobalInteractions();
    applySavedTheme();
    updateHeaderBadges();
    renderCartDrawer();
  }

  function initAnnouncementBar() {
    const el = document.getElementById('ann-text');
    if (!el) return;
    let idx = 0;
    const list = ROCKY_DATA.announcements;
    function show(i) {
      idx = (i + list.length) % list.length;
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = list[idx];
        el.style.opacity = '1';
      }, 180);
    }
    document.getElementById('ann-prev')?.addEventListener('click', () => show(idx - 1));
    document.getElementById('ann-next')?.addEventListener('click', () => show(idx + 1));
    setInterval(() => show(idx + 1), 4800);
  }

  function initSmartStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 130 && y > lastY) {
        header.classList.add('header-hidden');
      } else if (y < lastY || y <= 80) {
        header.classList.remove('header-hidden');
      }
      lastY = y;
    }, { passive: true });
  }

  function closeAllDrawers() {
    document.getElementById('global-backdrop')?.classList.remove('open');
    document.querySelectorAll('.drawer-panel.open').forEach(d => d.classList.remove('open'));
    document.body.style.overflow = '';
  }

  function openDrawer(id) {
    closeAllDrawers();
    document.getElementById('global-backdrop')?.classList.add('open');
    document.getElementById(id)?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openCartDrawer() {
    renderCartDrawer();
    openDrawer('cart-drawer');
  }

  function openSearchDrawer() {
    openDrawer('search-drawer');
    renderSearchResults('');
    setTimeout(() => document.getElementById('instant-search-input')?.focus(), 200);
  }

  function renderSearchResults(query) {
    const container = document.getElementById('instant-search-results');
    if (!container) return;
    const q = query.trim().toLowerCase();
    const list = q
      ? ROCKY_DATA.products.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
        )
      : ROCKY_DATA.products.filter(p => p.isBestSeller).slice(0, 5);

    if (!list.length) {
      container.innerHTML = `<p style="font-size:13px;color:var(--text-secondary);">Không tìm thấy sản phẩm phù hợp với "<strong>${query}</strong>".</p>`;
      return;
    }

    container.innerHTML = `
      <div style="font-size:10px;font-family:var(--font-heading);font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-secondary);margin-bottom:8px;">
        ${q ? `Kết quả khớp (${list.length})` : 'Đang được tìm nhiều nhất'}
      </div>
      ${list.slice(0, 8).map(p => `
        <a href="product.html?id=${p.id}" class="search-result-item">
          <img src="${p.images[0]}" alt="${p.name}" />
          <div style="min-width:0;flex:1;">
            <div style="font-family:var(--font-heading);font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div>
            <div style="font-family:var(--font-heading);font-size:12px;font-weight:700;color:var(--price-sale);margin-top:3px;">${formatMoney(p.price)}</div>
          </div>
        </a>
      `).join('')}
      ${q ? `<a href="collections.html?q=${encodeURIComponent(query)}" class="btn btn-outline" style="width:100%;margin-top:14px;">Xem tất cả kết quả →</a>` : ''}
    `;
  }

  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const countEl = document.getElementById('drawer-cart-count');
    if (!body || !footer) return;

    const cart = getCart();
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    if (countEl) countEl.textContent = totalQty;

    const threshold = ROCKY_DATA.freeshipThreshold;
    const missing = Math.max(0, threshold - subtotal);
    const pct = Math.min(100, (subtotal / threshold) * 100);

    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:52px 16px;">
          <p style="color:var(--text-secondary);margin-bottom:18px;">Giỏ hàng của bạn đang trống.</p>
          <a href="collections.html" class="btn btn-primary">Khám phá sản phẩm ngay</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = `
      <div class="freeship-box">
        <div style="font-size:12px;font-weight:600;">
          ${missing > 0
            ? `Mua thêm <strong style="color:var(--price-sale)">${formatMoney(missing)}</strong> để nhận <strong>Miễn phí vận chuyển</strong>`
            : `<strong style="color:var(--success)">✓ Đơn hàng của bạn đã được Miễn phí vận chuyển!</strong>`}
        </div>
        <div class="freeship-bar"><div class="freeship-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="promo-mini-banner" style="margin-bottom:14px;">
        <span>Khách cũ giảm 10%: mã <strong>ROCKYBACK10</strong></span>
      </div>
      ${cart.map((item, idx) => `
        <div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--border-default);align-items:center;">
          <img src="${item.image}" alt="${item.name}" style="width:62px;aspect-ratio:3/4;object-fit:cover;border-radius:3px;" />
          <div style="flex:1;min-width:0;">
            <a href="product.html?id=${item.id}" style="font-family:var(--font-heading);font-size:12px;font-weight:700;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</a>
            <div style="font-size:12px;color:var(--text-secondary);margin:2px 0 6px;">${item.color} / Size ${item.size}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div class="qty-control" style="height:28px;">
                <button type="button" style="width:26px;font-size:14px;" data-cart-dec="${idx}">-</button>
                <span style="min-width:26px;font-size:12px;">${item.qty}</span>
                <button type="button" style="width:26px;font-size:14px;" data-cart-inc="${idx}">+</button>
              </div>
              <strong style="font-family:var(--font-heading);font-size:13px;">${formatMoney(item.price * item.qty)}</strong>
            </div>
          </div>
          <button type="button" style="color:var(--text-secondary);padding:4px;" data-cart-del="${idx}" title="Xóa">✕</button>
        </div>
      `).join('')}
    `;

    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-family:var(--font-heading);">
        <span style="font-size:12px;font-weight:700;letter-spacing:0.08em;">TẠM TÍNH</span>
        <strong style="font-size:18px;color:#fff;">${formatMoney(subtotal)}</strong>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <a href="cart.html" class="btn btn-outline">Xem giỏ hàng</a>
        <a href="cart.html#checkout" class="btn btn-dark">Thanh toán →</a>
      </div>
    `;
  }

  function updateHeaderBadges() {
    const cartQty = getCart().reduce((s, i) => s + i.qty, 0);
    const wishQty = getWishlist().length;
    const cEl = document.getElementById('header-cart-count');
    const wEl = document.getElementById('header-wish-count');
    if (cEl) cEl.textContent = cartQty;
    if (wEl) {
      wEl.textContent = wishQty;
      wEl.style.display = wishQty > 0 ? 'inline-flex' : 'none';
    }
  }

  function showToast(product, size, color) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const card = document.createElement('div');
    card.className = 'toast-card';
    card.innerHTML = `
      <img src="${product.images[0]}" alt="" style="width:44px;aspect-ratio:3/4;object-fit:cover;border-radius:3px;" />
      <div style="flex:1;min-width:0;font-size:12px;">
        <div style="font-weight:700;color:var(--price-sale);margin-bottom:2px;">Đã thêm vào giỏ hàng!</div>
        <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;">${product.name}</div>
        <div style="color:var(--text-secondary);">${color} / Size ${size}</div>
      </div>
    `;
    wrap.appendChild(card);
    setTimeout(() => card.remove(), 3000);
  }

  function showSimpleToast(msg) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const card = document.createElement('div');
    card.className = 'toast-card';
    card.innerHTML = `<div style="font-size:13px;font-weight:600;">${msg}</div>`;
    wrap.appendChild(card);
    setTimeout(() => card.remove(), 2800);
  }

  function applySavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && saved !== 'default') {
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function initGlobalInteractions() {
    document.getElementById('open-mobile-menu')?.addEventListener('click', () => openDrawer('mobile-menu-drawer'));
    document.getElementById('open-search-btn')?.addEventListener('click', openSearchDrawer);
    document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('global-backdrop')?.addEventListener('click', closeAllDrawers);

    document.getElementById('instant-search-input')?.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    document.getElementById('floating-trigger')?.addEventListener('click', () => {
      document.getElementById('floating-contact')?.classList.toggle('open');
    });

    document.getElementById('footer-newsletter')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showSimpleToast('Đã đăng ký ROCKY Insider! Mã khách cũ: ROCKYBACK10 (-10%)');
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-drawers]')) {
        closeAllDrawers();
        return;
      }

      const copyBtn = e.target.closest('[data-copy-code]');
      if (copyBtn) {
        e.preventDefault();
        const code = copyBtn.getAttribute('data-copy-code');
        navigator.clipboard?.writeText(code).catch(() => {});
        showSimpleToast(`Đã sao chép mã ${code} — Giảm 10% tại trang Giỏ hàng!`);
        return;
      }

      const themeBtn = e.target.closest('[data-set-theme]');
      if (themeBtn) {
        const t = themeBtn.getAttribute('data-set-theme');
        localStorage.setItem(THEME_KEY, t);
        applySavedTheme();
        showSimpleToast('Đã chuyển sắc độ Dark Tone xem trước cho ROCKY');
        return;
      }

      const wishBtn = e.target.closest('.wishlist-btn');
      if (wishBtn) {
        e.preventDefault();
        toggleWishlist(wishBtn.dataset.id);
        return;
      }

      const swatchBtn = e.target.closest('.swatch-dot[data-swatch-img]');
      if (swatchBtn) {
        const card = swatchBtn.closest('.product-card');
        if (!card) return;
        card.querySelectorAll('.swatch-dot').forEach(s => s.classList.remove('active'));
        swatchBtn.classList.add('active');
        const mainImg = card.querySelector('.img-main');
        if (mainImg) mainImg.src = swatchBtn.dataset.swatchImg;
        card.dataset.selectedColor = swatchBtn.dataset.swatchColor;
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        e.preventDefault();
        const card = quickAdd.closest('.product-card');
        const color = card?.dataset.selectedColor;
        addToCart(quickAdd.dataset.quickAdd, quickAdd.dataset.size || null, color, 1, true);
        return;
      }

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) { updateCartQty(Number(dec.dataset.cartDec), -1); return; }
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) { updateCartQty(Number(inc.dataset.cartInc), 1); return; }
      const del = e.target.closest('[data-cart-del]');
      if (del) { removeCartItem(Number(del.dataset.cartDel)); return; }
    });
  }

  window.ROCKY_APP = {
    ICONS,
    formatMoney,
    getCart,
    saveCart,
    addToCart,
    updateCartQty,
    removeCartItem,
    getWishlist,
    toggleWishlist,
    trackRecent,
    getRecentIds,
    renderProductCard,
    initAutoCarousel,
    renderGlobalShell,
    openCartDrawer,
    openSearchDrawer,
    closeAllDrawers,
    openDrawer,
    showSimpleToast
  };

  document.addEventListener('DOMContentLoaded', renderGlobalShell);
})();
