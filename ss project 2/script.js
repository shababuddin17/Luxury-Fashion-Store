"use strict";

// ================================================================
// PRODUCT DATA – 50+ fashion items
// ================================================================
const PRODUCTS = [{
    id: 1,
    name: "Oversized Silk Shirt",
    brand: "AURELIX",
    category: "Men",
    description: "Luxurious oversized silk shirt with a relaxed fit. Perfect for making a bold statement.",
    price: 8499,
    discount: 35,
    rating: 4.8,
    stock: 45,
    images: [],
    badge: "Sale",
    tags: ["premium", "limited"]
}, {
    id: 2,
    name: "Aurelix Runner V2",
    brand: "AURELIX",
    category: "Sneakers",
    description: "Performance-driven sneakers with a futuristic design. Engineered for comfort and style.",
    price: 14999,
    discount: 0,
    rating: 4.9,
    stock: 28,
    images: [],
    badge: "New",
    tags: ["sneakers", "limited"]
}, {
    id: 3,
    name: "Chronograph Watch",
    brand: "AURELIX",
    category: "Accessories",
    description: "Premium chronograph watch with a stainless steel case and Italian leather strap.",
    price: 24999,
    discount: 29,
    rating: 4.7,
    stock: 15,
    images: [],
    badge: "Sale",
    tags: ["luxury", "watch"]
}, {
    id: 4,
    name: "Tailored Blazer",
    brand: "AURELIX",
    category: "Men",
    description: "Sharp tailored blazer with a modern slim fit. Perfect for the boardroom and beyond.",
    price: 18999,
    discount: 15,
    rating: 4.6,
    stock: 22,
    images: [],
    badge: "",
    tags: ["premium", "formal"]
}, {
    id: 5,
    name: "Silk Evening Dress",
    brand: "AURELIX",
    category: "Women",
    description: "Elegant silk evening dress with a flowing silhouette. Designed to captivate.",
    price: 15999,
    discount: 20,
    rating: 4.8,
    stock: 18,
    images: [],
    badge: "",
    tags: ["premium", "evening"]
}, {
    id: 6,
    name: "Leather Crossbody Bag",
    brand: "AURELIX",
    category: "Accessories",
    description: "Handcrafted leather crossbody bag with gold-tone hardware. A timeless accessory.",
    price: 8999,
    discount: 10,
    rating: 4.5,
    stock: 35,
    images: [],
    badge: "",
    tags: ["leather", "bag"]
}, {
    id: 7,
    name: "Classic Oxford Shirt",
    brand: "AURELIX",
    category: "Men",
    description: "Premium cotton Oxford shirt with a tailored fit. Essential for every wardrobe.",
    price: 5999,
    discount: 0,
    rating: 4.4,
    stock: 50,
    images: [],
    badge: "New",
    tags: ["formal", "classic"]
}, {
    id: 8,
    name: "Aviator Sunglasses",
    brand: "AURELIX",
    category: "Accessories",
    description: "Classic aviator sunglasses with polarized lenses and gold-tone frames.",
    price: 7499,
    discount: 25,
    rating: 4.3,
    stock: 40,
    images: [],
    badge: "Sale",
    tags: ["sunglasses", "classic"]
}, {
    id: 9,
    name: "Premium Leather Belt",
    brand: "AURELIX",
    category: "Accessories",
    description: "Full-grain leather belt with a polished buckle. Made to last.",
    price: 3999,
    discount: 0,
    rating: 4.2,
    stock: 60,
    images: [],
    badge: "",
    tags: ["leather", "accessory"]
}, {
    id: 10,
    name: "Luxury Hoodie",
    brand: "AURELIX",
    category: "Men",
    description: "Premium cotton-blend hoodie with a relaxed fit and embroidered logo.",
    price: 7999,
    discount: 15,
    rating: 4.7,
    stock: 30,
    images: [],
    badge: "",
    tags: ["streetwear", "comfort"]
}, {
    id: 11,
    name: "Designer Sneakers",
    brand: "AURELIX",
    category: "Sneakers",
    description: "High-top designer sneakers with a sculptural sole and premium leather upper.",
    price: 19999,
    discount: 10,
    rating: 4.9,
    stock: 12,
    images: [],
    badge: "Limited",
    tags: ["sneakers", "designer"]
}, {
    id: 12,
    name: "Cashmere Scarf",
    brand: "AURELIX",
    category: "Accessories",
    description: "Pure cashmere scarf with a subtle herringbone pattern. Luxurious warmth.",
    price: 6999,
    discount: 0,
    rating: 4.3,
    stock: 25,
    images: [],
    badge: "New",
    tags: ["cashmere", "winter"]
}, {
    id: 13,
    name: "Tailored Trousers",
    brand: "AURELIX",
    category: "Men",
    description: "Wool-blend tailored trousers with a clean, modern silhouette.",
    price: 8999,
    discount: 12,
    rating: 4.4,
    stock: 30,
    images: [],
    badge: "",
    tags: ["formal", "tailored"]
}, {
    id: 14,
    name: "Embroidered Kurta",
    brand: "AURELIX",
    category: "Men",
    description: "Hand-embroidered kurta in premium cotton silk. Perfect for festive occasions.",
    price: 9999,
    discount: 18,
    rating: 4.6,
    stock: 20,
    images: [],
    badge: "",
    tags: ["ethnic", "handmade"]
}, {
    id: 15,
    name: "Designer Saree",
    brand: "AURELIX",
    category: "Women",
    description: "Handwoven silk saree with intricate zari work. A masterpiece of craftsmanship.",
    price: 24999,
    discount: 25,
    rating: 4.9,
    stock: 8,
    images: [],
    badge: "Exclusive",
    tags: ["saree", "handmade"]
}, {
    id: 16,
    name: "Leather Jacket",
    brand: "AURELIX",
    category: "Men",
    description: "Genuine leather jacket with a biker-inspired design. Edgy and timeless.",
    price: 22999,
    discount: 20,
    rating: 4.8,
    stock: 14,
    images: [],
    badge: "Sale",
    tags: ["leather", "biker"]
}, {
    id: 17,
    name: "Pearl Necklace",
    brand: "AURELIX",
    category: "Accessories",
    description: "Elegant pearl necklace with a 14k gold clasp. Classic sophistication.",
    price: 12999,
    discount: 0,
    rating: 4.5,
    stock: 18,
    images: [],
    badge: "",
    tags: ["jewelry", "pearl"]
}, {
    id: 18,
    name: "Performance Joggers",
    brand: "AURELIX",
    category: "Men",
    description: "High-performance joggers with moisture-wicking fabric and tapered fit.",
    price: 4999,
    discount: 0,
    rating: 4.2,
    stock: 45,
    images: [],
    badge: "New",
    tags: ["sportswear", "comfort"]
}, {
    id: 19,
    name: "Luxury Scent",
    brand: "AURELIX",
    category: "Accessories",
    description: "A signature fragrance with notes of oud, amber, and bergamot.",
    price: 8999,
    discount: 15,
    rating: 4.6,
    stock: 32,
    images: [],
    badge: "",
    tags: ["fragrance", "luxury"]
}, {
    id: 20,
    name: "Designer Handbag",
    brand: "AURELIX",
    category: "Accessories",
    description: "Structured handbag in Italian leather with gold-tone hardware.",
    price: 18999,
    discount: 10,
    rating: 4.7,
    stock: 10,
    images: [],
    badge: "",
    tags: ["handbag", "leather"]
}, {
    id: 21,
    name: "Wool Overcoat",
    brand: "AURELIX",
    category: "Men",
    description: "Italian wool overcoat with a double-breasted design. Winter elegance.",
    price: 27999,
    discount: 30,
    rating: 4.8,
    stock: 8,
    images: [],
    badge: "Sale",
    tags: ["winter", "premium"]
}, {
    id: 22,
    name: "Silk Kimono",
    brand: "AURELIX",
    category: "Women",
    description: "Luxurious silk kimono with hand-painted floral motifs. Artful elegance.",
    price: 11999,
    discount: 0,
    rating: 4.4,
    stock: 15,
    images: [],
    badge: "New",
    tags: ["silk", "artisanal"]
}, {
    id: 23,
    name: "Slim Wallet",
    brand: "AURELIX",
    category: "Accessories",
    description: "Minimalist leather wallet with RFID-blocking technology.",
    price: 2999,
    discount: 0,
    rating: 4.3,
    stock: 70,
    images: [],
    badge: "",
    tags: ["leather", "wallet"]
}, {
    id: 24,
    name: "Tactical Backpack",
    brand: "AURELIX",
    category: "Accessories",
    description: "Durable tactical backpack with multiple compartments and a sleek design.",
    price: 7999,
    discount: 12,
    rating: 4.5,
    stock: 22,
    images: [],
    badge: "",
    tags: ["backpack", "urban"]
}, {
    id: 25,
    name: "Merino Wool Sweater",
    brand: "AURELIX",
    category: "Men",
    description: "100% Merino wool sweater with a classic crew neck. Timeless comfort.",
    price: 6999,
    discount: 0,
    rating: 4.4,
    stock: 35,
    images: [],
    badge: "",
    tags: ["wool", "classic"]
}, {
    id: 26,
    name: "Floral Maxi Dress",
    brand: "AURELIX",
    category: "Women",
    description: "Flowing maxi dress with a vibrant floral print and adjustable straps.",
    price: 8999,
    discount: 20,
    rating: 4.6,
    stock: 20,
    images: [],
    badge: "Sale",
    tags: ["dress", "print"]
}, {
    id: 27,
    name: "Cufflinks Set",
    brand: "AURELIX",
    category: "Accessories",
    description: "Premium cufflinks set with a sleek geometric design in sterling silver.",
    price: 3999,
    discount: 0,
    rating: 4.2,
    stock: 45,
    images: [],
    badge: "",
    tags: ["accessory", "formal"]
}, {
    id: 28,
    name: "Canvas Tote",
    brand: "AURELIX",
    category: "Accessories",
    description: "Durable canvas tote bag with leather handles. Perfect for everyday use.",
    price: 3499,
    discount: 0,
    rating: 4.1,
    stock: 55,
    images: [],
    badge: "",
    tags: ["tote", "canvas"]
}, {
    id: 29,
    name: "Leather Driving Shoes",
    brand: "AURELIX",
    category: "Men",
    description: "Hand-stitched leather driving shoes with a rubber sole. Casual luxury.",
    price: 9999,
    discount: 15,
    rating: 4.5,
    stock: 18,
    images: [],
    badge: "",
    tags: ["shoes", "leather"]
}, {
    id: 30,
    name: "Silk Tie",
    brand: "AURELIX",
    category: "Accessories",
    description: "Handcrafted silk tie with a subtle jacquard pattern. Sophisticated detailing.",
    price: 2499,
    discount: 0,
    rating: 4.3,
    stock: 60,
    images: [],
    badge: "",
    tags: ["tie", "silk"]
}, {
    id: 31,
    name: "Bomber Jacket",
    brand: "AURELIX",
    category: "Men",
    description: "Classic bomber jacket with a modern twist. Ribbed cuffs and a relaxed fit.",
    price: 12999,
    discount: 10,
    rating: 4.6,
    stock: 12,
    images: [],
    badge: "",
    tags: ["jacket", "streetwear"]
}, {
    id: 32,
    name: "Gold Hoop Earrings",
    brand: "AURELIX",
    category: "Accessories",
    description: "14k gold hoop earrings with a contemporary oversized silhouette.",
    price: 7999,
    discount: 0,
    rating: 4.5,
    stock: 25,
    images: [],
    badge: "New",
    tags: ["jewelry", "gold"]
}, {
    id: 33,
    name: "Track Suit",
    brand: "AURELIX",
    category: "Men",
    description: "Premium track suit with a relaxed fit and contrasting stripes.",
    price: 10999,
    discount: 18,
    rating: 4.4,
    stock: 20,
    images: [],
    badge: "",
    tags: ["sportswear", "streetwear"]
}, {
    id: 34,
    name: "Wool Beanie",
    brand: "AURELIX",
    category: "Accessories",
    description: "Soft wool beanie with a fold-over cuff. Essential winter accessory.",
    price: 1999,
    discount: 0,
    rating: 4.1,
    stock: 65,
    images: [],
    badge: "",
    tags: ["winter", "beanie"]
}, {
    id: 35,
    name: "Designer Jeans",
    brand: "AURELIX",
    category: "Men",
    description: "Premium denim jeans with a modern slim taper. Perfectly distressed.",
    price: 7999,
    discount: 12,
    rating: 4.6,
    stock: 30,
    images: [],
    badge: "",
    tags: ["denim", "casual"]
}, {
    id: 36,
    name: "Silk Pajama Set",
    brand: "AURELIX",
    category: "Women",
    description: "Luxurious silk pajama set with a satin finish. Elegant comfort.",
    price: 9999,
    discount: 20,
    rating: 4.7,
    stock: 15,
    images: [],
    badge: "",
    tags: ["sleepwear", "silk"]
}, {
    id: 37,
    name: "Leather Backpack",
    brand: "AURELIX",
    category: "Accessories",
    description: "Full-grain leather backpack with a minimalist design and brass hardware.",
    price: 14999,
    discount: 0,
    rating: 4.6,
    stock: 10,
    images: [],
    badge: "New",
    tags: ["leather", "backpack"]
}, {
    id: 38,
    name: "Athletic Socks",
    brand: "AURELIX",
    category: "Accessories",
    description: "Performance athletic socks with arch support and moisture control.",
    price: 999,
    discount: 0,
    rating: 4.0,
    stock: 100,
    images: [],
    badge: "",
    tags: ["socks", "sportswear"]
}, {
    id: 39,
    name: "Trench Coat",
    brand: "AURELIX",
    category: "Women",
    description: "Classic trench coat in a premium cotton blend. Timeless sophistication.",
    price: 18999,
    discount: 25,
    rating: 4.8,
    stock: 8,
    images: [],
    badge: "Sale",
    tags: ["coat", "classic"]
}, {
    id: 40,
    name: "Polo Shirt",
    brand: "AURELIX",
    category: "Men",
    description: "Premium pique polo shirt with a tailored fit and embroidered logo.",
    price: 4499,
    discount: 0,
    rating: 4.3,
    stock: 50,
    images: [],
    badge: "",
    tags: ["polo", "casual"]
}, {
    id: 41,
    name: "Chain Necklace",
    brand: "AURELIX",
    category: "Accessories",
    description: "Sterling silver chain necklace with a bold link design. Statement piece.",
    price: 5999,
    discount: 0,
    rating: 4.4,
    stock: 20,
    images: [],
    badge: "",
    tags: ["jewelry", "silver"]
}, {
    id: 42,
    name: "Running Shorts",
    brand: "AURELIX",
    category: "Men",
    description: "Lightweight running shorts with a built-in liner and reflective details.",
    price: 2999,
    discount: 0,
    rating: 4.1,
    stock: 55,
    images: [],
    badge: "",
    tags: ["sportswear", "running"]
}, {
    id: 43,
    name: "Wool Scarf",
    brand: "AURELIX",
    category: "Accessories",
    description: "Premium wool scarf with a classic plaid pattern. Warm and stylish.",
    price: 3999,
    discount: 0,
    rating: 4.2,
    stock: 30,
    images: [],
    badge: "",
    tags: ["wool", "winter"]
}, {
    id: 44,
    name: "Cargo Pants",
    brand: "AURELIX",
    category: "Men",
    description: "Utility cargo pants with a modern slim fit and multiple pockets.",
    price: 6999,
    discount: 0,
    rating: 4.4,
    stock: 25,
    images: [],
    badge: "New",
    tags: ["cargo", "streetwear"]
}, {
    id: 45,
    name: "Silk Scarf",
    brand: "AURELIX",
    category: "Accessories",
    description: "Pure silk scarf with a hand-rolled edge and vibrant abstract print.",
    price: 4499,
    discount: 0,
    rating: 4.3,
    stock: 28,
    images: [],
    badge: "",
    tags: ["silk", "accessory"]
}, {
    id: 46,
    name: "Leather Gloves",
    brand: "AURELIX",
    category: "Accessories",
    description: "Soft leather gloves with a cashmere lining. Luxurious warmth.",
    price: 5499,
    discount: 0,
    rating: 4.2,
    stock: 18,
    images: [],
    badge: "",
    tags: ["leather", "winter"]
}, {
    id: 47,
    name: "Hooded Sweatshirt",
    brand: "AURELIX",
    category: "Women",
    description: "Oversized hooded sweatshirt with a soft fleece lining. Casual comfort.",
    price: 5999,
    discount: 10,
    rating: 4.4,
    stock: 32,
    images: [],
    badge: "",
    tags: ["sweatshirt", "casual"]
}, {
    id: 48,
    name: "Sunglasses Case",
    brand: "AURELIX",
    category: "Accessories",
    description: "Hard-shell sunglasses case with a soft interior and sleek design.",
    price: 1499,
    discount: 0,
    rating: 4.0,
    stock: 48,
    images: [],
    badge: "",
    tags: ["case", "sunglasses"]
}, {
    id: 49,
    name: "Formal Belt",
    brand: "AURELIX",
    category: "Accessories",
    description: "Premium formal belt with a brushed buckle and smooth leather finish.",
    price: 3499,
    discount: 0,
    rating: 4.2,
    stock: 40,
    images: [],
    badge: "",
    tags: ["belt", "formal"]
}, {
    id: 50,
    name: "Blazer Dress",
    brand: "AURELIX",
    category: "Women",
    description: "Blazer-inspired dress with a cinched waist and structured shoulders.",
    price: 13999,
    discount: 20,
    rating: 4.7,
    stock: 12,
    images: [],
    badge: "",
    tags: ["dress", "structured"]
}];

// ================================================================
// APP STATE
// ================================================================
const App = {
    cart: JSON.parse(localStorage.getItem('aurelix_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('aurelix_wishlist') || '[]'),
    currentPage: 'home',
    currentProduct: null,
    theme: localStorage.getItem('aurelix_theme') || 'dark',
};

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true, offset: 80 });

    // Apply theme
    applyTheme(App.theme);

    // Render
    renderFeaturedProducts();
    renderShopProducts();
    updateCartBadge();
    updateWishlistBadge();

    // Loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 600);

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        document.getElementById('scrollProgress').style.width = (scrollTop / docHeight * 100) + '%';
        document.getElementById('backToTop').classList.toggle('show', scrollTop > 500);
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('Message sent! We\'ll get back to you soon.', 'fas fa-check-circle');
        this.reset();
    });

    // Checkout form
    document.getElementById('checkoutForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('chName');
        const email = document.getElementById('chEmail');
        const address = document.getElementById('chAddress');
        let valid = true;
        if (!name.value.trim()) { name.classList.add('is-invalid');
            valid = false; } else name.classList.remove('is-invalid');
        if (!email.value.trim() || !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { email.classList.add('is-invalid');
            valid = false; } else email.classList.remove('is-invalid');
        if (!address.value.trim()) { address.classList.add('is-invalid');
            valid = false; } else address.classList.remove('is-invalid');
        if (valid) {
            showToast('🎉 Order placed successfully! Thank you for shopping with AURELIX.', 'fas fa-trophy');
            App.cart = [];
            localStorage.setItem('aurelix_cart', JSON.stringify(App.cart));
            updateCartBadge();
            navigateTo('home');
            this.reset();
        }
    });

    // Cursor ring
    const ring = document.getElementById('cursorRing');
    document.addEventListener('mousemove', function(e) {
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
        ring.classList.add('show');
    });
    document.addEventListener('mouseleave', function() {
        ring.classList.remove('show');
    });
    document.querySelectorAll('button, a, .product-card, .category-card').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    // Nav link active
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.navbar .nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// ================================================================
// THEME
// ================================================================
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (theme === 'light') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
    localStorage.setItem('aurelix_theme', theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    App.theme = next;
}

// ================================================================
// NAVIGATION
// ================================================================
function navigateTo(page) {
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    document.querySelectorAll('.navbar .nav-link').forEach(l => l.classList.remove('active'));
    const navLink = document.querySelector(`.navbar .nav-link[data-page="${page}"]`);
    if (navLink) navLink.classList.add('active');

    App.currentPage = page;

    const menu = document.querySelector('.navbar-collapse');
    if (menu?.classList.contains('show')) {
        document.querySelector('.navbar-toggler')?.click();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh dynamic content
    if (page === 'shop') renderShopProducts();
    if (page === 'cart') renderCart();
    if (page === 'wishlist') renderWishlist();
    if (page === 'checkout') updateCheckoutSummary();
}

// ================================================================
// RENDER PRODUCTS
// ================================================================
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featured = PRODUCTS.slice(0, 8);
    container.innerHTML = featured.map(p => renderProductCard(p)).join('');
}

let filteredProducts = [...PRODUCTS];

function renderShopProducts() {
    const container = document.getElementById('shopProducts');
    container.innerHTML = filteredProducts.map(p => renderProductCard(p)).join('');
}

function renderProductCard(product) {
    const discountPrice = product.discount > 0 ? Math.round(product.price * (1 - product.discount / 100)) : product
    .price;
    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');
    const badge = product.badge || '';
    const badgeClass = product.discount > 0 ? 'discount' : product.badge === 'New' ? 'new' : '';

    return `
            <div class="product-card" onclick="viewProduct(${product.id})" data-aos="fade-up" data-aos-delay="${Math.random() * 200}">
                <div class="image-wrap">
                    <div style="width:100%;height:100%;background:linear-gradient(135deg,var(--bg-card),var(--bg-card-hover));display:flex;align-items:center;justify-content:center;font-size:4rem;color:rgba(255,255,255,0.04);">
                        <i class="fas fa-${product.category === 'Men' ? 'user-tie' : product.category === 'Women' ? 'female' : product.category === 'Sneakers' ? 'shoe-prints' : 'gem'}"></i>
                    </div>
                    ${badge ? `<span class="badge-tag ${badgeClass}">${badge}</span>` : ''}
                    ${product.discount > 0 ? `<span class="badge-tag discount">-${product.discount}%</span>` : ''}
                    <div class="actions">
                        <button onclick="event.stopPropagation();toggleWishlist(${product.id})" aria-label="Wishlist">
                            <i class="fas fa-${isInWishlist(product.id) ? 'solid' : 'regular'} fa-heart"></i>
                        </button>
                        <button onclick="event.stopPropagation();addToCart(${product.id})" aria-label="Add to cart">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button onclick="event.stopPropagation();viewProduct(${product.id})" aria-label="Quick view">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div class="body">
                    <div class="brand">${product.brand}</div>
                    <div class="name">${product.name}</div>
                    <div class="rating"><i class="fas fa-star" style="color:#F59E0B;"></i> ${product.rating}</div>
                    <div class="price">₹${discountPrice.toLocaleString()} ${product.discount > 0 ? `<span class="old">₹${product.price.toLocaleString()}</span>` : ''}</div>
                </div>
            </div>
        `;
}

// ================================================================
// FILTERS
// ================================================================
function applyFilters() {
    const category = document.getElementById('filterCategory').value;
    const sort = document.getElementById('filterSort').value;
    const maxPrice = parseInt(document.getElementById('filterPrice').value);

    document.getElementById('priceDisplay').textContent = '₹' + maxPrice.toLocaleString();

    let filtered = [...PRODUCTS];

    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    filtered = filtered.filter(p => p.price <= maxPrice);

    switch (sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default:
            // featured
            break;
    }

    filteredProducts = filtered;
    renderShopProducts();
}

function resetFilters() {
    document.getElementById('filterCategory').value = 'all';
    document.getElementById('filterSort').value = 'featured';
    document.getElementById('filterPrice').value = '50000';
    document.getElementById('priceDisplay').textContent = '₹50,000';
    filteredProducts = [...PRODUCTS];
    renderShopProducts();
}

function filterCategory(cat) {
    document.getElementById('filterCategory').value = cat;
    applyFilters();
    navigateTo('shop');
}

// ================================================================
// PRODUCT VIEW
// ================================================================
function viewProduct(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    App.currentProduct = product;
    const discountPrice = product.discount > 0 ? Math.round(product.price * (1 - product.discount / 100)) : product
    .price;

    const container = document.getElementById('productDetailContainer');
    container.innerHTML = `
            <div class="col-lg-6">
                <div style="background:var(--bg-card);border-radius:var(--radius);padding:2rem;border:1px solid var(--border);aspect-ratio:1/1.1;display:flex;align-items:center;justify-content:center;font-size:6rem;color:rgba(255,255,255,0.04);">
                    <i class="fas fa-${product.category === 'Men' ? 'user-tie' : product.category === 'Women' ? 'female' : product.category === 'Sneakers' ? 'shoe-prints' : 'gem'}"></i>
                </div>
            </div>
            <div class="col-lg-6">
                <div style="background:var(--bg-card);border-radius:var(--radius);padding:2rem;border:1px solid var(--border);">
                    <div style="display:flex;gap:0.5rem;flex-wrap:margin-bottom:0.5rem;">
                        <span style="background:rgba(109,40,217,0.06);color:var(--accent);padding:0.1rem 0.8rem;border-radius:50px;font-size:0.7rem;">${product.brand}</span>
                        ${product.badge ? `<span style="background:rgba(34,211,238,0.06);color:var(--accent);padding:0.1rem 0.8rem;border-radius:50px;font-size:0.7rem;">${product.badge}</span>` : ''}
                    </div>
                    <h3 style="font-family:var(--font-heading);font-weight:700;">${product.name}</h3>
                    <div style="display:flex;align-items:center;gap:0.5rem;margin:0.5rem 0;">
                        <span style="color:#F59E0B;">★ ${product.rating}</span>
                        <span style="color:var(--text-muted);font-size:0.8rem;">(${Math.floor(Math.random() * 500 + 100)} reviews)</span>
                    </div>
                    <p style="color:var(--text-secondary);margin:0.8rem 0;">${product.description}</p>
                    <div style="display:flex;align-items:center;gap:0.8rem;margin:1rem 0;">
                        <span style="font-size:2rem;font-weight:700;color:var(--accent);">₹${discountPrice.toLocaleString()}</span>
                        ${product.discount > 0 ? `<span style="font-size:1.1rem;color:var(--text-muted);text-decoration:line-through;">₹${product.price.toLocaleString()}</span>` : ''}
                        ${product.discount > 0 ? `<span style="background:rgba(34,211,238,0.06);color:var(--accent);padding:0.1rem 0.8rem;border-radius:50px;font-size:0.8rem;">-${product.discount}%</span>` : ''}
                    </div>
                    <div style="display:flex;gap:0.8rem;flex-wrap:wrap;margin:1rem 0;">
                        <span style="font-size:0.8rem;color:var(--text-muted);"><i class="fas fa-box"></i> ${product.stock} in stock</span>
                        <span style="font-size:0.8rem;color:var(--text-muted);"><i class="fas fa-tag"></i> ${product.tags.join(', ')}</span>
                    </div>
                    <div style="display:flex;gap:0.8rem;flex-wrap:wrap;margin-top:1.5rem;">
                        <button class="btn-primary-custom" onclick="addToCart(${product.id});showToast('Added to cart!', 'fas fa-check-circle');"><span><i class="fas fa-shopping-bag"></i> Add to Cart</span></button>
                        <button class="btn-outline-custom" onclick="toggleWishlist(${product.id})"><i class="fas fa-heart"></i> ${isInWishlist(product.id) ? 'Remove from' : 'Add to'} Wishlist</button>
                        <button class="btn-outline-custom" onclick="navigateTo('shop')"><i class="fas fa-arrow-left"></i> Back</button>
                    </div>
                </div>
            </div>
        `;

    navigateTo('product');
}

// ================================================================
// CART
// ================================================================
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = App.cart.find(item => item.id === id);
    if (existing) {
        existing.qty = (existing.qty || 1) + 1;
    } else {
        App.cart.push({ id: product.id, qty: 1, price: product.price, discount: product.discount });
    }

    localStorage.setItem('aurelix_cart', JSON.stringify(App.cart));
    updateCartBadge();
    if (App.currentPage === 'cart') renderCart();
    showToast(`${product.name} added to cart!`, 'fas fa-check-circle');
}

function removeFromCart(id) {
    App.cart = App.cart.filter(item => item.id !== id);
    localStorage.setItem('aurelix_cart', JSON.stringify(App.cart));
    updateCartBadge();
    renderCart();
}

function updateCartQty(id, delta) {
    const item = App.cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, (item.qty || 1) + delta);
    localStorage.setItem('aurelix_cart', JSON.stringify(App.cart));
    renderCart();
    updateCartBadge();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const summary = document.getElementById('cartSummary');

    if (App.cart.length === 0) {
        container.innerHTML = `
                <div style="text-align:center;padding:3rem 0;">
                    <div style="font-size:4rem;color:var(--text-muted);margin-bottom:1rem;"><i class="fas fa-shopping-bag"></i></div>
                    <h5>Your bag is empty</h5>
                    <p style="color:var(--text-secondary);">Start shopping and add some luxury to your life.</p>
                    <button class="btn-primary-custom mt-3" onclick="navigateTo('shop')"><span><i class="fas fa-arrow-right"></i> Shop Now</span></button>
                </div>
            `;
        summary.innerHTML = `<p style="color:var(--text-muted);">No items in your bag.</p>`;
        return;
    }

    let total = 0;
    let itemsHtml = '';

    App.cart.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (!product) return;
        const price = product.discount > 0 ? Math.round(product.price * (1 - product.discount / 100)) : product
        .price;
        const subtotal = price * item.qty;
        total += subtotal;

        itemsHtml += `
                <div class="cart-item">
                    <div class="img" style="background:linear-gradient(135deg,var(--bg-card),var(--bg-card-hover));border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:2rem;color:rgba(255,255,255,0.04);">
                        <i class="fas fa-${product.category === 'Men' ? 'user-tie' : product.category === 'Women' ? 'female' : product.category === 'Sneakers' ? 'shoe-prints' : 'gem'}"></i>
                    </div>
                    <div class="info">
                        <div class="name">${product.name}</div>
                        <div class="brand" style="font-size:0.7rem;color:var(--text-muted);">${product.brand}</div>
                        <div class="price">₹${price.toLocaleString()} × ${item.qty}</div>
                    </div>
                    <div class="qty-control">
                        <button onclick="updateCartQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
                </div>
            `;
    });

    container.innerHTML = itemsHtml;

    const shipping = total > 10000 ? 0 : 499;
    const tax = Math.round(total * 0.12);
    const grandTotal = total + shipping + tax;

    summary.innerHTML = `
            <div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Subtotal</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Shipping</span>
                <span>${shipping === 0 ? 'Free' : '₹' + shipping.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Tax (12%)</span>
                <span>₹${tax.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.8rem 0;font-size:1.2rem;font-weight:700;">
                <span>Total</span>
                <span style="color:var(--accent);">₹${grandTotal.toLocaleString()}</span>
            </div>
            <div style="font-size:0.7rem;color:var(--text-muted);margin-top:0.5rem;">
                <i class="fas fa-truck"></i> ${shipping === 0 ? 'Free shipping applied' : 'Free shipping above ₹10,000'}
            </div>
        `;
}

function updateCartBadge() {
    const total = App.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.getElementById('cartBadge').textContent = total;
}

// ================================================================
// WISHLIST
// ================================================================
function toggleWishlist(id) {
    const index = App.wishlist.indexOf(id);
    if (index > -1) {
        App.wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'fas fa-heart');
    } else {
        App.wishlist.push(id);
        showToast('Added to wishlist!', 'fas fa-heart');
    }
    localStorage.setItem('aurelix_wishlist', JSON.stringify(App.wishlist));
    updateWishlistBadge();
    if (App.currentPage === 'wishlist') renderWishlist();
    if (App.currentPage === 'shop') renderShopProducts();
    if (App.currentPage === 'product' && App.currentProduct) viewProduct(App.currentProduct.id);
}

function isInWishlist(id) {
    return App.wishlist.includes(id);
}

function renderWishlist() {
    const container = document.getElementById('wishlistContainer');

    if (App.wishlist.length === 0) {
        container.innerHTML = `
                <div class="wishlist-empty">
                    <div class="icon"><i class="fas fa-heart"></i></div>
                    <h5>Your wishlist is empty</h5>
                    <p style="color:var(--text-secondary);">Save your favorite pieces and come back later.</p>
                    <button class="btn-primary-custom mt-3" onclick="navigateTo('shop')"><span><i class="fas fa-arrow-right"></i> Explore Collection</span></button>
                </div>
            `;
        return;
    }

    const items = App.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    container.innerHTML = `
            <div class="products-grid">
                ${items.map(p => renderProductCard(p)).join('')}
            </div>
        `;
}

function updateWishlistBadge() {
    document.getElementById('wishlistBadge').textContent = App.wishlist.length;
}

// ================================================================
// CHECKOUT SUMMARY
// ================================================================
function updateCheckoutSummary() {
    const container = document.getElementById('checkoutSummary');

    if (App.cart.length === 0) {
        container.innerHTML = `<p style="color:var(--text-muted);">Your cart is empty.</p>`;
        return;
    }

    let total = 0;
    App.cart.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (!product) return;
        const price = product.discount > 0 ? Math.round(product.price * (1 - product.discount / 100)) : product
        .price;
        total += price * item.qty;
    });

    const shipping = total > 10000 ? 0 : 499;
    const tax = Math.round(total * 0.12);
    const grandTotal = total + shipping + tax;

    container.innerHTML = `
            <div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Items</span>
                <span>${App.cart.reduce((s, i) => s + i.qty, 0)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Subtotal</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Shipping</span>
                <span>${shipping === 0 ? 'Free' : '₹' + shipping.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.3rem 0;border-bottom:1px solid var(--border);">
                <span style="color:var(--text-secondary);">Tax (12%)</span>
                <span>₹${tax.toLocaleString()}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:0.8rem 0;font-size:1.1rem;font-weight:700;">
                <span>Total</span>
                <span style="color:var(--accent);">₹${grandTotal.toLocaleString()}</span>
            </div>
        `;
}

// ================================================================
// TOAST
// ================================================================
function showToast(message, icon = 'fas fa-info-circle') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast-custom';
    toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(30px)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ================================================================
// KEYBOARD SHORTCUTS
// ================================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const menu = document.querySelector('.navbar-collapse');
        if (menu?.classList.contains('show')) document.querySelector('.navbar-toggler')?.click();
    }
});

console.log('🚀 AURELIX — Crafted For The Bold.');
console.log('✨ Premium fashion e-commerce platform loaded.');