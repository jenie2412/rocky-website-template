/* ==========================================================================
   ROCKY DENIM — DỮ LIỆU CHÂN THẬT (NEW ARRIVAL PREVIEW, BEST SELLERS, BST & KOL)
   Nguồn dữ liệu & hình ảnh: C:\Users\ADMIN\Desktop\ROCKY
   ========================================================================== */

window.ROCKY_DATA = {
  freeshipThreshold: 800000,
  announcements: [
    'THE RETURN CLUB — GIẢM 10% CHO KHÁCH HÀNG CŨ KHI MUA TẠI WEBSITE (MÃ: ROCKYBACK10)',
    'MIỄN PHÍ VẬN CHUYỂN TOÀN QUỐC CHO ĐƠN HÀNG TỪ 800,000₫',
    'NEW ARRIVAL ARCHIVE \'26 ĐÃ LÊN KỆ — HỖ TRỢ ĐỔI SIZE TRONG 15 NGÀY'
  ],

  /* PHẦN 1: ẢNH BÌA (3 SLIDES TONE TỐI, NGẦU, SANG) */
  heroSlides: [
    {
      eyebrow: 'ROCKY DENIM · ARCHIVE \'26',
      title: 'RAW SILHOUETTES. DARK ATTITUDE.',
      desc: 'Tuyên ngôn denim thế hệ mới: phom dáng sắc lạnh, xử lý wash thủ công và đường cắt tôn dáng đầy bản lĩnh.',
      ctaText: 'Khám Phá New Arrival',
      ctaHref: 'collections.html?cat=new-arrival',
      secondaryText: 'Xem Best Sellers',
      secondaryHref: 'collections.html?cat=best-seller',
      image: 'assets/images/hero-1.jpg'
    },
    {
      eyebrow: 'LIMITED DROP · 5 SIGNATURE LOOKS',
      title: 'NOIR REBELLION COLLECTION',
      desc: 'Từ Set Napoleon quân đội tương phản Đen – Trắng, Cargo Camo đa túi đến Distressed Denim bụi bặm chuẩn sàn diễn.',
      ctaText: 'Xem Bộ Sưu Tập',
      ctaHref: 'lookbook.html',
      secondaryText: 'Ưu Đãi Khách Cũ -10%',
      secondaryHref: '#loyalty-promo',
      image: 'assets/images/hero-2.jpg'
    },
    {
      eyebrow: 'EDITORIAL CAMPAIGN · COUPLE SERIES',
      title: 'MIDNIGHT STITCH & RAW DENIM',
      desc: 'Chất liệu Raw Denim đen tuyền kết hợp đường chỉ nổi thủ công và Red Tag biểu tượng của ROCKY DENIM.',
      ctaText: 'Mua Ngay BST Mới',
      ctaHref: 'collections.html?cat=new-arrival',
      secondaryText: 'Khám Phá Lookbook',
      secondaryHref: 'lookbook.html',
      image: 'assets/images/hero-3.jpg'
    }
  ],

  /* PHẦN 4: CÁC BỘ SƯU TẬP ROCKY ĐANG CÓ (ẢNH TỪ CÁC FOLDER KHÁC TRONG ROCKY) */
  collections: [
    {
      id: 'kithys-rocky',
      name: 'KITHYS × ROCKY',
      season: 'Limited Collab Capsule',
      desc: 'Sự kết hợp giữa tinh thần Y2K sắc sảo và kỹ nghệ cắt may denim tôn dáng đặc trưng của ROCKY DENIM.',
      image: 'assets/images/col-kithys.jpg',
      heroImage: 'assets/images/hero-2.jpg'
    },
    {
      id: 'noir-stitch-lab',
      name: 'NOIR STITCH LAB',
      season: 'Tailored Dark Denim',
      desc: 'Tập trung vào các thiết kế denim tối màu, chỉ nổi thủ công và đường cắt cạp trễ kéo dài đôi chân.',
      image: 'assets/images/col-stitchlab.jpg',
      heroImage: 'assets/images/hero-3.jpg'
    },
    {
      id: 'dirty-earth-shadow',
      name: 'DIRTY EARTH & SHADOW',
      season: 'Acid Wash & Y2K Vintage',
      desc: 'Bảng màu wash rêu khói, xám bụi và indigo bạc màu tự nhiên mang đậm dấu ấn đường phố thập niên 2000.',
      image: 'assets/images/col-dirtyearth.jpg',
      heroImage: 'assets/images/hero-1.jpg'
    },
    {
      id: 'black-brown-tag',
      name: 'SIGNATURE TAG SERIES',
      season: 'Black Tag & Brown Tag',
      desc: 'Dòng quần ống suông Boyfriend kinh điển gắn mác da đặc trưng — dễ phối mọi outfit từ tối giản đến cá tính.',
      image: 'assets/images/col-blacktag.jpg',
      heroImage: 'assets/images/promo-loyalty.jpg'
    }
  ],

  /* DANH SÁCH SẢN PHẨM: 8 NEW ARRIVAL (PREVIEW) + 8 BEST SELLERS THỰC TẾ */
  products: [
    /* ================= PHẦN 2: NEW ARRIVAL (100% TỪ FOLDER PREVIEW) ================= */
    {
      id: 'rk-na-01',
      sku: 'PL2782D51-BK',
      name: 'Set Napoleon Noir Jacket & Nova Skort Đen',
      category: 'set-ao',
      categoryName: 'Set & Áo Jacket',
      collection: 'kithys-rocky',
      price: 1150000,
      oldPrice: 1290000,
      badges: ['NEW', '-11%'],
      isNew: true,
      isBestSeller: false,
      sold: 142,
      rating: 5.0,
      reviewCount: 24,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Noir Đen', hex: '#141418', img: 'assets/images/na-1a.jpg' },
        { name: 'Ivory Trắng', hex: '#F2F0EB', img: 'assets/images/na-2a.jpg' }
      ],
      images: ['assets/images/na-1a.jpg', 'assets/images/na-1b.jpg', 'assets/images/na-1c.jpg'],
      description: 'Combo Set Napoleon Jacket phom lửng đính khuy kim loại quân đội phối cùng Váy quần Nova Skort đồng bộ. Form đứng sắc nét, tôn eo cực chuẩn cho mọi buổi tiệc tối.',
      material: 'Denim Kaki dày 12oz đứng phom, phụ kiện khuy hợp kim ánh bạc chống gỉ.',
      care: 'Lộn trái sản phẩm trước khi giặt tay nước lạnh, tránh chất tẩy mạnh để giữ màu đen sâu.'
    },
    {
      id: 'rk-na-02',
      sku: 'PL2782D51-WH',
      name: 'Set Napoleon Ivory Jacket & Nova Skort Trắng',
      category: 'set-ao',
      categoryName: 'Set & Áo Jacket',
      collection: 'kithys-rocky',
      price: 1150000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 118,
      rating: 4.9,
      reviewCount: 19,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Ivory Trắng', hex: '#F2F0EB', img: 'assets/images/na-2a.jpg' },
        { name: 'Noir Đen', hex: '#141418', img: 'assets/images/na-1a.jpg' }
      ],
      images: ['assets/images/na-2a.jpg', 'assets/images/na-2b.jpg', 'assets/images/na-2c.jpg'],
      description: 'Phiên bản màu trắng ngà quyền lực của dòng Napoleon trứ danh. Hàng khuy kim loại nổi bật tạo điểm nhấn high-fashion ngay cả khi phối riêng áo hoặc váy.',
      material: '100% Cotton Twill Denim dày dặn không lộ, có lớp quần bảo hộ bên trong skort.',
      care: 'Giặt riêng với đồ tối màu, ủi hơi nước nhiệt độ trung bình.'
    },
    {
      id: 'rk-na-03',
      sku: 'RK26-CM03',
      name: 'Quần Cargo Baggy Camo Xám Multi-Pocket',
      category: 'cargo-baggy',
      categoryName: 'Cargo & Baggy',
      collection: 'dirty-earth-shadow',
      price: 780000,
      oldPrice: 890000,
      badges: ['NEW', '-12%'],
      isNew: true,
      isBestSeller: false,
      sold: 96,
      rating: 4.9,
      reviewCount: 15,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Camo Xám Khói', hex: '#6F736E', img: 'assets/images/na-3a.jpg' }
      ],
      images: ['assets/images/na-3a.jpg', 'assets/images/na-3b.jpg', 'assets/images/na-3c.jpg'],
      description: 'Quần túi hộp Cargo dáng thụng rộng với họa tiết rằn ri xám khói độc quyền. Thiết kế 6 túi nổi kèm dây rút ống tạo hiệu ứng xếp ly streetwear cực ngầu.',
      material: 'Cotton Ripstop Denim mềm rũ nhưng vẫn giữ phom rộng đẹp.',
      care: 'Giặt máy chế độ nhẹ, phơi râm giữ sắc độ wash camo.'
    },
    {
      id: 'rk-na-04',
      sku: 'RK26-DS05',
      name: 'Quần Boy Rách Distressed Indigo Vintage',
      category: 'ong-suong',
      categoryName: 'Ống Suông & Boy',
      collection: 'dirty-earth-shadow',
      price: 720000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 108,
      rating: 4.9,
      reviewCount: 17,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: false }
      ],
      colors: [
        { name: 'Indigo Wash Rách', hex: '#394D63', img: 'assets/images/na-4a.jpg' }
      ],
      images: ['assets/images/na-4a.jpg', 'assets/images/na-4b.jpg', 'assets/images/na-4c.jpg'],
      description: 'Xử lý wash bụi kết hợp vết xước rách thủ công chuẩn chất rock-chic. Phối hoàn hảo với áo khoác da đen hoặc áo ôm sát người.',
      material: '100% Cotton Denim 13oz không giãn, càng mặc càng lên phom tự nhiên.',
      care: 'Giặt tay hạn chế kéo mạnh vùng rách, không sấy nhiệt cao.'
    },
    {
      id: 'rk-na-05',
      sku: 'RK26-ST12',
      name: 'Quần Baggy Raw Đen Chỉ Nổi Stitch Noir',
      category: 'cargo-baggy',
      categoryName: 'Cargo & Baggy',
      collection: 'noir-stitch-lab',
      price: 690000,
      oldPrice: 790000,
      badges: ['NEW', '-13%'],
      isNew: true,
      isBestSeller: false,
      sold: 164,
      rating: 5.0,
      reviewCount: 28,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Raw Đen Chỉ Vàng', hex: '#18181D', img: 'assets/images/na-5a.jpg' }
      ],
      images: ['assets/images/na-5a.jpg', 'assets/images/na-5b.jpg', 'assets/images/na-5c.jpg'],
      description: 'Dáng quần baggy phồng nghệ thuật trên nền Raw Denim đen tuyền, chạy đường chỉ nổi họa tiết uốn lượn dọc ống quần kèm Red Tag ROCKY nổi bật sau lưng.',
      material: 'Raw Denim đen 13.5oz đứng phom mạnh mẽ.',
      care: 'Lộn trái giặt lạnh lần đầu để khóa màu đen sâu nguyên bản.'
    },
    {
      id: 'rk-na-06',
      sku: 'RK26-JT13',
      name: 'Quần Jorts Ngố Denim Chỉ Nổi Red Tag',
      category: 'jorts-short',
      categoryName: 'Jorts & Short',
      collection: 'noir-stitch-lab',
      price: 590000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 132,
      rating: 4.9,
      reviewCount: 21,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Midnight Raw', hex: '#1A1C24', img: 'assets/images/na-6a.jpg' }
      ],
      images: ['assets/images/na-6a.jpg', 'assets/images/na-6b.jpg', 'assets/images/na-6c.jpg'],
      description: 'Quần Jorts lửng qua gối dáng A rộng cá tính, điểm nhấn đường chỉ nổi đối xứng và mác da đỏ ROCKY sau cạp quần cực kỳ nhận diện.',
      material: 'Raw Indigo Black Denim 12.5oz giữ nếp cứng cáp.',
      care: 'Giặt tay nước mát, phơi ngược phần cạp.'
    },
    {
      id: 'rk-na-07',
      sku: 'PL2583J04',
      name: 'Quần Loe Bootcut Lowline Dark Indigo',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'noir-stitch-lab',
      price: 500000,
      oldPrice: 590000,
      badges: ['NEW', '-15%'],
      isNew: true,
      isBestSeller: false,
      sold: 215,
      rating: 4.9,
      reviewCount: 39,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Dark Indigo', hex: '#1F304D', img: 'assets/images/na-7a.jpg' }
      ],
      images: ['assets/images/na-7a.jpg', 'assets/images/na-7b.jpg', 'assets/images/na-7c.jpg'],
      description: 'Quần bootcut cạp trễ màu xanh chàm đậm tôn đường cong hông và kéo dài tỷ lệ chân vượt trội, gắn mác da đen ROCKY khắc chìm sang trọng.',
      material: '98% Cotton Denim, 2% Spandex co giãn nhẹ ôm đùi cực êm.',
      care: 'Giặt lộn trái nước lạnh, không ngâm quá 15 phút.'
    },
    {
      id: 'rk-na-08',
      sku: 'PL115J27',
      name: 'Quần Loe Cạp Trễ Dirty Wash Olive Y2K',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'dirty-earth-shadow',
      price: 580000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 179,
      rating: 4.9,
      reviewCount: 31,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Dirty Olive', hex: '#545B49', img: 'assets/images/na-8a.jpg' }
      ],
      images: ['assets/images/na-8a.jpg', 'assets/images/na-8b.jpg', 'assets/images/na-8c.jpg'],
      description: 'Tông màu wash bẩn rêu xám cực hiếm và cuốn hút. Phom ống loe vừa phải tạo hiệu ứng chân thẳng tắp chuẩn Y2K high-fashion.',
      material: 'Denim Wash Enzyme cao cấp mềm mại ngay từ lần mặc đầu tiên.',
      care: 'Giặt riêng đồ sáng màu, phơi trong bóng râm.'
    },

    /* ================= PHẦN 5: BEST SELLERS THỰC TẾ ROCKY DENIM ================= */
    {
      id: 'rk-bs-01',
      sku: 'PLP030SN102',
      name: 'Quần Loe Wild Flare Cạp Trễ Vát V',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'dirty-earth-shadow',
      price: 600000,
      oldPrice: 690000,
      badges: ['TOP #1', '-13%'],
      isNew: false,
      isBestSeller: true,
      sold: 842,
      rating: 5.0,
      reviewCount: 128,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Xám Wash Rêu', hex: '#50574F', img: 'assets/images/bs-1a.jpg' },
        { name: 'Xanh Khói', hex: '#4B6172', img: 'assets/images/bs-1b.jpg' }
      ],
      images: ['assets/images/bs-1a.jpg', 'assets/images/bs-1b.jpg', 'assets/images/bs-1c.jpg'],
      description: 'HERO SKU #1 DOANH SỐ TẠI ROCKY DENIM. Chi tiết cạp vát chữ V phía trước giúp hack vòng eo thon gọn tức thì, kết hợp ống loe mềm rũ phủ giày cực tôn dáng.',
      material: 'Denim Cotton pha Spandex 2% ôm gọn phần hông – đùi, thoải mái vận động.',
      care: 'Lộn trái giặt nước mát, không sấy khô nhiệt độ cao.'
    },
    {
      id: 'rk-bs-02',
      sku: 'PL2731J37-BL',
      name: 'Quần Ống Suông Wash Xanh Black Tag',
      category: 'ong-suong',
      categoryName: 'Ống Suông & Boy',
      collection: 'black-brown-tag',
      price: 520000,
      oldPrice: null,
      badges: ['TOP #2', 'HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 716,
      rating: 4.9,
      reviewCount: 94,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Wash Xanh Bạc', hex: '#718DA8', img: 'assets/images/bs-2a.jpg' },
        { name: 'Trắng Kem', hex: '#ECEAE4', img: 'assets/images/bs-3a.jpg' }
      ],
      images: ['assets/images/bs-2a.jpg', 'assets/images/bs-2b.jpg', 'assets/images/bs-2c.jpg'],
      description: 'Mẫu quần ống suông Boyfriend có tỷ lệ săn đón cao nhất dòng Signature Tag. Nước wash xanh sáng tự nhiên, che khuyết điểm chân và cực kỳ dễ phối áo crop/blazer.',
      material: '100% Cotton Denim 12oz mềm thoáng, đứng ống thẳng tắp.',
      care: 'Giặt máy chế độ nhẹ, ủi nhiệt trung bình.'
    },
    {
      id: 'rk-bs-03',
      sku: 'PL2731J37-BR',
      name: 'Quần Ống Suông Trắng Brown Tag',
      category: 'ong-suong',
      categoryName: 'Ống Suông & Boy',
      collection: 'black-brown-tag',
      price: 520000,
      oldPrice: 590000,
      badges: ['TOP #3', '-12%'],
      isNew: false,
      isBestSeller: true,
      sold: 638,
      rating: 5.0,
      reviewCount: 86,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Trắng Ivory', hex: '#F1EEE7', img: 'assets/images/bs-3a.jpg' },
        { name: 'Wash Xanh', hex: '#718DA8', img: 'assets/images/bs-2a.jpg' }
      ],
      images: ['assets/images/bs-3a.jpg', 'assets/images/bs-3b.jpg', 'assets/images/bs-3c.jpg'],
      description: 'Chiếc quần denim trắng hoàn hảo với độ dày dặn không lộ nội y, điểm nhấn dây tag da nâu Brown Tag tinh tế ở đỉa quần tạo chất sang chảnh khác biệt.',
      material: '100% Cotton Denim trắng dày 12.5oz mềm mịn.',
      care: 'Giặt riêng với đồ trắng, tránh phơi trực tiếp dưới nắng gắt.'
    },
    {
      id: 'rk-bs-04',
      sku: 'PL2037J36',
      name: 'Quần Patchy Xếp Ly Tầng Cạp Trễ',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'kithys-rocky',
      price: 650000,
      oldPrice: null,
      badges: ['TOP #4', 'HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 504,
      rating: 4.9,
      reviewCount: 63,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: false }
      ],
      colors: [
        { name: 'Ice Blue Wash', hex: '#9AB4CB', img: 'assets/images/bs-4a.jpg' }
      ],
      images: ['assets/images/bs-4a.jpg', 'assets/images/bs-4b.jpg', 'assets/images/bs-4c.jpg'],
      description: 'Thiết kế Patchy cắt ghép độc đáo với hiệu ứng xếp ly tầng nhẹ phần ống dưới mang đậm tinh thần Y2K Nhật – Hàn cực kỳ hút mắt khi bước đi.',
      material: 'Denim Wash xanh băng nhẹ mát, co giãn nhẹ.',
      care: 'Giặt tay hoặc túi giặt, treo thẳng giữ nếp xếp ống.'
    },
    {
      id: 'rk-bs-05',
      sku: 'PL1294J13',
      name: 'Quần Loe Cạp Thấp Trendy Đen Y2K',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'noir-stitch-lab',
      price: 420000,
      oldPrice: 490000,
      badges: ['TOP #5', '-14%'],
      isNew: false,
      isBestSeller: true,
      sold: 789,
      rating: 4.9,
      reviewCount: 112,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Đen Tuyền', hex: '#141417', img: 'assets/images/bs-5a.jpg' },
        { name: 'Xanh Bạc', hex: '#7A96B0', img: 'assets/images/bs-4a.jpg' },
        { name: 'Trắng', hex: '#EFECE6', img: 'assets/images/bs-3a.jpg' }
      ],
      images: ['assets/images/bs-5a.jpg', 'assets/images/bs-5b.jpg', 'assets/images/bs-5c.jpg'],
      description: 'Mẫu quần loe đen "quốc dân" tại ROCKY DENIM với mức giá cực dễ tiếp cận. Phom ôm gọn đùi và loe nhẹ gấu quần giúp đôi chân trông dài và mảnh mai hơn hẳn.',
      material: 'Denim đen co giãn 4 chiều nhẹ, không bám bụi vải.',
      care: 'Giặt nước lạnh cùng nước giặt giữ màu đen.'
    },
    {
      id: 'rk-bs-06',
      sku: 'PL2659J21',
      name: 'Quần Forge Regular Jean Unisex Red Tag',
      category: 'ong-suong',
      categoryName: 'Ống Suông & Boy',
      collection: 'black-brown-tag',
      price: 550000,
      oldPrice: null,
      badges: ['BEST SELLER'],
      isNew: false,
      isBestSeller: true,
      sold: 612,
      rating: 4.9,
      reviewCount: 77,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true },
        { label: 'XL/30', inStock: true }
      ],
      colors: [
        { name: 'Classic Wash Blue', hex: '#4C647D', img: 'assets/images/bs-6a.jpg' }
      ],
      images: ['assets/images/bs-6a.jpg', 'assets/images/bs-6b.jpg', 'assets/images/bs-6c.jpg'],
      description: 'Phom Regular Straight Unisex mặc đẹp cho cả nam và nữ, nổi bật với Red Tag đỏ rực phía sau và nước wash retro cổ điển chuẩn thập niên 90.',
      material: '100% Cotton Denim nguyên bản dày 13oz bền bỉ theo năm tháng.',
      care: 'Giặt lộn trái, phơi tự nhiên.'
    },
    {
      id: 'rk-bs-07',
      sku: 'PL2592J26',
      name: 'Quần Boy Thụng Cobalt Tracy Wide',
      category: 'cargo-baggy',
      categoryName: 'Cargo & Baggy',
      collection: 'kithys-rocky',
      price: 780000,
      oldPrice: 880000,
      badges: ['HOT', '-11%'],
      isNew: false,
      isBestSeller: true,
      sold: 465,
      rating: 5.0,
      reviewCount: 58,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Cobalt Xanh Đậm', hex: '#283A52', img: 'assets/images/bs-7a.jpg' },
        { name: 'Trắng', hex: '#EDEBE6', img: 'assets/images/bs-3a.jpg' }
      ],
      images: ['assets/images/bs-7a.jpg', 'assets/images/bs-7b.jpg', 'assets/images/bs-7c.jpg'],
      description: 'Phom Boy thụng rộng phóng khoáng với chất vải denim đứng dáng cao cấp. Chỉ cần phối cùng áo tank top hoặc croptop ôm là ra ngay outfit đường phố chuẩn gu.',
      material: 'Heavyweight Denim 13.5oz xử lý làm mềm bề mặt.',
      care: 'Giặt máy nhẹ trong túi giặt, không dùng thuốc tẩy.'
    },
    {
      id: 'rk-bs-08',
      sku: 'RK26-SH08',
      name: 'Quần Loe Shadow Vintage Flare Xám Khói',
      category: 'quan-loe',
      categoryName: 'Quần Loe / Flare',
      collection: 'dirty-earth-shadow',
      price: 620000,
      oldPrice: null,
      badges: ['HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 418,
      rating: 4.9,
      reviewCount: 52,
      sizes: [
        { label: 'XS/26', inStock: true },
        { label: 'S/27', inStock: true },
        { label: 'M/28', inStock: true },
        { label: 'L/29', inStock: true }
      ],
      colors: [
        { name: 'Shadow Grey Wash', hex: '#494C52', img: 'assets/images/bs-8a.jpg' }
      ],
      images: ['assets/images/bs-8a.jpg', 'assets/images/bs-8b.jpg', 'assets/images/bs-8c.jpg'],
      description: 'Gam xám khói wash bạc ánh bóng tạo hiệu ứng chân siêu thon. Thiết kế cạp vừa gọn gàng phù hợp từ phong cách rock tối giản đến streetwear hiện đại.',
      material: '98% Cotton, 2% Elastane êm ái, không bị chùng gối.',
      care: 'Lộn trái khi giặt và phơi râm.'
    }
  ],

  /* PHẦN 6: FEEDBACK KHÁCH HÀNG & ẢNH KOL/KOC CHỤP DAILY (8 ẢNH THẬT) */
  dailyFeedbacks: [
    {
      handle: '@mia.and.q',
      role: 'KOL Night Out',
      quote: '“Quần Loe Trendy Đen chụp flash đêm lên dáng cháy cực kỳ, chân dài miên man!”',
      image: 'assets/images/fb-1.jpg',
      productId: 'rk-bs-05'
    },
    {
      handle: '@cat.atelier',
      role: 'KOC Fashion',
      quote: '“Set Napoleon Đen mặc đi ăn tối ai cũng ngoái nhìn, phom áo đứng sang dã man.”',
      image: 'assets/images/fb-2.jpg',
      productId: 'rk-na-01'
    },
    {
      handle: '@phuongthao.vn',
      role: 'Khách hàng 5★',
      quote: '“Quần trắng Brown Tag vải dày xịn không hề lộ, phối áo đen tối giản chuẩn gu!”',
      image: 'assets/images/fb-3.jpg',
      productId: 'rk-bs-03'
    },
    {
      handle: '@march.noir',
      role: 'KOL Style',
      quote: '“Set Napoleon Trắng ngoài đời khuy sáng sắc nét, mặc lên người sang hơn hình luôn.”',
      image: 'assets/images/fb-4.jpg',
      productId: 'rk-na-02'
    },
    {
      handle: '@mie.denim',
      role: 'KOC Daily',
      quote: '“Đi cà phê cuối tuần chỉ cần chiếc Black Tag Wash Xanh này là có ngay bộ ảnh ưng ý.”',
      image: 'assets/images/fb-5.jpg',
      productId: 'rk-bs-02'
    },
    {
      handle: '@hdiem.ootd',
      role: 'Khách hàng 5★',
      quote: '“Wild Flare cạp vát V mặc êm cực, chọn đúng size S/27 vừa khít eo luôn shop ơi.”',
      image: 'assets/images/fb-6.jpg',
      productId: 'rk-bs-01'
    },
    {
      handle: '@nguyen.rocky',
      role: 'ROCKY Insider',
      quote: '“Đóng gói hộp & túi giấy ROCKY DENIM cực kỳ chỉn chu, mua lại lần 3 vẫn mê!”',
      image: 'assets/images/fb-7.jpg',
      productId: 'rk-na-06'
    },
    {
      handle: '@yennhi.y2k',
      role: 'KOL Streetwear',
      quote: '“Phối áo da đen cùng quần wash Rocky & thắt lưng đỏ — đúng chuẩn chất ngầu.”',
      image: 'assets/images/fb-8.jpg',
      productId: 'rk-bs-06'
    }
  ],

  stores: [
    {
      city: 'Hồ Chí Minh',
      name: 'ROCKY DENIM — Tân Định Concept (Q.1)',
      address: 'Khu vực Tân Định, Quận 1, TP. Hồ Chí Minh',
      phone: '090 123 4567',
      hours: '10:00 – 21:30 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Hồ Chí Minh',
      name: 'ROCKY DENIM × LABID STUDIOS',
      address: 'Trung tâm Quận 3, TP. Hồ Chí Minh',
      phone: '090 123 4568',
      hours: '10:00 – 21:30 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Đà Nẵng',
      name: 'ROCKY DENIM × AURA COMPOUND',
      address: 'Tổ hợp Aura Compound, TP. Đà Nẵng',
      phone: '090 123 4569',
      hours: '09:30 – 22:00 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Online Studio',
      name: 'Kho Online ROCKY DENIM (Giao nhanh 2h nội thành HCM)',
      address: 'Đặt trực tiếp tại Website nhận ưu đãi -10% khách cũ (ROCKYBACK10)',
      phone: '090 123 4567',
      hours: '08:30 – 22:00 (Hàng ngày)',
      status: 'Đủ size'
    }
  ],

  reviews: [
    {
      author: 'Trần Khánh Linh',
      date: '16/12/2026',
      rating: 5,
      variant: 'Size S/27 • Wild Flare',
      fit: 'Đúng kích thước',
      comment: 'Chất denim của Rocky thực sự rất đáng tiền, cầm nặng tay mà mặc lên lại ôm gọn phần hông cực kỳ tôn dáng. Mua lần 2 nhập mã ROCKYBACK10 được giảm ngay 10% quá hời!'
    },
    {
      author: 'Nguyễn Minh Thư',
      date: '12/12/2026',
      rating: 5,
      variant: 'Size M/28 • Black Tag',
      fit: 'Đúng kích thước',
      comment: 'Mình cao 1m62 51kg mặc size M/28 vừa in phần eo, ống quần suông rũ cực đẹp. Hộp & túi giấy đóng gói sang như đồ hiệu.'
    },
    {
      author: 'Lê Ngọc Anh',
      date: '05/12/2026',
      rating: 5,
      variant: 'Size M • Set Napoleon Đen',
      fit: 'Đúng kích thước',
      comment: 'Khuy kim loại chắc chắn, đường may rất sắc sảo. Mặc đi tiệc tối lên hình sang chảnh bất chấp ánh đèn yếu!'
    }
  ]
};
