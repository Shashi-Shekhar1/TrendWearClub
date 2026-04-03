/* ═══════════════════════════════════════════════════════
   STYLE BUFFER — Core JavaScript
   Product data, Cart, Wishlist, Rendering, Interactions
   ═══════════════════════════════════════════════════════ */

/* ─── Product Data ─── */
const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Black Graphic Tee",
    category: "graphic",
    price: 1299,
    originalPrice: 1999,
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.5,
    reviews: 128,
    badge: "hot",
    image: "assets/img/product-1.png",
    description: "Bold oversized fit with striking abstract geometric graphics. Made from 100% premium combed cotton for an ultra-soft feel. Drop shoulders and extended length for that effortless streetwear silhouette.",
    features: ["100% Combed Cotton", "Drop Shoulder Fit", "Screen Printed Graphics", "Pre-shrunk Fabric"]
  },
  {
    id: 2,
    name: "Minimal White Classic Tee",
    category: "minimal",
    price: 899,
    originalPrice: 1499,
    sizes: ["S","M","L","XL"],
    rating: 4.8,
    reviews: 256,
    badge: "new",
    image: "assets/img/product-2.png",
    description: "The perfect essential. Clean, crisp white tee crafted from premium long-staple cotton. Tailored regular fit that flatters every body type. A wardrobe staple done right.",
    features: ["100% Long-staple Cotton", "Regular Fit", "Reinforced Collar", "180 GSM Fabric"]
  },
  {
    id: 3,
    name: "Streetwear Printed T-Shirt",
    category: "streetwear",
    price: 1499,
    originalPrice: 2199,
    sizes: ["M","L","XL","XXL"],
    rating: 4.3,
    reviews: 89,
    badge: "sale",
    image: "assets/img/product-3.png",
    description: "Urban-inspired with bold graffiti-style prints that make a statement. Oversized relaxed fit with ribbed crew neck. Designed for those who live and breathe street culture.",
    features: ["Cotton-Polyester Blend", "Oversized Fit", "DTG Printed", "Ribbed Neckline"]
  },
  {
    id: 4,
    name: "Anime Graphic T-Shirt",
    category: "graphic",
    price: 1199,
    originalPrice: 1799,
    sizes: ["S","M","L","XL"],
    rating: 4.7,
    reviews: 312,
    badge: "hot",
    image: "assets/img/product-4.png",
    description: "Express your anime love with this vibrant, detail-rich graphic tee. Features hand-illustrated artwork by independent artists. Relaxed fit in premium heavyweight cotton.",
    features: ["220 GSM Heavyweight Cotton", "Relaxed Fit", "Artist Collaboration", "Vibrant DTG Print"]
  },
  {
    id: 5,
    name: "Vintage Washed Tee",
    category: "minimal",
    price: 1099,
    originalPrice: 1699,
    sizes: ["S","M","L","XL","XXL"],
    rating: 4.4,
    reviews: 167,
    badge: null,
    image: "assets/img/product-5.png",
    description: "Enzyme-washed for that perfectly worn-in vintage look from day one. Garment-dyed in earthy olive tones. Relaxed through the body with a slightly longer hem.",
    features: ["Garment Dyed Cotton", "Enzyme Washed", "Relaxed Fit", "Vintage Finish"]
  },
  {
    id: 6,
    name: "Typography Quote T-Shirt",
    category: "minimal",
    price: 999,
    originalPrice: 1499,
    sizes: ["S","M","L","XL"],
    rating: 4.2,
    reviews: 94,
    badge: "new",
    image: "assets/img/product-6.png",
    description: "Minimalist design with a bold sans-serif motivational quote. Clean black tee that lets the typography do the talking. Perfect for those who wear their mindset.",
    features: ["100% Ring-spun Cotton", "Regular Fit", "High-density Print", "200 GSM Fabric"]
  },
  {
    id: 7,
    name: "Acid Wash Crop Tee",
    category: "streetwear",
    price: 1399,
    originalPrice: 1999,
    sizes: ["S","M","L"],
    rating: 4.6,
    reviews: 73,
    badge: "new",
    image: "assets/img/product-3.png",
    description: "Edgy acid wash finish on premium cotton. Cropped boxy silhouette perfect for high-waisted bottoms. Each piece is uniquely washed for one-of-a-kind character.",
    features: ["Acid Wash Finish", "Boxy Crop Fit", "Unique Wash Pattern", "180 GSM Cotton"]
  },
  {
    id: 8,
    name: "Retro Varsity Tee",
    category: "streetwear",
    price: 1249,
    originalPrice: 1899,
    sizes: ["M","L","XL","XXL"],
    rating: 4.5,
    reviews: 145,
    badge: null,
    image: "assets/img/product-4.png",
    description: "Throwback varsity-inspired design with contrast ringer details. Midweight cotton with a classic American fit. Retro athletic vibes meet modern streetwear.",
    features: ["Cotton-Polyester Blend", "Classic Fit", "Contrast Ringer Detail", "Retro Design"]
  }
];

const CATEGORIES = [
  { id: "oversized", name: "Oversized", count: 24, image: "assets/img/product-1.png", gradient: "linear-gradient(135deg, #1a1a2e, #16213e)" },
  { id: "graphic",   name: "Graphic Tees", count: 36, image: "assets/img/product-3.png", gradient: "linear-gradient(135deg, #2d1b3d, #1a1a2e)" },
  { id: "minimal",   name: "Minimal", count: 18, image: "assets/img/product-2.png", gradient: "linear-gradient(135deg, #1b2d1b, #1a2e1a)" },
  { id: "streetwear", name: "Streetwear", count: 42, image: "assets/img/product-4.png", gradient: "linear-gradient(135deg, #3d2d1b, #2e1a1a)" }
];

/* ─── Cart Class ─── */
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('tw_cart')) || [];
  }

  add(productId, size = 'M', qty = 1) {
    const existing = this.items.find(i => i.productId === productId && i.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ productId, size, qty });
    }
    this.save();
    updateCartBadge();
    const product = PRODUCTS.find(p => p.id === productId);
    showToast(`${product.name} (${size}) added to cart`, 'success');
  }

  remove(index) {
    this.items.splice(index, 1);
    this.save();
    updateCartBadge();
  }

  updateQty(index, qty) {
    if (qty <= 0) {
      this.remove(index);
      return;
    }
    this.items[index].qty = qty;
    this.save();
  }

  getTotal() {
    return this.items.reduce((sum, item) => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  getOriginalTotal() {
    return this.items.reduce((sum, item) => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      return sum + (product ? product.originalPrice * item.qty : 0);
    }, 0);
  }

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  }

  clear() {
    this.items = [];
    this.save();
    updateCartBadge();
  }

  save() {
    localStorage.setItem('tw_cart', JSON.stringify(this.items));
  }
}

/* ─── Wishlist Class ─── */
class Wishlist {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('tw_wish')) || [];
  }

  toggle(productId) {
    const idx = this.items.indexOf(productId);
    if (idx > -1) {
      this.items.splice(idx, 1);
      showToast('Removed from wishlist', 'success');
    } else {
      this.items.push(productId);
      showToast('Added to wishlist!', 'success');
    }
    this.save();
    updateWishlistBadge();
  }

  has(productId) {
    return this.items.includes(productId);
  }

  save() {
    localStorage.setItem('tw_wish', JSON.stringify(this.items));
  }
}

/* ─── Globals ─── */
const cart = new Cart();
const wishlist = new Wishlist();

/* ─── Helpers ─── */
function formatPrice(p) {
  return '₹' + p.toLocaleString('en-IN');
}

function getDiscount(original, current) {
  return Math.round((1 - current / original) * 100);
}

function renderStars(rating) {
  let html = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
  if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  const empty = 5 - full - (half ? 1 : 0);
  for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
  return html;
}

/* ─── Toast Notification ─── */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

/* ─── Update Cart Badge ─── */
function updateCartBadge() {
  document.querySelectorAll('.cart-badge').forEach(badge => {
    const count = cart.getCount();
    badge.textContent = count > 0 ? count : '';
  });
}

/* ─── Product Card HTML ─── */
function productCardHTML(product) {
  const discount = getDiscount(product.originalPrice, product.price);
  const badgeHTML = product.badge
    ? `<span class="product-badge badge-${product.badge}">${product.badge === 'hot' ? '🔥 Hot' : product.badge === 'new' ? 'New' : 'Sale'}</span>`
    : '';
  const wishActive = wishlist.has(product.id) ? ' active' : '';

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        ${badgeHTML}
        <button class="product-wish${wishActive}" data-id="${product.id}" aria-label="Add to wishlist">
          <i class="fa-${wishlist.has(product.id) ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <div class="product-quick">
          <button class="btn btn-primary btn-sm quick-add-btn" data-id="${product.id}">
            <i class="fa-solid fa-bag-shopping"></i> Quick Add
          </button>
          <a href="product-detail.html?id=${product.id}" class="btn btn-dark btn-sm">
            <i class="fa-solid fa-eye"></i>
          </a>
        </div>
      </div>
      <div class="product-info">
        <p class="product-cat">${product.category}</p>
        <a href="product-detail.html?id=${product.id}">
          <h3 class="product-name">${product.name}</h3>
        </a>
        <div class="product-rating">
          <div class="stars">${renderStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          <span class="price-original">${formatPrice(product.originalPrice)}</span>
          <span class="price-discount">${discount}% OFF</span>
        </div>
      </div>
    </div>`;
}

/* ─── Render Product Grid ─── */
function renderProductGrid(container, products) {
  if (!container) return;
  container.innerHTML = products.map(p => productCardHTML(p)).join('');
  attachCardEvents(container);
}

/* ─── Attach Card Events (Quick Add + Wishlist) ─── */
function attachCardEvents(scope) {
  scope.querySelectorAll('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      cart.add(parseInt(btn.dataset.id), 'M', 1);
    });
  });

  scope.querySelectorAll('.product-wish').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      wishlist.toggle(id);
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      icon.className = wishlist.has(id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    });
  });
}

/* ═══════════════════════════════════════════
   PAGE INITIALIZATIONS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBadge();
  initNavbar();
  initScrollAnimations();
  initPageLoader();
  initAnnouncementBar();
  initScrollProgress();
  initBackToTop();

  // Update navbar auth state (Supabase)
  if (typeof updateNavAuthState === 'function') {
    updateNavAuthState();
  }

  const page = document.body.dataset.page;
  switch (page) {
    case 'home':     initHome();     break;
    case 'products': initProducts(); break;
    case 'detail':   initDetail();   break;
    case 'cart':     initCart();     break;
    case 'checkout': initCheckout(); break;
    case 'auth':     initAuth();     break;
    case 'wishlist': initWishlist(); break;
  }
});

/* ─── Navbar ─── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const center = document.getElementById('navCenter');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (toggle && center) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      center.classList.toggle('open');
    });
    center.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        center.classList.remove('open');
      });
    });
  }

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        window.location.href = `products.html?search=${encodeURIComponent(searchInput.value.trim())}`;
      }
    });
  }
}

/* ─── Scroll Animations ─── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up, .fade-left').forEach(el => observer.observe(el));
}

/* ═════════════ HOME PAGE ═════════════ */
function initHome() {
  // Render featured products
  const grid = document.getElementById('featuredGrid');
  if (grid) renderProductGrid(grid, PRODUCTS.slice(0, 6));

  // Render categories
  const catGrid = document.getElementById('catGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(cat => `
      <a href="products.html?category=${cat.id}" class="cat-card" style="background:${cat.gradient}">
        <div class="cat-card-bg" style="background: url('${cat.image}') center/cover; mix-blend-mode: luminosity; opacity: 0.5;"></div>
        <div class="cat-overlay">
          <h3 class="cat-name">${cat.name}</h3>
          <p class="cat-count">${cat.count} Products</p>
        </div>
      </a>
    `).join('');
  }

  // New premium features
  initCounters();
  initParticles();
  initNewsletter();
}

/* ═════════════ PRODUCTS PAGE ═════════════ */
function initProducts() {
  const grid = document.getElementById('productGrid');
  const countEl = document.getElementById('productCount');
  const sortSelect = document.getElementById('sortSelect');
  const filterToggle = document.getElementById('filterToggle');
  const filtersEl = document.getElementById('filters');

  // Parse URL params
  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get('search') || '';
  const urlCategory = params.get('category') || '';

  // Set search input value
  const searchInput = document.getElementById('searchInput');
  if (searchInput && searchQuery) searchInput.value = searchQuery;

  // Pre-select category from URL
  if (urlCategory) {
    const cb = document.querySelector(`.filter-group input[value="${urlCategory}"]`);
    if (cb) cb.checked = true;
  }

  let currentProducts = [...PRODUCTS];

  function applyFilters() {
    let filtered = [...PRODUCTS];

    // Search
    const sq = searchInput ? searchInput.value.toLowerCase().trim() : searchQuery.toLowerCase();
    if (sq) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(sq) ||
        p.category.toLowerCase().includes(sq) ||
        p.description.toLowerCase().includes(sq)
      );
    }

    // Category
    const checkedCats = [...document.querySelectorAll('.cat-filter:checked')].map(c => c.value);
    if (checkedCats.length > 0) {
      filtered = filtered.filter(p => checkedCats.includes(p.category));
    }

    // Size
    const checkedSizes = [...document.querySelectorAll('.size-pill.active')].map(s => s.dataset.size);
    if (checkedSizes.length > 0) {
      filtered = filtered.filter(p => p.sizes.some(s => checkedSizes.includes(s)));
    }

    // Price Range
    const minPrice = parseInt(document.getElementById('minPrice')?.value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice')?.value) || Infinity;
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // Sort
    const sort = sortSelect?.value || 'featured';
    switch (sort) {
      case 'price-low':  filtered.sort((a, b) => a.price - b.price); break;
      case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating':     filtered.sort((a, b) => b.rating - a.rating); break;
      case 'newest':     filtered.sort((a, b) => b.id - a.id); break;
    }

    currentProducts = filtered;
    if (countEl) countEl.textContent = filtered.length;
    renderProductGrid(grid, filtered);
  }

  // Event listeners
  document.querySelectorAll('.cat-filter').forEach(cb => cb.addEventListener('change', applyFilters));
  document.querySelectorAll('.size-pill').forEach(pill => {
    pill.addEventListener('click', () => { pill.classList.toggle('active'); applyFilters(); });
  });
  sortSelect?.addEventListener('change', applyFilters);

  document.getElementById('minPrice')?.addEventListener('input', applyFilters);
  document.getElementById('maxPrice')?.addEventListener('input', applyFilters);

  // Clear filters
  document.getElementById('clearFilters')?.addEventListener('click', () => {
    document.querySelectorAll('.cat-filter').forEach(c => c.checked = false);
    document.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));
    const min = document.getElementById('minPrice');
    const max = document.getElementById('maxPrice');
    if (min) min.value = '';
    if (max) max.value = '';
    applyFilters();
  });

  // Mobile filter toggle
  filterToggle?.addEventListener('click', () => filtersEl?.classList.toggle('open'));

  // Listen for search on this page
  if (searchInput) {
    searchInput.addEventListener('input', () => { applyFilters(); });
  }

  applyFilters();
}

/* ═════════════ PRODUCT DETAIL PAGE ═════════════ */
function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.getElementById('detailContent').innerHTML = `
      <div class="cart-empty"><i class="fa-solid fa-triangle-exclamation"></i>
      <h2>Product Not Found</h2><p>The product you're looking for doesn't exist.</p>
      <a href="products.html" class="btn btn-primary">Browse Products</a></div>`;
    return;
  }

  // Update page title
  document.title = `${product.name} — Style Buffer`;

  // Fill in content
  document.getElementById('detailImg').src = product.image;
  document.getElementById('detailImg').alt = product.name;
  document.getElementById('detailName').textContent = product.name;
  document.getElementById('detailCat').textContent = product.category;
  document.getElementById('detailStars').innerHTML = renderStars(product.rating);
  document.getElementById('detailReviewCount').textContent = `${product.rating} (${product.reviews} reviews)`;
  document.getElementById('detailPriceCurrent').textContent = formatPrice(product.price);
  document.getElementById('detailPriceOriginal').textContent = formatPrice(product.originalPrice);
  document.getElementById('detailDiscount').textContent = getDiscount(product.originalPrice, product.price) + '% OFF';
  document.getElementById('detailDesc').textContent = product.description;
  document.getElementById('breadcrumbName').textContent = product.name;

  // Sizes
  const sizesWrap = document.getElementById('detailSizes');
  sizesWrap.innerHTML = product.sizes.map((s, i) =>
    `<button class="size-btn${i === 1 ? ' active' : ''}" data-size="${s}">${s}</button>`
  ).join('');

  let selectedSize = product.sizes[1] || product.sizes[0];

  sizesWrap.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sizesWrap.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
    });
  });

  // Features
  const featuresWrap = document.getElementById('detailFeatures');
  if (featuresWrap) {
    featuresWrap.innerHTML = product.features.map(f =>
      `<div class="feature-item"><i class="fa-solid fa-check"></i><span>${f}</span></div>`
    ).join('');
  }

  // Quantity
  let qty = 1;
  const qtyVal = document.getElementById('qtyVal');
  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    if (qty > 1) { qty--; qtyVal.textContent = qty; }
  });
  document.getElementById('qtyPlus')?.addEventListener('click', () => {
    if (qty < 10) { qty++; qtyVal.textContent = qty; }
  });

  // Add to Cart
  document.getElementById('addToCartBtn')?.addEventListener('click', () => {
    cart.add(product.id, selectedSize, qty);
  });

  // Thumbnails
  const thumbsWrap = document.getElementById('detailThumbs');
  if (thumbsWrap) {
    thumbsWrap.innerHTML = [1,2,3].map((_, i) =>
      `<div class="detail-thumb${i === 0 ? ' active' : ''}"><img src="${product.image}" alt="Thumb ${i+1}" /></div>`
    ).join('');
  }

  // Related products
  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);
    renderProductGrid(relatedGrid, related);
  }

  // Sample reviews
  const reviewsWrap = document.getElementById('reviewsList');
  if (reviewsWrap) {
    const sampleReviews = [
      { author: "Arjun M.", date: "2 weeks ago", rating: 5, text: "Absolutely love the quality! The fabric is super soft and the print is vibrant. Fits perfectly oversized as described. Will definitely order more." },
      { author: "Priya S.", date: "1 month ago", rating: 4, text: "Great tee, comfortable and stylish. Slightly larger than expected but that's the oversized vibe. Color hasn't faded after multiple washes." },
      { author: "Rahul K.", date: "3 weeks ago", rating: 5, text: "This is now my go-to tee. The material quality is premium and it looks even better in person. Fast shipping too!" }
    ];
    reviewsWrap.innerHTML = sampleReviews.map(r => `
      <div class="review-card">
        <div class="review-header">
          <span class="review-author">${r.author}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <div class="review-stars stars">${renderStars(r.rating)}</div>
        <p class="review-text">${r.text}</p>
      </div>
    `).join('');
  }
}

/* ═════════════ CART PAGE ═════════════ */
function initCart() {
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  const emptyMsg = document.getElementById('cartEmpty');
  const cartHeader = document.getElementById('cartHeader');

  if (cart.items.length === 0) {
    if (container) container.style.display = 'none';
    if (summary) summary.style.display = 'none';
    if (emptyMsg) emptyMsg.style.display = 'block';
    if (cartHeader) cartHeader.querySelector('.cart-count-text').textContent = 'Your cart is empty';
    return;
  }

  if (emptyMsg) emptyMsg.style.display = 'none';
  if (container) container.style.display = 'flex';
  if (summary) summary.style.display = 'block';

  // Cart count text
  if (cartHeader) {
    cartHeader.querySelector('.cart-count-text').textContent = `${cart.getCount()} item${cart.getCount() > 1 ? 's' : ''} in your cart`;
  }

  // Render cart items
  container.innerHTML = cart.items.map((item, index) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${product.image}" alt="${product.name}" /></div>
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p class="cart-item-size">Size: ${item.size}</p>
          <p class="cart-item-price">${formatPrice(product.price)}</p>
        </div>
        <div class="qty-control">
          <button class="qty-btn" data-action="minus" data-index="${index}">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-action="plus" data-index="${index}">+</button>
        </div>
        <button class="cart-item-remove" data-index="${index}" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>`;
  }).join('');

  // Summary
  const subtotal = cart.getTotal();
  const originalTotal = cart.getOriginalTotal();
  const savings = originalTotal - subtotal;
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  summary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Savings</span><span style="color:var(--accent)">-${formatPrice(savings)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
    <div class="summary-total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <a href="checkout.html" class="btn btn-primary btn-full"><i class="fa-solid fa-lock"></i> Proceed to Checkout</a>
    <a href="products.html" class="btn btn-outline btn-full" style="margin-top:10px">Continue Shopping</a>
  `;

  // Attach events
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      const action = btn.dataset.action;
      const currentQty = cart.items[idx].qty;
      cart.updateQty(idx, action === 'plus' ? currentQty + 1 : currentQty - 1);
      updateCartBadge();
      renderCart();
    });
  });

  container.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.remove(parseInt(btn.dataset.index));
      showToast('Item removed from cart', 'success');
      renderCart();
    });
  });
}

/* ═════════════ CHECKOUT PAGE ═════════════ */
function initCheckout() {
  // Render order summary
  const summary = document.getElementById('checkoutSummary');
  if (!summary) return;

  const subtotal = cart.getTotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  let itemsHTML = cart.items.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.productId);
    if (!p) return '';
    return `<div class="summary-row"><span>${p.name} (${item.size}) × ${item.qty}</span><span>${formatPrice(p.price * item.qty)}</span></div>`;
  }).join('');

  summary.innerHTML = `
    <h3>Order Summary</h3>
    ${itemsHTML}
    <div class="summary-row" style="border-top:1px solid var(--border);margin-top:8px;padding-top:16px">
      <span>Subtotal</span><span>${formatPrice(subtotal)}</span>
    </div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
    <div class="summary-total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;

  // Payment options
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      opt.querySelector('input[type="radio"]').checked = true;
    });
  });

  // Place Order button
  document.getElementById('placeOrderBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Order placed successfully! 🎉', 'success');
    cart.clear();
    setTimeout(() => window.location.href = 'index.html', 1500);
  });
}

/* ═════════════ AUTH PAGE ═════════════ */
function initAuth() {
  // Check if user is already logged in — redirect to home
  if (typeof TrendAuth !== 'undefined') {
    TrendAuth.getSession().then(({ data }) => {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get('mode');
      // Don't redirect if they're resetting password
      if (data?.session && mode !== 'reset') {
        window.location.href = 'index.html';
      }
      // Show reset password view if mode=reset
      if (mode === 'reset') {
        showAuthView('resetPasswordView');
      }
    });
  }

  // ─── Tab Switching ───
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('#authMainView .auth-form');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      forms.forEach(f => f.style.display = 'none');
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).style.display = 'flex';
      clearAuthMessages();
    });
  });

  // ─── Helper: Show/hide auth views ───
  function showAuthView(viewId) {
    ['authMainView', 'forgotPasswordView', 'resetPasswordView'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = id === viewId ? 'block' : 'none';
    });
  }

  function showAuthMessage(containerId, message, type = 'error') {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.style.display = 'flex';
    el.className = `auth-message auth-message-${type}`;
    el.innerHTML = `<i class="fa-solid fa-${type === 'error' ? 'circle-exclamation' : type === 'success' ? 'circle-check' : 'circle-info'}"></i><span>${message}</span>`;
  }

  function clearAuthMessages() {
    document.querySelectorAll('.auth-message').forEach(el => {
      el.style.display = 'none';
    });
  }

  function setButtonLoading(btnId, loading) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const text = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.btn-loader');
    if (text) text.style.display = loading ? 'none' : 'inline';
    if (loader) loader.style.display = loading ? 'inline' : 'none';
    btn.disabled = loading;
    btn.style.opacity = loading ? '0.7' : '1';
  }

  // ─── Login Form ───
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAuthMessages();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPass').value;

    if (!email || !password) {
      showAuthMessage('authMessage', 'Please fill in all fields.');
      return;
    }

    setButtonLoading('loginBtn', true);

    if (typeof TrendAuth !== 'undefined') {
      const { data, error } = await TrendAuth.signIn(email, password);
      setButtonLoading('loginBtn', false);
      
      if (error) {
        showAuthMessage('authMessage', error.message || 'Invalid email or password.');
      } else {
        showToast('Login successful! Welcome back. 🎉', 'success');
        setTimeout(() => window.location.href = 'index.html', 1000);
      }
    } else {
      setButtonLoading('loginBtn', false);
      showAuthMessage('authMessage', 'Auth service not loaded. Check your Supabase configuration.');
    }
  });

  // ─── Signup Form ───
  document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAuthMessages();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPass').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (!name || !email || !password || !confirm) {
      showAuthMessage('authMessage', 'Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      showAuthMessage('authMessage', 'Password must be at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      showAuthMessage('authMessage', 'Passwords do not match.');
      return;
    }

    setButtonLoading('signupBtn', true);

    if (typeof TrendAuth !== 'undefined') {
      const { data, error } = await TrendAuth.signUp(email, password, name);
      setButtonLoading('signupBtn', false);
      
      if (error) {
        showAuthMessage('authMessage', error.message || 'Could not create account.');
      } else {
        // Check if email confirmation is required
        if (data?.user?.identities?.length === 0) {
          showAuthMessage('authMessage', 'An account with this email already exists.', 'error');
        } else if (data?.session) {
          // Auto-confirmed (email confirmation disabled in Supabase)
          showToast('Account created successfully! 🎉', 'success');
          setTimeout(() => window.location.href = 'index.html', 1000);
        } else {
          // Email confirmation required
          showAuthMessage('authMessage', 'Check your email for a confirmation link to complete your registration.', 'success');
        }
      }
    } else {
      setButtonLoading('signupBtn', false);
      showAuthMessage('authMessage', 'Auth service not loaded. Check your Supabase configuration.');
    }
  });

  // ─── Forgot Password Link ───
  document.getElementById('forgotPasswordLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showAuthView('forgotPasswordView');
  });

  // ─── Back to Login ───
  document.getElementById('backToLoginBtn')?.addEventListener('click', () => {
    showAuthView('authMainView');
    clearAuthMessages();
  });

  // ─── Forgot Password Form ───
  document.getElementById('forgotPasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAuthMessages();
    const email = document.getElementById('forgotEmail').value.trim();

    if (!email) {
      showAuthMessage('forgotMessage', 'Please enter your email address.');
      return;
    }

    setButtonLoading('forgotBtn', true);

    if (typeof TrendAuth !== 'undefined') {
      const { error } = await TrendAuth.resetPassword(email);
      setButtonLoading('forgotBtn', false);

      if (error) {
        showAuthMessage('forgotMessage', error.message || 'Failed to send reset email.');
      } else {
        showAuthMessage('forgotMessage', 'Password reset link sent! Check your email inbox.', 'success');
      }
    } else {
      setButtonLoading('forgotBtn', false);
      showAuthMessage('forgotMessage', 'Auth service not loaded.');
    }
  });

  // ─── Reset Password Form (after clicking email link) ───
  document.getElementById('resetPasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAuthMessages();
    const newPass = document.getElementById('newPass').value;
    const confirmNew = document.getElementById('confirmNewPass').value;

    if (!newPass || !confirmNew) {
      showAuthMessage('resetMessage', 'Please fill in both fields.');
      return;
    }

    if (newPass.length < 6) {
      showAuthMessage('resetMessage', 'Password must be at least 6 characters.');
      return;
    }

    if (newPass !== confirmNew) {
      showAuthMessage('resetMessage', 'Passwords do not match.');
      return;
    }

    setButtonLoading('resetBtn', true);

    if (typeof TrendAuth !== 'undefined') {
      const { error } = await TrendAuth.updatePassword(newPass);
      setButtonLoading('resetBtn', false);

      if (error) {
        showAuthMessage('resetMessage', error.message || 'Failed to update password.');
      } else {
        showAuthMessage('resetMessage', 'Password updated successfully! Redirecting...', 'success');
        showToast('Password updated! 🎉', 'success');
        setTimeout(() => window.location.href = 'index.html', 1500);
      }
    } else {
      setButtonLoading('resetBtn', false);
      showAuthMessage('resetMessage', 'Auth service not loaded.');
    }
  });

  // ─── Google OAuth ───
  document.getElementById('googleSignInBtn')?.addEventListener('click', async () => {
    if (typeof TrendAuth !== 'undefined') {
      const { error } = await TrendAuth.signInWithGoogle();
      if (error) showToast(error.message || 'Google sign-in failed', 'error');
    } else {
      showToast('Auth service not loaded', 'error');
    }
  });

  // ─── Apple OAuth ───
  document.getElementById('appleSignInBtn')?.addEventListener('click', async () => {
    if (typeof TrendAuth !== 'undefined') {
      const { error } = await TrendAuth.signInWithApple();
      if (error) showToast(error.message || 'Apple sign-in failed', 'error');
    } else {
      showToast('Auth service not loaded', 'error');
    }
  });
}

/* ═════════════ WISHLIST PAGE ═════════════ */
function initWishlist() {
  renderWishlist();
}

function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  const emptyMsg = document.getElementById('wishlistEmpty');
  const countText = document.getElementById('wishlistCountText');
  const items = wishlist.items;

  if (items.length === 0) {
    if (grid) grid.style.display = 'none';
    if (emptyMsg) emptyMsg.style.display = 'block';
    if (countText) countText.textContent = 'No saved items yet';
    return;
  }

  if (emptyMsg) emptyMsg.style.display = 'none';
  if (grid) grid.style.display = 'grid';
  if (countText) countText.textContent = `${items.length} item${items.length > 1 ? 's' : ''} saved`;

  const wishProducts = items.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  renderProductGrid(grid, wishProducts);
}

/* ═════════════ WISHLIST BADGE ═════════════ */
function updateWishlistBadge() {
  document.querySelectorAll('.wishlist-badge').forEach(badge => {
    const count = wishlist.items.length;
    badge.textContent = count > 0 ? count : '';
  });
}

/* ═════════════ PAGE LOADER ═════════════ */
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 600);
  }, 1300);
}

/* ═════════════ ANNOUNCEMENT BAR ═════════════ */
function initAnnouncementBar() {
  const bar = document.getElementById('announcementBar');
  const closeBtn = document.getElementById('announcementClose');
  if (!bar || !closeBtn) return;

  if (sessionStorage.getItem('tw_announcement_closed')) {
    bar.classList.add('hidden');
    return;
  }

  closeBtn.addEventListener('click', () => {
    bar.classList.add('hidden');
    sessionStorage.setItem('tw_announcement_closed', '1');
  });
}

/* ═════════════ SCROLL PROGRESS ═════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

/* ═════════════ BACK TO TOP ═════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═════════════ COUNTER ANIMATION ═════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const suffix = counter.textContent.includes('+') ? '+' : '';
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target + '+';
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current) + '+';
      }
    }, 25);
  });
}

/* ═════════════ HERO PARTICLES ═════════════ */
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (6 + Math.random() * 6) + 's';
    particle.style.width = (2 + Math.random() * 4) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

/* ═════════════ NEWSLETTER FORM ═════════════ */
function initNewsletter() {
  const btn = document.getElementById('newsletterBtn');
  const input = document.getElementById('newsletterEmail');
  if (!btn || !input) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Welcome to the Style Buffer Club! 🎉', 'success');
    input.value = '';
  });
}
