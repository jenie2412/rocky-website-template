/* ==========================================================================
   ROCKY WEBSITE TEMPLATE — DỮ LIỆU MẪU SẢN PHẨM, BST, CỬA HÀNG & FEEDBACK
   ========================================================================== */

window.ROCKY_DATA = {
  freeshipThreshold: 500000,
  announcements: [
    'MIỄN PHÍ VẬN CHUYỂN CHO ĐƠN HÀNG TỪ 500,000₫',
    'TÍCH ĐIỂM 5% THÀNH VIÊN CHO MỌI ĐƠN HÀNG TẠI ROCKY',
    'HỖ TRỢ ĐỔI / TRẢ LINH HOẠT TRONG VÒNG 15 NGÀY'
  ],

  heroSlides: [
    {
      eyebrow: 'ROCKY — NEW SEASON 2026',
      title: 'Minimalist Elegance For Every Day',
      desc: 'Thiết kế tinh giản, phom dáng tôn nét thanh lịch cùng chất liệu linen và lụa cao cấp dành riêng cho nhịp sống hiện đại.',
      ctaText: 'Khám phá ngay',
      ctaHref: 'collections.html?cat=new-arrival',
      image: 'assets/images/hero-1.jpg'
    },
    {
      eyebrow: 'NEW COLLECTION — SOFT RADIANCE',
      title: 'Chạm Nhẹ Nắng Mới Cùng Rocky',
      desc: 'Bộ sưu tập mới với bảng màu pastel dịu mắt, dễ ứng dụng từ công sở đến dạo phố cuối tuần.',
      ctaText: 'Xem Bộ Sưu Tập',
      ctaHref: 'lookbook.html',
      image: 'assets/images/hero-2.jpg'
    }
  ],

  collections: [
    {
      id: 'soft-radiance',
      name: 'Soft Radiance',
      season: 'Xuân Hè 2026',
      desc: 'Những thiết kế mềm mại mang gam màu kem, xanh pastel và chất liệu thoáng nhẹ dưới nắng.',
      image: 'assets/images/prod-2.jpg',
      heroImage: 'assets/images/hero-2.jpg'
    },
    {
      id: 'modern-tailoring',
      name: 'Modern Tailoring',
      season: 'Công sở thanh lịch',
      desc: 'Blazer dáng lửng, quần suông và set vest tối giản mang đến phong thái tự tin cả ngày dài.',
      image: 'assets/images/prod-1.jpg',
      heroImage: 'assets/images/hero-1.jpg'
    },
    {
      id: 'daily-chic',
      name: 'Rocky Daily',
      season: 'Ứng dụng hàng ngày',
      desc: 'Cardigan dệt kim, áo kiểu và đầm suông linh hoạt phối nhanh mỗi sáng.',
      image: 'assets/images/prod-5.jpg',
      heroImage: 'assets/images/daily-2.jpg'
    },
    {
      id: 'evening-muse',
      name: 'Evening Muse',
      season: 'Tiệc nhẹ & Sự kiện',
      desc: 'Phom dáng tôn eo, chất lụa rũ và gam màu tối giản sang trọng cho buổi tối đáng nhớ.',
      image: 'assets/images/prod-4.jpg',
      heroImage: 'assets/images/daily-3.jpg'
    }
  ],

  products: [
    {
      id: 'rk-001',
      sku: 'RK260101',
      name: 'Set Blazer Linen Lửng & Quần Suông Clara',
      category: 'set-do',
      categoryName: 'Set đồ',
      collection: 'modern-tailoring',
      price: 1190000,
      oldPrice: 1390000,
      badges: ['-15%', 'NEW'],
      isNew: true,
      isBestSeller: true,
      sold: 428,
      rating: 4.9,
      reviewCount: 46,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: false }
      ],
      colors: [
        { name: 'Kem sữa', hex: '#EDE3D5', img: 'assets/images/prod-1.jpg' },
        { name: 'Be cát', hex: '#D8C3AE', img: 'assets/images/prod-6.jpg' }
      ],
      images: [
        'assets/images/prod-1.jpg',
        'assets/images/daily-2.jpg',
        'assets/images/prod-6.jpg',
        'assets/images/hero-1.jpg'
      ],
      description: 'Thiết kế set áo blazer dáng lửng kết hợp quần ống rộng cạp cao giúp kéo dài tỷ lệ đôi chân. Chất liệu linen pha cotton cao cấp đứng phom nhưng vẫn mềm mát suốt cả ngày.',
      material: '70% Linen tự nhiên, 30% Cotton mềm chống nhăn nhẹ.',
      care: 'Giặt tay nước lạnh hoặc giặt máy chế độ nhẹ trong túi giặt. Ủi hơi nước nhiệt độ trung bình.'
    },
    {
      id: 'rk-002',
      sku: 'RK260102',
      name: 'Đầm Midi Chữ A Tay Phồng Sky Breeze',
      category: 'dam',
      categoryName: 'Đầm',
      collection: 'soft-radiance',
      price: 690000,
      oldPrice: 890000,
      badges: ['-22%', 'NEW'],
      isNew: true,
      isBestSeller: true,
      sold: 614,
      rating: 4.9,
      reviewCount: 72,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Xanh phấn', hex: '#C6DCEB', img: 'assets/images/prod-2.jpg' },
        { name: 'Hồng gỗ', hex: '#CFA4A8', img: 'assets/images/daily-3.jpg' },
        { name: 'Kem nhạt', hex: '#F3ECE2', img: 'assets/images/daily-1.jpg' }
      ],
      images: [
        'assets/images/prod-2.jpg',
        'assets/images/daily-1.jpg',
        'assets/images/daily-3.jpg',
        'assets/images/hero-2.jpg'
      ],
      description: 'Đầm midi dáng chữ A thanh thoát với chi tiết chiết eo thắt nơ tôn dáng và tay ngắn phồng nhẹ che khuyết điểm bắp tay tinh tế.',
      material: 'Cotton Poplin Nhật mịn nhẹ, có lớp lót habutai thoáng khí.',
      care: 'Không dùng chất tẩy mạnh, phơi trong bóng râm để giữ màu xanh pastel bền đẹp.'
    },
    {
      id: 'rk-003',
      sku: 'RK260103',
      name: 'Set Áo Lụa Ngà & Chân Váy Xếp Ly Mocha',
      category: 'chan-vay',
      categoryName: 'Chân váy',
      collection: 'modern-tailoring',
      price: 850000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 235,
      rating: 4.8,
      reviewCount: 29,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Trắng ngà / Nâu', hex: '#8B6F5C', img: 'assets/images/prod-3.jpg' },
        { name: 'Kem', hex: '#ECE5D8', img: 'assets/images/prod-1.jpg' }
      ],
      images: [
        'assets/images/prod-3.jpg',
        'assets/images/daily-2.jpg',
        'assets/images/prod-1.jpg'
      ],
      description: 'Sự kết hợp chuẩn mực giữa áo sơ mi lụa mềm rũ và chân váy midi xếp ly bản nhỏ chuyển động uyển chuyển trong từng bước đi.',
      material: 'Lụa Tencel cao cấp kết hợp Tuytsi mỏng mềm.',
      care: 'Giặt tay nhẹ nhàng, treo thẳng bằng móc có kẹp để giữ nếp ly.'
    },
    {
      id: 'rk-004',
      sku: 'RK260104',
      name: 'Đầm Midi Cổ Vuông Tối Giản Noir Muse',
      category: 'dam',
      categoryName: 'Đầm',
      collection: 'evening-muse',
      price: 760000,
      oldPrice: 950000,
      badges: ['-20%', 'HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 812,
      rating: 5.0,
      reviewCount: 94,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: true }
      ],
      colors: [
        { name: 'Đen tuyền', hex: '#1C1C1E', img: 'assets/images/prod-4.jpg' },
        { name: 'Hồng tro', hex: '#C7969B', img: 'assets/images/daily-3.jpg' }
      ],
      images: [
        'assets/images/prod-4.jpg',
        'assets/images/daily-3.jpg',
        'assets/images/hero-2.jpg'
      ],
      description: 'Chiếc đầm đen kinh điển với đường cắt cổ vuông thanh lịch và dây vai mảnh, tôn trọn xương quai xanh mà vẫn giữ vẻ tinh tế sang trọng.',
      material: 'Vải chéo Ý co giãn nhẹ 2 chiều, giữ phom hoàn hảo.',
      care: 'Giặt khô hoặc giặt tay nước mát, lộn trái khi ủi.'
    },
    {
      id: 'rk-005',
      sku: 'RK260105',
      name: 'Áo Cardigan Dệt Kim Kẻ Ngang Parisian',
      category: 'ao',
      categoryName: 'Áo',
      collection: 'daily-chic',
      price: 540000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: true,
      sold: 509,
      rating: 4.8,
      reviewCount: 51,
      sizes: [
        { label: 'FS', inStock: true },
        { label: 'S', inStock: true },
        { label: 'M', inStock: true }
      ],
      colors: [
        { name: 'Kem kẻ Navy', hex: '#283655', img: 'assets/images/prod-5.jpg' },
        { name: 'Kem trơn', hex: '#EFE7DA', img: 'assets/images/daily-1.jpg' }
      ],
      images: [
        'assets/images/prod-5.jpg',
        'assets/images/daily-2.jpg',
        'assets/images/prod-1.jpg'
      ],
      description: 'Cardigan len sợi cotton mảnh thoáng mát, khoác nhẹ ngoài áo thun hoặc cài cúc mặc như áo kiểu đều chuẩn phong cách Pháp thanh lịch.',
      material: '100% Cotton Knit sợi mịn không xù lông.',
      care: 'Giặt tay và phơi ngang trên bề mặt phẳng để không bị giãn áo.'
    },
    {
      id: 'rk-006',
      sku: 'RK260106',
      name: 'Set Gile Không Tay & Quần Short Xếp Ly Blush',
      category: 'set-do',
      categoryName: 'Set đồ',
      collection: 'daily-chic',
      price: 680000,
      oldPrice: 850000,
      badges: ['-20%', 'NEW'],
      isNew: true,
      isBestSeller: true,
      sold: 388,
      rating: 4.9,
      reviewCount: 41,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: false }
      ],
      colors: [
        { name: 'Hồng be', hex: '#DFC7BF', img: 'assets/images/prod-6.jpg' },
        { name: 'Kem sáng', hex: '#EFE8DC', img: 'assets/images/prod-1.jpg' }
      ],
      images: [
        'assets/images/prod-6.jpg',
        'assets/images/prod-1.jpg',
        'assets/images/daily-1.jpg'
      ],
      description: 'Set đồ trẻ trung gồm áo vest gile cài nút trước cùng quần short cạp cao xếp ly tinh gọn, phù hợp dạo phố, đi cà phê hoặc du lịch.',
      material: 'Vải bố Hàn mềm mịn, đứng dáng, thấm hút tốt.',
      care: 'Giặt máy chế độ nhẹ ở 30°C, ủi nhiệt độ thấp.'
    },
    {
      id: 'rk-007',
      sku: 'RK260107',
      name: 'Đầm Linen Dạo Phố Nắng Sớm Saigon Morning',
      category: 'dam',
      categoryName: 'Đầm',
      collection: 'soft-radiance',
      price: 620000,
      oldPrice: null,
      badges: ['NEW'],
      isNew: true,
      isBestSeller: false,
      sold: 274,
      rating: 4.9,
      reviewCount: 33,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Trắng kem', hex: '#F4EDE1', img: 'assets/images/daily-1.jpg' },
        { name: 'Xanh pastel', hex: '#C6DCEB', img: 'assets/images/prod-2.jpg' }
      ],
      images: [
        'assets/images/daily-1.jpg',
        'assets/images/prod-2.jpg',
        'assets/images/hero-2.jpg'
      ],
      description: 'Đầm linen thoáng nhẹ cho những buổi cà phê sáng cuối tuần, thiết kế tối giản dễ phối cùng túi cói hoặc giày sandal bệt.',
      material: '100% Linen bột đã xử lý mềm.',
      care: 'Giặt tay nước lạnh, phơi tự nhiên bằng móc gỗ.'
    },
    {
      id: 'rk-008',
      sku: 'RK260108',
      name: 'Áo Lụa Tay Ngắn & Quần Tây Ống Suông Ivory',
      category: 'quan',
      categoryName: 'Quần',
      collection: 'modern-tailoring',
      price: 590000,
      oldPrice: 720000,
      badges: ['-18%', 'HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 645,
      rating: 4.9,
      reviewCount: 68,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Be ấm', hex: '#D6C6B2', img: 'assets/images/daily-2.jpg' },
        { name: 'Kem', hex: '#EDE3D5', img: 'assets/images/prod-1.jpg' }
      ],
      images: [
        'assets/images/daily-2.jpg',
        'assets/images/prod-3.jpg',
        'assets/images/prod-1.jpg'
      ],
      description: 'Quần tây ống suông xếp ly phía trước phối cùng áo lụa mềm màu ngà, item không thể thiếu trong tủ đồ công sở hiện đại.',
      material: 'Tuytsi cao cấp rũ mềm, không nhăn khi ngồi lâu.',
      care: 'Giặt máy trong túi giặt, ủi hơi nước giữ ly quần sắc nét.'
    },
    {
      id: 'rk-009',
      sku: 'RK260109',
      name: 'Đầm Lụa Satin Dự Tiệc Rose Mist',
      category: 'dam',
      categoryName: 'Đầm',
      collection: 'evening-muse',
      price: 890000,
      oldPrice: 1090000,
      badges: ['-18%', 'NEW'],
      isNew: true,
      isBestSeller: true,
      sold: 319,
      rating: 5.0,
      reviewCount: 37,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true }
      ],
      colors: [
        { name: 'Hồng phấn trầm', hex: '#C9989E', img: 'assets/images/daily-3.jpg' },
        { name: 'Đen', hex: '#1C1C1E', img: 'assets/images/prod-4.jpg' }
      ],
      images: [
        'assets/images/daily-3.jpg',
        'assets/images/prod-4.jpg',
        'assets/images/hero-2.jpg'
      ],
      description: 'Thiết kế đầm slip lụa satin ánh mờ tự nhiên cắt chéo ôm nhẹ theo đường cong cơ thể, lý tưởng cho tiệc tối và sự kiện.',
      material: 'Lụa Satin Hàn Quốc dày dặn không lộ đường may.',
      care: 'Giặt tay bằng nước giặt dịu nhẹ, không vắt xoắn mạnh.'
    },
    {
      id: 'rk-010',
      sku: 'RK260110',
      name: 'Quần Jeans Ống Đứng Cạp Cao Light Blue',
      category: 'quan',
      categoryName: 'Quần',
      collection: 'daily-chic',
      price: 560000,
      oldPrice: null,
      badges: ['HOT'],
      isNew: false,
      isBestSeller: true,
      sold: 720,
      rating: 4.8,
      reviewCount: 83,
      sizes: [
        { label: 'S', inStock: true },
        { label: 'M', inStock: true },
        { label: 'L', inStock: true },
        { label: 'XL', inStock: true }
      ],
      colors: [
        { name: 'Xanh wash nhạt', hex: '#9FB6CE', img: 'assets/images/prod-5.jpg' }
      ],
      images: [
        'assets/images/prod-5.jpg',
        'assets/images/daily-2.jpg',
        'assets/images/prod-6.jpg'
      ],
      description: 'Quần jeans cạp cao phom ống đứng che khuyết điểm chân và cực kỳ dễ phối cùng cardigan, áo sơ mi hay áo thun ôm.',
      material: '100% Cotton Denim mềm nhẹ, bền màu sau nhiều lần giặt.',
      care: 'Lộn trái trước khi giặt, không sấy nhiệt độ cao.'
    }
  ],

  dailyFeedbacks: [
    {
      handle: '@linhchi.daily',
      role: 'KOL Style',
      quote: '“Vải linen mát rượi, mặc đi cà phê sáng lên hình cực kỳ tôn da!”',
      image: 'assets/images/daily-1.jpg',
      productId: 'rk-007'
    },
    {
      handle: '@minhanh.ootd',
      role: 'KOC Fashion',
      quote: '“Quần ống suông của Rocky hack dáng đỉnh thật sự, mặc cả ngày không nhăn.”',
      image: 'assets/images/daily-2.jpg',
      productId: 'rk-008'
    },
    {
      handle: '@thao.ng',
      role: 'Khách hàng 5★',
      quote: '“Đầm satin mặc đi tiệc ai cũng hỏi mua ở đâu, đóng gói hộp chỉn chu.”',
      image: 'assets/images/daily-3.jpg',
      productId: 'rk-009'
    },
    {
      handle: '@han.closet',
      role: 'KOC Review',
      quote: '“Màu xanh phấn ở ngoài dịu mắt hơn cả ảnh, chọn đúng size M vừa in.”',
      image: 'assets/images/prod-2.jpg',
      productId: 'rk-002'
    },
    {
      handle: '@quynhtrang.vn',
      role: 'KOL Daily',
      quote: '“Set blazer kem này mặc đi làm hay đi gặp đối tác đều rất sang.”',
      image: 'assets/images/prod-1.jpg',
      productId: 'rk-001'
    },
    {
      handle: '@vy.minimal',
      role: 'Khách hàng 5★',
      quote: '“Cardigan kẻ ngang mềm mịn không ngứa, khoác đi du lịch siêu hợp.”',
      image: 'assets/images/prod-5.jpg',
      productId: 'rk-005'
    }
  ],

  stores: [
    {
      city: 'Hồ Chí Minh',
      name: 'ROCKY Flagship — Nguyễn Trãi',
      address: '128 Nguyễn Trãi, P. Bến Thành, Quận 1, TP. HCM',
      phone: '090 123 4567',
      hours: '09:30 – 22:00 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Hồ Chí Minh',
      name: 'ROCKY — Thảo Điền',
      address: '45 Xuân Thủy, P. Thảo Điền, TP. Thủ Đức, TP. HCM',
      phone: '090 123 4568',
      hours: '09:30 – 21:30 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Hà Nội',
      name: 'ROCKY — Bà Triệu',
      address: '215 Bà Triệu, Q. Hai Bà Trưng, Hà Nội',
      phone: '090 123 4569',
      hours: '09:30 – 22:00 (Hàng ngày)',
      status: 'Còn hàng'
    },
    {
      city: 'Đà Nẵng',
      name: 'ROCKY — Lê Duẩn',
      address: '162 Lê Duẩn, Q. Hải Châu, Đà Nẵng',
      phone: '090 123 4570',
      hours: '09:30 – 21:30 (Hàng ngày)',
      status: 'Sắp hết hàng'
    }
  ],

  reviews: [
    {
      author: 'Nguyễn Minh Thư',
      date: '12/12/2026',
      rating: 5,
      variant: 'Size M • Kem sữa',
      fit: 'Đúng kích thước',
      comment: 'Chất vải đẹp vượt mong đợi, đường may tỉ mỉ. Mình cao 1m60 nặng 50kg mặc size M rất vừa và thoải mái.'
    },
    {
      author: 'Trần Khánh Linh',
      date: '08/12/2026',
      rating: 5,
      variant: 'Size S • Xanh phấn',
      fit: 'Đúng kích thước',
      comment: 'Giao hàng siêu nhanh, hộp gói thơm và sang. Phom dáng tôn eo rất tinh tế, sẽ ủng hộ Rocky tiếp!'
    },
    {
      author: 'Lê Ngọc Anh',
      date: '02/12/2026',
      rating: 4,
      variant: 'Size L',
      fit: 'Hơi rộng nhẹ',
      comment: 'Mẫu đẹp giống hình 100%, bạn nào thích mặc ôm thì có thể cân nhắc lùi 1 size nhẹ nhé.'
    }
  ]
};
