// ==========================================================================
// FANCHO QUICK COMMERCE APP LOGIC - MONSTER WHITE IMAGE 1 & DAVO SOAP EDITION
// ==========================================================================

// Product Database
const PRODUCTS_DATA = [
    // Fresh Produce
    {
        id: "p1",
        name: "Fresh Farm Organic Apples (Shimla)",
        weight: "4 pcs (approx. 500g)",
        mrp: 140,
        price: 99,
        discount: 29,
        eta: "8 Mins",
        rating: 4.8,
        category: "fresh",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },
    {
        id: "p2",
        name: "Fresh Robusta Bananas",
        weight: "6 pcs (approx. 700g)",
        mrp: 60,
        price: 39,
        discount: 35,
        eta: "9 Mins",
        rating: 4.7,
        category: "fresh",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p3",
        name: "Farm Fresh Hybrid Tomatoes",
        weight: "500g",
        mrp: 45,
        price: 26,
        discount: 42,
        eta: "10 Mins",
        rating: 4.6,
        category: "fresh",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },
    {
        id: "p4",
        name: "Fresh Red Onions (Nashik)",
        weight: "1 kg",
        mrp: 55,
        price: 38,
        discount: 30,
        eta: "9 Mins",
        rating: 4.5,
        category: "fresh",
        image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },

    // Dairy & Bakery
    {
        id: "p5",
        name: "Amul Taaza Toned Fresh Milk",
        weight: "1 Litre Pouch",
        mrp: 56,
        price: 54,
        discount: 3,
        eta: "7 Mins",
        rating: 4.9,
        category: "dairy",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p6",
        name: "Amul Pasteurised Salted Butter",
        weight: "100g Pack",
        mrp: 60,
        price: 56,
        discount: 6,
        eta: "8 Mins",
        rating: 4.9,
        category: "dairy",
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },
    {
        id: "p7",
        name: "Artisanal Whole Wheat Sourdough Bread",
        weight: "400g Loaf",
        mrp: 80,
        price: 65,
        discount: 18,
        eta: "10 Mins",
        rating: 4.7,
        category: "dairy",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p8",
        name: "Fresh Farm White Eggs",
        weight: "6 Eggs Tray",
        mrp: 65,
        price: 49,
        discount: 24,
        eta: "8 Mins",
        rating: 4.8,
        category: "dairy",
        image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },

    // Snacks & Munchies
    {
        id: "p9",
        name: "Lay's Classic Salted Potato Chips",
        weight: "50g Pack",
        mrp: 20,
        price: 20,
        discount: 0,
        eta: "8 Mins",
        rating: 4.6,
        category: "snacks",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p10",
        name: "Dark Chocolate Gourmet Roasted Almonds",
        weight: "150g Box",
        mrp: 250,
        price: 189,
        discount: 24,
        eta: "9 Mins",
        rating: 4.9,
        category: "snacks",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },

    // Drinks & Juices (WHITE MONSTER WITH EXACT UPLOADED IMAGE 1)
    {
        id: "p21",
        name: "Monster Energy Ultra White (Zero Ultra)",
        weight: "500ml Can (Zero Sugar White Can)",
        mrp: 140,
        price: 125,
        discount: 11,
        eta: "7 Mins",
        rating: 5.0,
        category: "drinks",
        image: "monster-white-ultra.jpg",
        isFlash: true
    },
    {
        id: "p22",
        name: "Monster Energy Original (Green Claw Boost)",
        weight: "500ml Can",
        mrp: 135,
        price: 120,
        discount: 11,
        eta: "7 Mins",
        rating: 4.9,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1543083477-4f785aeafaa9?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    },
    {
        id: "p23",
        name: "Monster Mango Loco Juiced Energy Drink",
        weight: "500ml Can (Exotic Mango Blend)",
        mrp: 145,
        price: 125,
        discount: 14,
        eta: "8 Mins",
        rating: 4.9,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p24",
        name: "Monster Pipeline Punch Energy Drink",
        weight: "500ml Can (Passion Fruit & Guava)",
        mrp: 145,
        price: 125,
        discount: 14,
        eta: "8 Mins",
        rating: 4.8,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p13",
        name: "Coca-Cola Soft Drink Chill Can",
        weight: "300ml Can",
        mrp: 40,
        price: 36,
        discount: 10,
        eta: "7 Mins",
        rating: 4.8,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p14",
        name: "Real Fruit Power 100% Orange Juice",
        weight: "1 Litre Tetra Pack",
        mrp: 130,
        price: 109,
        discount: 16,
        eta: "9 Mins",
        rating: 4.7,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },

    // Household & Cleaning
    {
        id: "p17",
        name: "Vim Dishwash Gel Lime Liquid",
        weight: "750ml Bottle",
        mrp: 185,
        price: 155,
        discount: 16,
        eta: "11 Mins",
        rating: 4.8,
        category: "household",
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },
    {
        id: "p18",
        name: "Surf Excel Easy Wash Detergent Powder",
        weight: "1 kg Pack",
        mrp: 160,
        price: 139,
        discount: 13,
        eta: "12 Mins",
        rating: 4.8,
        category: "household",
        image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=400&q=80",
        isFlash: false
    },

    // Personal Care (DAVO SOAP WITH EXACT UPLOADED IMAGE 2)
    {
        id: "p19",
        name: "Davo Soap - Gentle on Skin",
        weight: "125g Pack (Soft, Smooth & Healthy Skin)",
        mrp: 85,
        price: 65,
        discount: 24,
        eta: "8 Mins",
        rating: 4.9,
        category: "personal",
        image: "davo-soap.jpg",
        isFlash: true
    },
    {
        id: "p20",
        name: "Pampers Premium Care Diapers Pants",
        weight: "Size M - 30 Pants",
        mrp: 799,
        price: 649,
        discount: 18,
        eta: "12 Mins",
        rating: 4.9,
        category: "baby",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=400&q=80",
        isFlash: true
    }
];

// App State
let cart = JSON.parse(localStorage.getItem('fancho_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('fancho_wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('fancho_user')) || null;

let activeCategory = 'all';
let currentSort = 'relevance';
let activeCoupon = null;
let deliveryFee = 25;
let timerSeconds = 14 * 60 + 52;
let trackingTimerSeconds = 8 * 60 + 45;
let trackingInterval = null;
let otpResendTimer = null;
let pendingSignUpData = null;
let currentHeroSlide = 0;
let heroAutoTimer = null;

// DOM Selectors
const mainProductsGrid = document.getElementById('mainProductsGrid');
const flashProductsGrid = document.getElementById('flashProductsGrid');
const cartBadge = document.getElementById('cartBadge');
const navCartTotal = document.getElementById('navCartTotal');
const cartItemCountLabel = document.getElementById('cartItemCountLabel');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsList = document.getElementById('cartItemsList');
const billItemTotal = document.getElementById('billItemTotal');
const billDeliveryFee = document.getElementById('billDeliveryFee');
const billDiscountRow = document.getElementById('billDiscountRow');
const billDiscountAmount = document.getElementById('billDiscountAmount');
const billToPay = document.getElementById('billToPay');
const checkoutBtnPayText = document.getElementById('checkoutBtnPayText');
const searchInput = document.getElementById('searchInput');
const searchResultsDropdown = document.getElementById('searchResultsDropdown');
const emptyState = document.getElementById('emptyState');
const sortSelect = document.getElementById('sortSelect');
const catalogHeading = document.getElementById('catalogHeading');
const catalogCount = document.getElementById('catalogCount');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    checkAuthState();
    renderFlashDeals();
    renderProducts();
    updateCartUI();
    startFlashTimer();
    startHeroAutoSlide();
    setupEventListeners();
});

// Hero Real Image Carousel Rotator
function setHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dots .dot');

    slides.forEach(s => s.classList.remove('active-slide'));
    dots.forEach(d => d.classList.remove('active'));

    currentHeroSlide = index;
    if (slides[currentHeroSlide]) slides[currentHeroSlide].classList.add('active-slide');
    if (dots[currentHeroSlide]) dots[currentHeroSlide].classList.add('active');
}

function startHeroAutoSlide() {
    if (heroAutoTimer) clearInterval(heroAutoTimer);
    heroAutoTimer = setInterval(() => {
        const slides = document.querySelectorAll('.hero-slide');
        currentHeroSlide = (currentHeroSlide + 1) % slides.length;
        setHeroSlide(currentHeroSlide);
    }, 5500);
}

// Event Listeners Setup
function setupEventListeners() {
    document.querySelectorAll('.cat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeCategory = pill.dataset.category;
            renderProducts();
        });
    });

    document.getElementById('cartToggleBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        handleSearch(query);
    });

    document.getElementById('searchClearBtn').addEventListener('click', () => {
        searchInput.value = '';
        searchResultsDropdown.classList.remove('active');
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    document.getElementById('locationBtn').addEventListener('click', () => openModal('addressModal'));
    document.getElementById('loginNavBtn').addEventListener('click', () => openAuthModal('signin'));
    document.getElementById('applyCouponBtn').addEventListener('click', applyCoupon);
    document.getElementById('proceedCheckoutBtn').addEventListener('click', proceedToCheckout);
    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
}

// Auth State Check & UI Sync
function checkAuthState() {
    const loginNavBtn = document.getElementById('loginNavBtn');
    const userProfileMenu = document.getElementById('userProfileMenu');

    if (currentUser) {
        loginNavBtn.classList.add('hidden');
        userProfileMenu.classList.remove('hidden');

        const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('userInitials').textContent = initials;
        document.getElementById('headerUserName').textContent = currentUser.name;
        document.getElementById('menuUserFullName').textContent = currentUser.name;
        document.getElementById('menuUserPhone').textContent = currentUser.phone || currentUser.email;

        document.getElementById('profileDisplayName').textContent = currentUser.name;
        document.getElementById('profileDisplayContact').textContent = `${currentUser.phone || currentUser.email} • VIP Member`;
    } else {
        loginNavBtn.classList.remove('hidden');
        userProfileMenu.classList.add('hidden');
    }
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

function openAuthModal(defaultTab = 'signin') {
    switchAuthTab(defaultTab);
    showAuthStage('authFormStage');
    openModal('authModal');
}

function switchAuthTab(tab) {
    const tabSignInBtn = document.getElementById('tabSignInBtn');
    const tabSignUpBtn = document.getElementById('tabSignUpBtn');
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');

    if (tab === 'signin') {
        tabSignInBtn.classList.add('active');
        tabSignUpBtn.classList.remove('active');
        signInForm.classList.add('active');
        signUpForm.classList.remove('active');
    } else {
        tabSignUpBtn.classList.add('active');
        tabSignInBtn.classList.remove('active');
        signUpForm.classList.add('active');
        signInForm.classList.remove('active');
    }
}

function showAuthStage(stageId) {
    document.querySelectorAll('.auth-stage').forEach(s => s.classList.remove('active'));
    document.getElementById(stageId).classList.add('active');
}

function handleSignInSubmit(e) {
    e.preventDefault();
    const identifier = document.getElementById('signInIdentifier').value.trim();

    currentUser = {
        name: identifier.includes('@') ? identifier.split('@')[0] : 'User',
        phone: identifier,
        email: identifier.includes('@') ? identifier : ''
    };
    saveUser();
    closeModal('authModal');
    showToast(`Welcome back, ${currentUser.name}!`);
}

function handleSignUpSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('signUpName').value.trim();
    const phone = document.getElementById('signUpPhone').value.trim();
    const email = document.getElementById('signUpEmail').value.trim();

    pendingSignUpData = { name, phone, email };
    document.getElementById('otpPhoneLabel').textContent = phone;
    showAuthStage('authOtpStage');
    startOtpCountdown();
}

function moveOtpBox(input, nextIndex) {
    if (input.value.length === 1 && nextIndex <= 4) {
        const boxes = document.querySelectorAll('.otp-box');
        if (boxes[nextIndex - 1]) boxes[nextIndex - 1].focus();
    }
}

function startOtpCountdown() {
    let count = 28;
    const label = document.getElementById('otpCountdown');
    if (otpResendTimer) clearInterval(otpResendTimer);

    otpResendTimer = setInterval(() => {
        count--;
        label.textContent = count;
        if (count <= 0) clearInterval(otpResendTimer);
    }, 1000);
}

function verifyOTPAndLogin() {
    if (pendingSignUpData) {
        currentUser = pendingSignUpData;
        saveUser();
        closeModal('authModal');
        showToast(`Account Created Successfully! Welcome to Fancho, ${currentUser.name}!`);
    } else {
        quickDemoLogin();
    }
}

function quickDemoLogin() {
    currentUser = {
        name: 'Alex Kumar',
        phone: '+91 98765 12345',
        email: 'alex.kumar@fancho.com'
    };
    saveUser();
    closeModal('authModal');
    showToast('Signed in as Alex Kumar (VIP Demo Account)!');
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('fancho_user');
    checkAuthState();
    closeModal('accountModal');
    showToast('Signed out successfully.');
}

function saveUser() {
    localStorage.setItem('fancho_user', JSON.stringify(currentUser));
    checkAuthState();
}

// Wishlist Logic
function toggleWishlist(productId, event) {
    if (event) event.stopPropagation();
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from Wishlist');
    } else {
        wishlist.push(productId);
        showToast('Added to Wishlist!');
    }
    localStorage.setItem('fancho_wishlist', JSON.stringify(wishlist));
    checkAuthState();
    renderProducts();
    renderFlashDeals();
}

function showWishlist() {
    let filtered = PRODUCTS_DATA.filter(p => wishlist.includes(p.id));
    catalogHeading.textContent = `My Wishlist (${filtered.length})`;
    catalogCount.textContent = `Showing ${filtered.length} saved items`;

    if (filtered.length === 0) {
        mainProductsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        mainProductsGrid.innerHTML = filtered.map(product => createProductCardHTML(product)).join('');
    }
}

// Product Grid Rendering
function renderProducts() {
    let filtered = [...PRODUCTS_DATA];

    if (activeCategory !== 'all') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }

    const searchVal = searchInput.value.toLowerCase().trim();
    if (searchVal) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchVal) || 
            p.weight.toLowerCase().includes(searchVal) ||
            p.category.toLowerCase().includes(searchVal)
        );
    }

    if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'discount') {
        filtered.sort((a, b) => b.discount - a.discount);
    } else if (currentSort === 'fastest') {
        filtered.sort((a, b) => parseInt(a.eta) - parseInt(b.eta));
    }

    catalogCount.textContent = `Showing ${filtered.length} products`;
    if (activeCategory !== 'all') {
        catalogHeading.textContent = getCategoryName(activeCategory);
    } else {
        catalogHeading.textContent = 'Explore Everything';
    }

    if (filtered.length === 0) {
        mainProductsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        mainProductsGrid.innerHTML = filtered.map(product => createProductCardHTML(product)).join('');
    }
}

function renderFlashDeals() {
    const flashItems = PRODUCTS_DATA.filter(p => p.isFlash);
    flashProductsGrid.innerHTML = flashItems.map(product => createProductCardHTML(product)).join('');
}

// Product Card HTML Generator
function createProductCardHTML(p) {
    const cartItem = cart.find(item => item.id === p.id);
    const qty = cartItem ? cartItem.quantity : 0;
    const isWishlisted = wishlist.includes(p.id);

    let buttonHTML = '';
    if (qty > 0) {
        buttonHTML = `
            <div class="qty-counter">
                <button class="qty-btn" onclick="updateQty('${p.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                <span class="qty-val">${qty}</span>
                <button class="qty-btn" onclick="updateQty('${p.id}', 1)"><i class="fa-solid fa-plus"></i></button>
            </div>
        `;
    } else {
        buttonHTML = `
            <button class="add-btn" onclick="addToCart('${p.id}')">+ ADD</button>
        `;
    }

    let badgeHTML = p.discount > 0 ? `<span class="discount-badge">${p.discount}% OFF</span>` : `<span></span>`;

    return `
        <div class="product-card" id="card-${p.id}">
            <div class="product-badges">
                ${badgeHTML}
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${p.id}', event)">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <span class="eta-badge"><i class="fa-solid fa-bolt"></i> ${p.eta}</span>
            </div>
            <div class="product-img-wrapper">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-weight">${p.weight}</div>
            <h3 class="product-title">${p.name}</h3>
            <div class="product-footer">
                <div class="product-pricing">
                    <span class="price-current">₹${p.price}</span>
                    ${p.mrp > p.price ? `<span class="price-mrp">₹${p.mrp}</span>` : ''}
                </div>
                ${buttonHTML}
            </div>
        </div>
    `;
}

// Cart Logic
function addToCart(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    renderProducts();
    renderFlashDeals();
    showToast(`Added ${product.name.substring(0, 20)}... to cart!`);
}

function updateQty(productId, delta) {
    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += delta;
        if (cart[existingIndex].quantity <= 0) {
            cart.splice(existingIndex, 1);
        }
    }
    saveCart();
    updateCartUI();
    renderProducts();
    renderFlashDeals();
}

function saveCart() {
    localStorage.setItem('fancho_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartBadge.textContent = totalItems;
    navCartTotal.textContent = `₹${itemsTotal}`;
    cartItemCountLabel.textContent = `(${totalItems} ${totalItems === 1 ? 'item' : 'items'})`;

    const freeShippingThreshold = 199;
    const progressFill = document.getElementById('shippingProgressFill');
    const shippingMsg = document.getElementById('shippingMsg');

    if (itemsTotal >= freeShippingThreshold) {
        deliveryFee = 0;
        shippingMsg.innerHTML = `<strong class="gold-text">🎉 Congratulations!</strong> You unlocked FREE Delivery!`;
        progressFill.style.width = '100%';
    } else {
        deliveryFee = 25;
        const diff = freeShippingThreshold - itemsTotal;
        const pct = Math.min(100, Math.round((itemsTotal / freeShippingThreshold) * 100));
        shippingMsg.innerHTML = `Add ₹${diff} more for <strong class="gold-text">FREE Delivery!</strong>`;
        progressFill.style.width = `${pct}%`;
    }

    billItemTotal.textContent = `₹${itemsTotal}`;
    billDeliveryFee.textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;

    let discountAmount = 0;
    if (activeCoupon === 'FANCHO100' && itemsTotal >= 299) {
        discountAmount = 100;
    } else if (activeCoupon === 'FRESH50') {
        discountAmount = Math.round(itemsTotal * 0.15);
    } else if (activeCoupon === 'MONSTER20') {
        discountAmount = Math.round(itemsTotal * 0.20);
    } else if (activeCoupon === 'SUPERFAST') {
        discountAmount = deliveryFee;
    }

    if (discountAmount > 0) {
        billDiscountRow.classList.remove('hidden');
        billDiscountAmount.textContent = `-₹${discountAmount}`;
    } else {
        billDiscountRow.classList.add('hidden');
    }

    const finalPay = Math.max(0, itemsTotal + (itemsTotal > 0 ? deliveryFee + 5 : 0) - discountAmount);
    billToPay.textContent = `₹${finalPay}`;
    checkoutBtnPayText.textContent = `₹${finalPay}`;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-products-state">
                <div class="empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
                <h3>Your cart is empty</h3>
                <p>Add items in 1 click to get 10-minute delivery!</p>
            </div>
        `;
    } else {
        cartItemsList.innerHTML = cart.map(item => `
            <div class="cart-item-row">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-weight">${item.weight}</div>
                    <div class="cart-item-price">₹${item.price * item.quantity} <span class="text-muted">(${item.price} each)</span></div>
                </div>
                <div class="qty-counter">
                    <button class="qty-btn" onclick="updateQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `).join('');
    }
}

function openCartDrawer() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCartDrawer() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

function handleSearch(query) {
    if (!query) {
        searchResultsDropdown.classList.remove('active');
        renderProducts();
        return;
    }

    const matches = PRODUCTS_DATA.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));

    if (matches.length > 0) {
        searchResultsDropdown.innerHTML = matches.slice(0, 5).map(m => `
            <div class="search-result-item" onclick="selectSearchResult('${m.id}')">
                <img src="${m.image}" alt="${m.name}">
                <div class="search-result-details">
                    <h5>${m.name}</h5>
                    <p>₹${m.price} • ${m.weight} • ⚡ ${m.eta}</p>
                </div>
            </div>
        `).join('');
        searchResultsDropdown.classList.add('active');
    } else {
        searchResultsDropdown.innerHTML = `<div class="search-result-item"><div class="search-result-details"><h5>No items found</h5></div></div>`;
        searchResultsDropdown.classList.add('active');
    }

    renderProducts();
}

function selectSearchResult(productId) {
    searchResultsDropdown.classList.remove('active');
    const card = document.getElementById(`card-${productId}`);
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.borderColor = '#FF1744';
        card.style.boxShadow = '0 0 22px rgba(255, 23, 68, 0.7)';
        setTimeout(() => {
            card.style.borderColor = '';
            card.style.boxShadow = '';
        }, 2000);
    }
}

function resetFilters() {
    searchInput.value = '';
    activeCategory = 'all';
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    document.querySelector('.cat-pill[data-category="all"]').classList.add('active');
    renderProducts();
}

function copyCoupon(code) {
    document.getElementById('couponInput').value = code;
    applyCoupon();
    openCartDrawer();
}

function applyCoupon() {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!code) return;

    if (code === 'FANCHO100') {
        if (itemsTotal < 299) {
            showToast('FANCHO100 requires minimum order of ₹299');
            return;
        }
        activeCoupon = 'FANCHO100';
    } else if (code === 'FRESH50') {
        activeCoupon = 'FRESH50';
    } else if (code === 'MONSTER20') {
        activeCoupon = 'MONSTER20';
    } else if (code === 'SUPERFAST') {
        activeCoupon = 'SUPERFAST';
    } else {
        showToast('Invalid Coupon Code');
        return;
    }

    document.getElementById('appliedCouponCode').textContent = activeCoupon;
    document.getElementById('appliedCouponTag').classList.remove('hidden');
    updateCartUI();
    showToast(`Coupon ${activeCoupon} applied successfully!`);
}

function removeCoupon() {
    activeCoupon = null;
    document.getElementById('couponInput').value = '';
    document.getElementById('appliedCouponTag').classList.add('hidden');
    updateCartUI();
    showToast('Coupon removed');
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Please add items to cart before checkout!');
        return;
    }

    if (!currentUser) {
        showToast('Please Sign In / Register to place your order!');
        openAuthModal('signin');
        return;
    }

    closeCartDrawer();
    openModal('trackingModal');
    startTrackingAnimation();
    showToast(`Order #FNC-89240 Placed for ${currentUser.name}!`);
}

function startTrackingAnimation() {
    trackingTimerSeconds = 8 * 60 + 45;
    const timerDisplay = document.getElementById('trackingTimerDisplay');
    const rider = document.getElementById('mapRider');

    if (trackingInterval) clearInterval(trackingInterval);

    trackingInterval = setInterval(() => {
        trackingTimerSeconds--;
        const mins = Math.floor(trackingTimerSeconds / 60);
        const secs = trackingTimerSeconds % 60;
        timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        const progress = Math.min(85, Math.max(15, Math.round(((525 - trackingTimerSeconds) / 525) * 85)));
        rider.style.left = `${progress}%`;

        if (trackingTimerSeconds <= 0) {
            clearInterval(trackingInterval);
            timerDisplay.textContent = "ARRIVED!";
        }
    }, 1000);
}

function startFlashTimer() {
    setInterval(() => {
        timerSeconds--;
        if (timerSeconds < 0) timerSeconds = 15 * 60;
        const m = Math.floor(timerSeconds / 60);
        const s = timerSeconds % 60;
        document.getElementById('timerMin').textContent = m.toString().padStart(2, '0');
        document.getElementById('timerSec').textContent = s.toString().padStart(2, '0');
    }, 1000);
}

function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function selectAddress(addressText, eta) {
    document.getElementById('selectedAddressText').textContent = addressText;
    document.getElementById('currentEta').textContent = eta;
    closeModal('addressModal');
    showToast(`Delivery location set to: ${addressText}`);
}

function checkPincode() {
    const pin = document.getElementById('pincodeInput').value;
    if (pin.length === 6) {
        selectAddress(`Pincode ${pin}, Express Delivery Zone`, '8 Mins');
    } else {
        showToast('Please enter a valid 6-digit Pincode');
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    const icon = document.getElementById('themeIcon');
    icon.className = newTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-bolt gold-text"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

function getCategoryName(cat) {
    const names = {
        fresh: "Fresh Produce & Vegetables",
        dairy: "Milk, Dairy & Bakery",
        snacks: "Snacks & Munchies",
        drinks: "Drinks & Juices",
        household: "Cleaning & Household",
        personal: "Personal Care",
        baby: "Baby & Family Needs"
    };
    return names[cat] || "Catalog";
}
