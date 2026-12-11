// ==========================================================================
// Meesho Clone - Complete Application Logic
// ==========================================================================

// Global App State
const state = {
  products: [...MEESHO_DATA.products],
  filteredProducts: [...MEESHO_DATA.products],
  cart: JSON.parse(localStorage.getItem('MEESHO_CART')) || [],
  wishlist: JSON.parse(localStorage.getItem('MEESHO_WISHLIST')) || [],
  orders: JSON.parse(localStorage.getItem('MEESHO_ORDERS')) || [],
  currentUser: JSON.parse(localStorage.getItem('MEESHO_USER')) || null,
  appliedCoupon: null,
  activeProduct: null,
  selectedSize: null,
  filters: {
    category: 'all',
    subCategory: null,
    gender: 'All',
    priceRanges: [],
    minRating: 0,
    colors: [],
    fabrics: [],
    isMall: false,
    budgetMax: null,
    search: '',
    sort: 'relevance'
  },
  checkoutAddress: JSON.parse(localStorage.getItem('MEESHO_ADDRESS')) || null,
  checkoutPayment: 'COD'
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderMegaMenu();
  renderCircleCategories();
  renderFilterOptions();
  applyFiltersAndRender();
  updateCartUI();
  updateWishlistUI();
  updateUserUI();
  setupEventListeners();

  // If initial orders empty, add a default demo order for demo purposes
  if (state.orders.length === 0) {
    state.orders.push({
      id: 'MEE-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date(Date.now() - 86400000 * 2).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Shipped',
      total: 349,
      payment: 'Cash On Delivery',
      items: [
        {
          id: 'prod-001',
          title: 'Aagyeyi Graceful Embroidered Georgette Saree With Blouse',
          price: 349,
          quantity: 1,
          size: 'Free Size',
          image: MEESHO_DATA.products[0].images[0]
        }
      ]
    });
    localStorage.setItem('MEESHO_ORDERS', JSON.stringify(state.orders));
  }
});

// Setup DOM Event Listeners
function setupEventListeners() {
  // Search bar input
  const searchInput = document.getElementById('search-input');
  const mobileSearchInput = document.getElementById('mobile-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      state.filters.search = val;
      clearSearchBtn.classList.toggle('hidden', val.length === 0);
      showSearchSuggestions(val);
      applyFiltersAndRender();
    });

    // Close suggestions on outside click
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !document.getElementById('search-suggestions').contains(e.target)) {
        document.getElementById('search-suggestions').classList.add('hidden');
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.filters.search = '';
      clearSearchBtn.classList.add('hidden');
      document.getElementById('search-suggestions').classList.add('hidden');
      applyFiltersAndRender();
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value.trim();
      applyFiltersAndRender();
    });
  }

  // Header button triggers
  document.getElementById('cart-drawer-toggle-btn').addEventListener('click', () => toggleCartDrawer(true));
  document.getElementById('download-app-btn').addEventListener('click', openDownloadAppModal);
  document.getElementById('become-supplier-btn').addEventListener('click', openSupplierModal);
  document.getElementById('my-orders-link').addEventListener('click', (e) => {
    e.preventDefault();
    viewMyOrdersModal();
  });
  document.getElementById('my-wishlist-link').addEventListener('click', (e) => {
    e.preventDefault();
    openWishlistModal();
  });

  document.getElementById('profile-auth-btn').addEventListener('click', () => {
    if (state.currentUser) {
      logoutUser();
    } else {
      openAuthModal();
    }
  });
}

// --------------------------------------------------------------------------
// Mega Menu & Navigation
// --------------------------------------------------------------------------
function renderMegaMenu() {
  const container = document.getElementById('mega-nav-bar');
  if (!container) return;

  container.innerHTML = MEESHO_DATA.categories.map(cat => {
    const subGroupsHtml = cat.subcategories.map(group => `
      <div class="space-y-2">
        <h4 class="font-bold text-meesho-magenta text-xs uppercase tracking-wider">${group.group}</h4>
        <ul class="space-y-1 text-xs text-gray-600">
          ${group.items.map(item => `
            <li>
              <button 
                onclick="selectCategoryFilter('${cat.id}', '${item}')"
                class="hover:text-meesho-magenta text-left py-0.5 transition block w-full truncate"
              >
                ${item}
              </button>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');

    return `
      <div class="nav-category-item group">
        <span onclick="selectCategoryFilter('${cat.id}')">${cat.name}</span>
        <div class="mega-menu-dropdown grid grid-cols-5 gap-6">
          ${subGroupsHtml}
        </div>
      </div>
    `;
  }).join('');
}

// --------------------------------------------------------------------------
// Top Circle Categories Slider
// --------------------------------------------------------------------------
function renderCircleCategories() {
  const container = document.getElementById('circle-categories-container');
  if (!container) return;

  container.innerHTML = MEESHO_DATA.circleCategories.map(cat => `
    <div 
      onclick="selectCategoryFilter('${cat.categoryId}')" 
      class="group cursor-pointer flex flex-col items-center gap-2 p-1 transition transform hover:-translate-y-1"
    >
      <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden p-0.5 border-2 border-transparent group-hover:border-meesho-magenta transition shadow-sm bg-white">
        <img src="${cat.image}" alt="${cat.title}" class="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-300">
      </div>
      <span class="text-xs font-semibold text-gray-700 group-hover:text-meesho-magenta transition line-clamp-1">${cat.title}</span>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// Filter Sidebars & Custom Options
// --------------------------------------------------------------------------
function renderFilterOptions() {
  // Render Colors
  const colorsSet = new Map();
  MEESHO_DATA.products.forEach(p => {
    if (p.color && p.colorCode) {
      colorsSet.set(p.color, p.colorCode);
    }
  });

  const colorsContainer = document.getElementById('color-filters-container');
  if (colorsContainer) {
    colorsContainer.innerHTML = Array.from(colorsSet.entries()).map(([colorName, colorCode]) => `
      <button 
        onclick="toggleColorFilter('${colorName}', this)"
        class="w-7 h-7 rounded-full border-2 border-gray-300 flex items-center justify-center transition hover:scale-110 focus:outline-none"
        style="background-color: ${colorCode};"
        title="${colorName}"
        data-color="${colorName}"
      >
        <span class="text-white text-xs hidden">✓</span>
      </button>
    `).join('');
  }

  // Render Fabrics
  const fabrics = [...new Set(MEESHO_DATA.products.map(p => p.fabric).filter(Boolean))];
  const fabricsContainer = document.getElementById('fabric-filters-container');
  if (fabricsContainer) {
    fabricsContainer.innerHTML = fabrics.slice(0, 6).map(fabric => `
      <label class="flex items-center gap-2 cursor-pointer hover:text-meesho-magenta">
        <input type="checkbox" value="${fabric}" onchange="handleFabricCheckbox(this)" class="rounded text-meesho-magenta focus:ring-meesho-magenta">
        <span>${fabric}</span>
      </label>
    `).join('');
  }
}

// --------------------------------------------------------------------------
// Filter & Sort Logic
// --------------------------------------------------------------------------
function applyFiltersAndRender() {
  let list = [...MEESHO_DATA.products];

  // Category Filter
  if (state.filters.category && state.filters.category !== 'all') {
    list = list.filter(p => p.category === state.filters.category);
  }

  // SubCategory Filter
  if (state.filters.subCategory && state.filters.subCategory !== 'View All' && !state.filters.subCategory.startsWith('All ')) {
    list = list.filter(p => p.subCategory && p.subCategory.toLowerCase().includes(state.filters.subCategory.toLowerCase()));
  }

  // Gender Filter
  if (state.filters.gender && state.filters.gender !== 'All') {
    list = list.filter(p => p.gender === state.filters.gender || p.gender === 'Unisex');
  }

  // Price Range
  if (state.filters.priceRanges.length > 0) {
    list = list.filter(p => {
      return state.filters.priceRanges.some(range => {
        const [min, max] = range.split('-').map(Number);
        return p.price >= min && p.price <= max;
      });
    });
  }

  // Budget Filter
  if (state.filters.budgetMax) {
    list = list.filter(p => p.price <= state.filters.budgetMax);
  }

  // Minimum Rating
  if (state.filters.minRating > 0) {
    list = list.filter(p => p.rating >= state.filters.minRating);
  }

  // Colors
  if (state.filters.colors.length > 0) {
    list = list.filter(p => state.filters.colors.includes(p.color));
  }

  // Fabrics
  if (state.filters.fabrics.length > 0) {
    list = list.filter(p => state.filters.fabrics.includes(p.fabric));
  }

  // Assured Meesho Mall
  if (state.filters.isMall) {
    list = list.filter(p => p.isMall);
  }

  // Search keyword
  if (state.filters.search) {
    const q = state.filters.search.toLowerCase();
    list = list.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
      (p.fabric && p.fabric.toLowerCase().includes(q)) ||
      (p.color && p.color.toLowerCase().includes(q)) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Sort
  if (state.filters.sort === 'price-low-high') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.filters.sort === 'price-high-low') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.filters.sort === 'rating-high-low') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (state.filters.sort === 'newest') {
    list.reverse();
  }

  state.filteredProducts = list;
  renderProductsGrid();
  renderActiveFilterChips();

  // Results count
  const countEl = document.getElementById('product-results-count');
  if (countEl) {
    countEl.innerText = `Showing ${list.length} products`;
  }
}

// Render Products Grid
function renderProductsGrid() {
  const container = document.getElementById('products-grid');
  const emptyView = document.getElementById('no-products-view');
  if (!container) return;

  if (state.filteredProducts.length === 0) {
    container.innerHTML = '';
    emptyView.classList.remove('hidden');
    return;
  }

  emptyView.classList.add('hidden');

  container.innerHTML = state.filteredProducts.map(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    return `
      <div class="product-card group" onclick="openProductModal('${product.id}')">
        
        <!-- Image Area -->
        <div class="product-img-wrapper cursor-pointer">
          <img 
            src="${product.images[0]}" 
            alt="${product.title}" 
            class="product-img" 
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80'"
          >
          
          <!-- Badges -->
          <div class="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10 pointer-events-none">
            ${product.isMall ? '<span class="mall-badge shadow-sm">Mall</span>' : ''}
          </div>

          <!-- Wishlist Heart Button -->
          <button 
            type="button" 
            onclick="event.stopPropagation(); toggleWishlist('${product.id}')" 
            class="wishlist-btn ${isWishlisted ? 'active' : ''}"
            title="Add to Wishlist"
          >
            <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'text-meesho-pink fill-meesho-pink' : 'text-gray-400'}"></i>
          </button>
        </div>

        <!-- Product Details -->
        <div class="p-3.5 flex-1 flex flex-col justify-between space-y-2 cursor-pointer">
          <div>
            <h3 class="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-meesho-magenta transition leading-snug">
              ${product.title}
            </h3>

            <!-- Price & Discount -->
            <div class="flex items-baseline gap-2 mt-2">
              <span class="text-base sm:text-lg font-bold text-gray-900">₹${product.price}</span>
              <span class="text-xs text-gray-400 line-through">₹${product.mrp}</span>
              <span class="text-xs font-bold text-green-700">${product.discount}</span>
            </div>

            <!-- Free Delivery Tag -->
            <div class="mt-1">
              <span class="free-delivery-badge">Free Delivery</span>
            </div>
          </div>

          <!-- Rating & Reviews -->
          <div class="flex items-center justify-between pt-2 border-t border-gray-100">
            <div class="flex items-center gap-1.5">
              <span class="rating-badge">
                ${product.rating} ★
              </span>
              <span class="text-[11px] text-gray-400">(${product.reviewsCount.toLocaleString()})</span>
            </div>
            
            <button 
              type="button" 
              onclick="event.stopPropagation(); quickAddToCart('${product.id}')" 
              class="text-xs font-bold text-meesho-magenta hover:bg-pink-50 p-1.5 rounded transition"
              title="Add to Cart"
            >
              <i data-lucide="plus-circle" class="w-5 h-5"></i>
            </button>
          </div>

        </div>

      </div>
    `;
  }).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

// --------------------------------------------------------------------------
// Filter Handlers
// --------------------------------------------------------------------------
function selectCategoryFilter(categoryId, subCategory = null) {
  state.filters.category = categoryId;
  state.filters.subCategory = subCategory;
  state.filters.budgetMax = null;

  const catalogTitle = document.getElementById('catalog-title');
  if (catalogTitle) {
    const categoryObj = MEESHO_DATA.categories.find(c => c.id === categoryId);
    catalogTitle.innerText = subCategory || (categoryObj ? categoryObj.name : 'Products For You');
  }

  applyFiltersAndRender();
  document.getElementById('product-catalog').scrollIntoView({ behavior: 'smooth' });
}

function handleGenderFilter(val) {
  state.filters.gender = val;
  applyFiltersAndRender();
}

function handlePriceCheckbox(el) {
  if (el.checked) {
    state.filters.priceRanges.push(el.value);
  } else {
    state.filters.priceRanges = state.filters.priceRanges.filter(r => r !== el.value);
  }
  applyFiltersAndRender();
}

function handleRatingFilter(rating) {
  state.filters.minRating = rating;
  applyFiltersAndRender();
}

function toggleColorFilter(color, btn) {
  const index = state.filters.colors.indexOf(color);
  if (index > -1) {
    state.filters.colors.splice(index, 1);
    btn.querySelector('span').classList.add('hidden');
    btn.classList.remove('ring-2', 'ring-meesho-magenta');
  } else {
    state.filters.colors.push(color);
    btn.querySelector('span').classList.remove('hidden');
    btn.classList.add('ring-2', 'ring-meesho-magenta');
  }
  applyFiltersAndRender();
}

function handleFabricCheckbox(el) {
  if (el.checked) {
    state.filters.fabrics.push(el.value);
  } else {
    state.filters.fabrics = state.filters.fabrics.filter(f => f !== el.value);
  }
  applyFiltersAndRender();
}

function handleMallFilter(checked) {
  state.filters.isMall = checked;
  const cb = document.getElementById('meesho-mall-checkbox');
  if (cb) cb.checked = checked;
  applyFiltersAndRender();
}

function filterByBudget(maxPrice) {
  state.filters.budgetMax = maxPrice;
  const catalogTitle = document.getElementById('catalog-title');
  if (catalogTitle) catalogTitle.innerText = `Budget Store Under ₹${maxPrice}`;
  applyFiltersAndRender();
  document.getElementById('product-catalog').scrollIntoView({ behavior: 'smooth' });
}

function handleSortChange(sortVal) {
  state.filters.sort = sortVal;
  applyFiltersAndRender();
}

function resetAllFilters() {
  state.filters = {
    category: 'all',
    subCategory: null,
    gender: 'All',
    priceRanges: [],
    minRating: 0,
    colors: [],
    fabrics: [],
    isMall: false,
    budgetMax: null,
    search: '',
    sort: 'relevance'
  };

  // Reset form controls
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const mobileSearch = document.getElementById('mobile-search-input');
  if (mobileSearch) mobileSearch.value = '';
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) clearBtn.classList.add('hidden');

  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  const defaultRadio = document.querySelector('input[name="gender-filter"][value="All"]');
  if (defaultRadio) defaultRadio.checked = true;
  document.querySelectorAll('input[name="rating-filter"]').forEach(r => r.checked = false);

  const catalogTitle = document.getElementById('catalog-title');
  if (catalogTitle) catalogTitle.innerText = 'Products For You';

  renderFilterOptions();
  applyFiltersAndRender();
  showToast('All filters have been reset', 'info');
}

function renderActiveFilterChips() {
  const container = document.getElementById('active-filter-chips');
  if (!container) return;

  const chips = [];
  if (state.filters.category !== 'all') chips.push({ label: state.filters.category, type: 'category' });
  if (state.filters.subCategory) chips.push({ label: state.filters.subCategory, type: 'subCategory' });
  if (state.filters.gender !== 'All') chips.push({ label: state.filters.gender, type: 'gender' });
  if (state.filters.budgetMax) chips.push({ label: `Under ₹${state.filters.budgetMax}`, type: 'budget' });
  if (state.filters.isMall) chips.push({ label: 'Meesho Mall', type: 'mall' });
  state.filters.colors.forEach(c => chips.push({ label: c, type: 'color' }));

  container.innerHTML = chips.map(chip => `
    <span class="inline-flex items-center gap-1 bg-pink-50 text-meesho-magenta px-2 py-0.5 rounded text-[11px] font-semibold border border-pink-200">
      ${chip.label}
    </span>
  `).join('');
}

// Search Suggestions Autocomplete
function showSearchSuggestions(keyword) {
  const dropdown = document.getElementById('search-suggestions');
  if (!dropdown) return;

  if (!keyword || keyword.length < 2) {
    dropdown.classList.add('hidden');
    return;
  }

  const matches = MEESHO_DATA.products
    .filter(p => p.title.toLowerCase().includes(keyword.toLowerCase()) || p.category.includes(keyword.toLowerCase()))
    .slice(0, 5);

  if (matches.length === 0) {
    dropdown.innerHTML = `
      <div class="p-3 text-xs text-gray-500 text-center">
        No suggestions found for "<strong>${keyword}</strong>"
      </div>
    `;
    dropdown.classList.remove('hidden');
    return;
  }

  dropdown.innerHTML = matches.map(prod => `
    <div 
      onclick="selectSearchSuggestion('${prod.id}')"
      class="p-2.5 flex items-center gap-3 hover:bg-pink-50 cursor-pointer transition"
    >
      <img src="${prod.images[0]}" class="w-8 h-8 rounded object-cover">
      <div class="flex-1 truncate">
        <p class="text-xs font-semibold text-gray-800 truncate">${prod.title}</p>
        <p class="text-[10px] text-gray-500">₹${prod.price} • ${prod.category}</p>
      </div>
      <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-gray-400"></i>
    </div>
  `).join('');

  dropdown.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function selectSearchSuggestion(productId) {
  document.getElementById('search-suggestions').classList.add('hidden');
  openProductModal(productId);
}

// --------------------------------------------------------------------------
// Product Details Modal
// --------------------------------------------------------------------------
function openProductModal(productId) {
  const product = MEESHO_DATA.products.find(p => p.id === productId);
  if (!product) return;

  state.activeProduct = product;
  state.selectedSize = product.sizes[0] || 'Free Size';

  const modal = document.getElementById('product-modal');
  const modalBody = document.getElementById('product-modal-body');

  const isWishlisted = state.wishlist.includes(product.id);

  // Specifications rows
  const specRows = Object.entries(product.details || {}).map(([k, v]) => `
    <div class="flex justify-between py-1.5 border-b border-gray-100 text-xs">
      <span class="text-gray-500">${k}</span>
      <span class="font-semibold text-gray-800 text-right">${v}</span>
    </div>
  `).join('');

  modalBody.innerHTML = `
    <!-- Left: Gallery & Zoom -->
    <div class="space-y-4">
      <div class="aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200 relative group">
        <img 
          id="modal-main-img" 
          src="${product.images[0]}" 
          alt="${product.title}" 
          class="w-full h-full object-cover transition duration-300"
        >
        <button 
          onclick="toggleWishlist('${product.id}')" 
          class="wishlist-btn ${isWishlisted ? 'active' : ''} absolute top-3 right-3"
        >
          <i data-lucide="heart" class="w-5 h-5 ${isWishlisted ? 'text-meesho-pink fill-meesho-pink' : 'text-gray-400'}"></i>
        </button>
      </div>

      <!-- Thumbnail Selector -->
      <div class="flex gap-2 overflow-x-auto pb-1">
        ${product.images.map((img, idx) => `
          <button 
            onclick="switchModalImage('${img}', this)"
            class="w-16 h-20 rounded-lg overflow-hidden border-2 ${idx === 0 ? 'border-meesho-magenta' : 'border-gray-200'} shrink-0 hover:border-meesho-magenta transition"
          >
            <img src="${img}" class="w-full h-full object-cover">
          </button>
        `).join('')}
      </div>

      <!-- Action Buttons -->
      <div class="grid grid-cols-2 gap-3 pt-2">
        <button 
          onclick="addToCartFromModal()"
          class="btn-meesho-outline py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
        >
          <i data-lucide="shopping-bag" class="w-4 h-4"></i>
          <span>Add to Cart</span>
        </button>

        <button 
          onclick="buyNowFromModal()"
          class="btn-meesho-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-pink-200"
        >
          <i data-lucide="zap" class="w-4 h-4 fill-white"></i>
          <span>Buy Now</span>
        </button>
      </div>
    </div>

    <!-- Right: Specs, Pricing, Size, Reviews -->
    <div class="space-y-5 overflow-y-auto max-h-[78vh] pr-2">
      
      <div>
        <div class="flex items-center gap-2 mb-1">
          ${product.isMall ? '<span class="mall-badge">Meesho Mall</span>' : ''}
          <span class="text-xs text-meesho-green-dark bg-green-50 px-2 py-0.5 rounded font-bold">In Stock</span>
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-gray-900 leading-snug">${product.title}</h2>
        <p class="text-xs text-gray-500 mt-1">${product.category} • ${product.subCategory || ''}</p>
      </div>

      <!-- Pricing Strip -->
      <div class="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-1">
        <div class="flex items-baseline gap-3">
          <span class="text-2xl font-extrabold text-gray-900">₹${product.price}</span>
          <span class="text-sm text-gray-400 line-through">₹${product.mrp}</span>
          <span class="text-sm font-bold text-green-700">${product.discount}</span>
        </div>
        <p class="text-[11px] text-gray-500">Inclusive of all taxes • Free Delivery Guaranteed</p>
      </div>

      <!-- Size Selector -->
      <div>
        <div class="flex items-center justify-between mb-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-700">Select Size</h4>
          <button onclick="showToast('Standard India Sizing applied', 'info')" class="text-xs text-meesho-magenta font-semibold hover:underline">Size Chart</button>
        </div>
        <div class="flex flex-wrap gap-2">
          ${product.sizes.map((sz, idx) => `
            <button 
              onclick="selectSize('${sz}', this)"
              class="size-pill px-4 py-2 border rounded-lg text-xs font-bold transition ${idx === 0 ? 'border-meesho-magenta bg-pink-50 text-meesho-magenta' : 'border-gray-300 text-gray-700 hover:border-gray-400'}"
            >
              ${sz}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Delivery Pincode Checker -->
      <div class="bg-pink-50/50 p-3.5 rounded-xl border border-pink-100 space-y-2">
        <div class="flex items-center gap-1.5 text-xs font-bold text-gray-800">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-meesho-magenta"></i>
          <span>Check Delivery Time & Services</span>
        </div>
        <div class="flex gap-2">
          <input 
            type="text" 
            id="pincode-input" 
            placeholder="Enter 6-digit Pincode" 
            maxlength="6"
            class="flex-1 text-xs px-3 py-1.5 border border-gray-300 rounded focus:border-meesho-magenta outline-none font-medium"
          >
          <button 
            onclick="checkPincode()" 
            class="px-4 py-1.5 bg-meesho-magenta text-white font-bold text-xs rounded hover:bg-meesho-dark transition"
          >
            Check
          </button>
        </div>
        <p id="pincode-status" class="text-[11px] text-gray-600">Enter pincode to see estimated delivery date</p>
      </div>

      <!-- Product Specifications -->
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Product Details</h4>
        <div class="bg-white rounded-lg border border-gray-200 p-3 space-y-1">
          ${specRows}
        </div>
      </div>

      <!-- Ratings & Reviews -->
      <div class="border-t border-gray-200 pt-4 space-y-3">
        <h4 class="text-xs font-bold uppercase tracking-wider text-gray-700">Product Ratings & Reviews</h4>
        
        <div class="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
          <div class="text-center">
            <span class="text-3xl font-extrabold text-gray-900">${product.rating}</span>
            <div class="flex text-amber-400 text-xs mt-0.5 justify-center">★★★★★</div>
            <p class="text-[10px] text-gray-400 mt-0.5">${product.reviewsCount.toLocaleString()} Ratings</p>
          </div>
          <div class="flex-1 text-xs text-gray-600 space-y-1 border-l border-gray-200 pl-4">
            <div class="flex items-center gap-2">
              <span>5 ★</span>
              <div class="flex-1 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-green-500 h-full w-[70%]"></div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span>4 ★</span>
              <div class="flex-1 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-green-400 h-full w-[20%]"></div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span>3 ★</span>
              <div class="flex-1 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-amber-400 h-full w-[6%]"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Verified Reviews List -->
        <div class="space-y-3 pt-2">
          ${MEESHO_DATA.sampleReviews.map(rev => `
            <div class="border-b border-gray-100 pb-3 space-y-1 text-xs">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="rating-badge">${rev.rating} ★</span>
                  <span class="font-bold text-gray-800">${rev.author}</span>
                  <span class="text-[10px] text-green-700 font-semibold bg-green-50 px-1.5 py-0.2 rounded">✓ Verified</span>
                </div>
                <span class="text-gray-400 text-[10px]">${rev.date}</span>
              </div>
              <p class="text-gray-600 leading-relaxed">${rev.comment}</p>
            </div>
          `).join('')}
        </div>

      </div>

    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

function switchModalImage(src, btn) {
  const mainImg = document.getElementById('modal-main-img');
  if (mainImg) mainImg.src = src;

  btn.parentElement.querySelectorAll('button').forEach(b => {
    b.classList.remove('border-meesho-magenta');
    b.classList.add('border-gray-200');
  });
  btn.classList.add('border-meesho-magenta');
  btn.classList.remove('border-gray-200');
}

function selectSize(size, btn) {
  state.selectedSize = size;
  btn.parentElement.querySelectorAll('.size-pill').forEach(p => {
    p.classList.remove('border-meesho-magenta', 'bg-pink-50', 'text-meesho-magenta');
    p.classList.add('border-gray-300', 'text-gray-700');
  });
  btn.classList.add('border-meesho-magenta', 'bg-pink-50', 'text-meesho-magenta');
  btn.classList.remove('border-gray-300', 'text-gray-700');
}

function checkPincode() {
  const input = document.getElementById('pincode-input');
  const status = document.getElementById('pincode-status');
  const val = input.value.trim();

  if (!/^\d{6}$/.test(val)) {
    status.innerHTML = `<span class="text-red-500 font-bold">Please enter a valid 6-digit Pincode</span>`;
    return;
  }

  const deliveryDate = new Date(Date.now() + 86400000 * 3).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  });

  status.innerHTML = `
    <span class="text-green-700 font-bold flex items-center gap-1">
      ✓ Delivery by ${deliveryDate} | <span class="text-meesho-magenta font-extrabold">FREE Delivery</span>
    </span>
  `;
}

// --------------------------------------------------------------------------
// Cart & Drawer Logic
// --------------------------------------------------------------------------
function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (open) {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function quickAddToCart(productId) {
  const product = MEESHO_DATA.products.find(p => p.id === productId);
  if (!product) return;

  addToCart(product, product.sizes[0] || 'Free Size');
  showToast(`Added "${product.title.slice(0, 25)}..." to cart`, 'success');
}

function addToCartFromModal() {
  if (!state.activeProduct) return;
  addToCart(state.activeProduct, state.selectedSize || state.activeProduct.sizes[0] || 'Free Size');
  showToast('Item added to cart!', 'success');
  toggleCartDrawer(true);
}

function buyNowFromModal() {
  if (!state.activeProduct) return;
  addToCart(state.activeProduct, state.selectedSize || state.activeProduct.sizes[0] || 'Free Size');
  closeProductModal();
  openCheckoutModal();
}

function addToCart(product, size) {
  const existing = state.cart.find(item => item.id === product.id && item.size === size);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      size: size,
      image: product.images[0],
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
}

function updateCartQuantity(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveCart();
  updateCartUI();
  showToast('Item removed from cart', 'info');
}

function saveCart() {
  localStorage.setItem('MEESHO_CART', JSON.stringify(state.cart));
}

function updateCartUI() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-badge-count');
  const drawerCount = document.getElementById('cart-drawer-count');
  if (badge) badge.innerText = count;
  if (drawerCount) drawerCount.innerText = count;

  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-drawer-footer');
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center space-y-3">
        <div class="w-16 h-16 mx-auto bg-pink-50 text-meesho-magenta rounded-full flex items-center justify-center">
          <i data-lucide="shopping-bag" class="w-8 h-8"></i>
        </div>
        <h4 class="font-bold text-gray-800 text-sm">Your cart is empty</h4>
        <p class="text-xs text-gray-500 max-w-xs mx-auto">Looks like you haven't added anything to your cart yet.</p>
        <button onclick="toggleCartDrawer(false)" class="btn-meesho-primary px-5 py-2 rounded-lg text-xs font-bold mt-2">
          Shop Now
        </button>
      </div>
    `;
    if (footer) footer.classList.add('hidden');
    if (window.lucide) lucide.createIcons();
    return;
  }

  if (footer) footer.classList.remove('hidden');

  container.innerHTML = state.cart.map((item, idx) => `
    <div class="bg-white p-3 rounded-xl border border-gray-200 flex gap-3 relative group">
      <img src="${item.image}" alt="${item.title}" class="w-20 h-24 object-cover rounded-lg bg-gray-100 shrink-0">
      <div class="flex-1 flex flex-col justify-between">
        <div>
          <h4 class="text-xs font-semibold text-gray-800 line-clamp-1">${item.title}</h4>
          <p class="text-[11px] text-gray-500 mt-0.5">Size: <span class="font-bold text-gray-700">${item.size}</span></p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-sm font-bold text-gray-900">₹${item.price}</span>
            <span class="text-[11px] text-gray-400 line-through">₹${item.mrp}</span>
          </div>
        </div>

        <div class="flex items-center justify-between pt-1">
          <!-- Quantity buttons -->
          <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <button onclick="updateCartQuantity(${idx}, -1)" class="px-2.5 py-1 text-gray-600 hover:bg-gray-100 text-xs font-bold">-</button>
            <span class="px-3 py-1 text-xs font-bold text-gray-800 bg-gray-50">${item.quantity}</span>
            <button onclick="updateCartQuantity(${idx}, 1)" class="px-2.5 py-1 text-gray-600 hover:bg-gray-100 text-xs font-bold">+</button>
          </div>

          <!-- Remove Item -->
          <button onclick="removeFromCart(${idx})" class="text-gray-400 hover:text-red-500 p-1" title="Remove">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  calculateCartTotals();
  if (window.lucide) lucide.createIcons();
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + (item.mrp * item.quantity), 0);
  const actualPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const regularDiscount = subtotal - actualPrice;

  let couponSavings = 0;
  if (state.appliedCoupon) {
    if (state.appliedCoupon.discountType === 'flat') {
      couponSavings = state.appliedCoupon.value;
    } else {
      couponSavings = Math.round(actualPrice * (state.appliedCoupon.value / 100));
    }
  }

  const grandTotal = Math.max(0, actualPrice - couponSavings);

  document.getElementById('cart-subtotal-price').innerText = `₹${subtotal}`;
  document.getElementById('cart-discount-price').innerText = `- ₹${regularDiscount}`;
  document.getElementById('cart-grand-total').innerText = `₹${grandTotal}`;

  const couponRow = document.getElementById('coupon-row');
  const couponPriceEl = document.getElementById('cart-coupon-price');
  if (state.appliedCoupon && couponSavings > 0) {
    couponRow.style.display = 'flex';
    couponPriceEl.innerText = `- ₹${couponSavings}`;
  } else {
    couponRow.style.display = 'none';
  }

  return { subtotal, actualPrice, couponSavings, grandTotal };
}

// Coupon Logic
function applyCoupon() {
  const input = document.getElementById('coupon-input');
  const code = input.value.trim().toUpperCase();
  const totals = calculateCartTotals();

  const coupon = MEESHO_DATA.coupons.find(c => c.code === code);
  if (!coupon) {
    showToast('Invalid Coupon Code! Try MEESHO50 or FIRST100', 'info');
    return;
  }

  if (totals.actualPrice < coupon.minOrder) {
    showToast(`Coupon valid on orders above ₹${coupon.minOrder}`, 'info');
    return;
  }

  state.appliedCoupon = coupon;
  document.getElementById('applied-coupon-tag').classList.remove('hidden');
  document.getElementById('applied-coupon-text').innerText = `✓ ${coupon.code} applied (${coupon.desc})`;
  input.value = '';
  calculateCartTotals();
  showToast(`Coupon ${coupon.code} applied successfully!`, 'success');
}

function removeCoupon() {
  state.appliedCoupon = null;
  document.getElementById('applied-coupon-tag').classList.add('hidden');
  calculateCartTotals();
  showToast('Coupon removed', 'info');
}

// --------------------------------------------------------------------------
// Multi-Step Checkout Flow
// --------------------------------------------------------------------------
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Your cart is empty!', 'info');
    return;
  }

  toggleCartDrawer(false);
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Prefill saved address if any
  if (state.checkoutAddress) {
    document.getElementById('addr-name').value = state.checkoutAddress.name || '';
    document.getElementById('addr-phone').value = state.checkoutAddress.phone || '';
    document.getElementById('addr-house').value = state.checkoutAddress.house || '';
    document.getElementById('addr-street').value = state.checkoutAddress.street || '';
    document.getElementById('addr-pincode').value = state.checkoutAddress.pincode || '';
    document.getElementById('addr-city').value = state.checkoutAddress.city || '';
    document.getElementById('addr-state').value = state.checkoutAddress.state || '';
  }

  goToCheckoutStep(1);
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function goToCheckoutStep(step) {
  document.getElementById('checkout-step-1').classList.add('hidden');
  document.getElementById('checkout-step-2').classList.add('hidden');
  document.getElementById('checkout-step-3').classList.add('hidden');
  document.getElementById('order-success-view').classList.add('hidden');

  const s1Ind = document.getElementById('step-1-indicator');
  const s2Ind = document.getElementById('step-2-indicator');
  const s3Ind = document.getElementById('step-3-indicator');

  s1Ind.className = "w-7 h-7 rounded-full bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center";
  s2Ind.className = "w-7 h-7 rounded-full bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center";
  s3Ind.className = "w-7 h-7 rounded-full bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center";

  if (step === 1) {
    document.getElementById('checkout-step-1').classList.remove('hidden');
    s1Ind.className = "w-7 h-7 rounded-full bg-meesho-magenta text-white text-xs font-bold flex items-center justify-center";
  } else if (step === 2) {
    document.getElementById('checkout-step-2').classList.remove('hidden');
    s1Ind.className = "w-7 h-7 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center";
    s2Ind.className = "w-7 h-7 rounded-full bg-meesho-magenta text-white text-xs font-bold flex items-center justify-center";
  } else if (step === 3) {
    document.getElementById('checkout-step-3').classList.remove('hidden');
    s1Ind.className = "w-7 h-7 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center";
    s2Ind.className = "w-7 h-7 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center";
    s3Ind.className = "w-7 h-7 rounded-full bg-meesho-magenta text-white text-xs font-bold flex items-center justify-center";

    // Update Step 3 Summary
    const addr = state.checkoutAddress;
    document.getElementById('summary-address-text').innerHTML = `
      <strong>${addr.name}</strong> (${addr.phone})<br>
      ${addr.house}, ${addr.street}, ${addr.city}, ${addr.state} - <strong>${addr.pincode}</strong>
    `;

    const selectedPayment = document.querySelector('input[name="payment-method"]:checked').value;
    state.checkoutPayment = selectedPayment;
    document.getElementById('summary-payment-mode').innerText = 
      selectedPayment === 'COD' ? 'Cash On Delivery' : 
      selectedPayment === 'UPI' ? 'UPI (Google Pay / PhonePe)' : 'Credit / Debit Card';

    const totals = calculateCartTotals();
    document.getElementById('summary-final-total').innerText = `₹${totals.grandTotal}`;
  }
}

function handleAddressSubmit(e) {
  e.preventDefault();
  state.checkoutAddress = {
    name: document.getElementById('addr-name').value.trim(),
    phone: document.getElementById('addr-phone').value.trim(),
    house: document.getElementById('addr-house').value.trim(),
    street: document.getElementById('addr-street').value.trim(),
    pincode: document.getElementById('addr-pincode').value.trim(),
    city: document.getElementById('addr-city').value.trim(),
    state: document.getElementById('addr-state').value.trim()
  };

  localStorage.setItem('MEESHO_ADDRESS', JSON.stringify(state.checkoutAddress));
  goToCheckoutStep(2);
}

// Check API Availability & Sync with Backend
async function placeFinalOrder() {
  const totals = calculateCartTotals();
  const orderId = 'MEE-' + Math.floor(100000 + Math.random() * 900000);

  const newOrder = {
    id: orderId,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    status: 'Placed',
    total: totals.grandTotal,
    payment: state.checkoutPayment === 'COD' ? 'Cash On Delivery' : 'Paid Online (' + state.checkoutPayment + ')',
    address: state.checkoutAddress,
    items: [...state.cart]
  };

  // Attempt backend API sync
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.order && data.order.id) {
        newOrder.id = data.order.id;
      }
    }
  } catch (err) {
    console.log('Running in client-only or offline mode:', err);
  }

  state.orders.unshift(newOrder);
  localStorage.setItem('MEESHO_ORDERS', JSON.stringify(state.orders));

  // Clear Cart
  state.cart = [];
  state.appliedCoupon = null;
  saveCart();
  updateCartUI();

  // Show Success Screen
  document.getElementById('checkout-step-3').classList.add('hidden');
  document.getElementById('order-success-view').classList.remove('hidden');
  document.getElementById('placed-order-id').innerText = newOrder.id;
  document.getElementById('placed-order-payment').innerText = newOrder.payment;

  // Trigger Celebration Confetti
  triggerConfetti();
  showToast('Order placed successfully! Saved to database.', 'success');
}

// Confetti Celebration Effect
function triggerConfetti() {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  container.innerHTML = '';

  const colors = ['#9f2089', '#f43397', '#23b475', '#f59e0b', '#3b82f6'];

  for (let i = 0; i < 70; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = Math.random() * 8 + 6 + 'px';
    piece.style.height = Math.random() * 8 + 6 + 'px';
    piece.style.animationDuration = Math.random() * 2 + 2.5 + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = '';
  }, 4000);
}

// --------------------------------------------------------------------------
// Wishlist Logic
// --------------------------------------------------------------------------
function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast('Removed from Wishlist', 'info');
  } else {
    state.wishlist.push(productId);
    showToast('Saved to Wishlist ❤️', 'success');
  }

  localStorage.setItem('MEESHO_WISHLIST', JSON.stringify(state.wishlist));
  updateWishlistUI();
  renderProductsGrid();
}

function updateWishlistUI() {
  const count = state.wishlist.length;
  const badge = document.getElementById('wishlist-count-badge');
  const modalCount = document.getElementById('wishlist-modal-count');
  if (badge) badge.innerText = count;
  if (modalCount) modalCount.innerText = count;
}

function openWishlistModal() {
  const modal = document.getElementById('wishlist-modal');
  const container = document.getElementById('wishlist-items-container');

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="col-span-2 py-12 text-center space-y-2">
        <i data-lucide="heart" class="w-12 h-12 mx-auto text-gray-300"></i>
        <p class="font-bold text-gray-700 text-sm">Your Wishlist is Empty</p>
        <p class="text-xs text-gray-500">Explore products and tap the heart icon to save your favorites.</p>
      </div>
    `;
  } else {
    const wishlistedProducts = MEESHO_DATA.products.filter(p => state.wishlist.includes(p.id));
    container.innerHTML = wishlistedProducts.map(p => `
      <div class="border border-gray-200 rounded-xl p-3 flex gap-3 bg-white">
        <img src="${p.images[0]}" class="w-16 h-20 object-cover rounded-lg bg-gray-100">
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <h4 class="text-xs font-bold text-gray-800 line-clamp-1">${p.title}</h4>
            <p class="text-xs font-bold text-gray-900 mt-1">₹${p.price}</p>
          </div>
          <div class="flex gap-2 pt-2">
            <button onclick="quickAddToCart('${p.id}'); toggleWishlist('${p.id}'); openWishlistModal();" class="btn-meesho-primary text-[11px] px-3 py-1 rounded">
              Move to Cart
            </button>
            <button onclick="toggleWishlist('${p.id}'); openWishlistModal();" class="text-xs text-gray-400 hover:text-red-500">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
}

function closeWishlistModal() {
  document.getElementById('wishlist-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// --------------------------------------------------------------------------
// My Orders Modal
// --------------------------------------------------------------------------
function viewMyOrdersModal() {
  const modal = document.getElementById('orders-modal');
  const container = document.getElementById('orders-list-container');

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center space-y-2">
        <i data-lucide="package-x" class="w-12 h-12 mx-auto text-gray-300"></i>
        <p class="font-bold text-gray-700 text-sm">No orders placed yet</p>
        <p class="text-xs text-gray-500">Your placed orders and delivery tracking will appear here.</p>
      </div>
    `;
  } else {
    container.innerHTML = state.orders.map(order => `
      <div class="border border-gray-200 rounded-xl p-4 bg-white space-y-3">
        <div class="flex justify-between items-center border-b border-gray-100 pb-2 text-xs">
          <div>
            <span class="font-bold text-gray-800">Order ID:</span>
            <span class="font-mono text-meesho-magenta font-bold">${order.id}</span>
            <span class="text-gray-400 ml-2">• ${order.date}</span>
          </div>
          <span class="px-2 py-0.5 rounded font-bold text-[10px] ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-meesho-magenta'}">
            ${order.status}
          </span>
        </div>

        <div class="space-y-2">
          ${order.items.map(item => `
            <div class="flex items-center gap-3">
              <img src="${item.image}" class="w-12 h-14 object-cover rounded bg-gray-50">
              <div class="flex-1 text-xs">
                <p class="font-medium text-gray-800 line-clamp-1">${item.title}</p>
                <p class="text-gray-500">Qty: ${item.quantity} • Size: ${item.size} • ₹${item.price}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Tracking Bar -->
        <div class="bg-gray-50 p-2.5 rounded-lg border border-gray-100 space-y-1.5 text-[11px]">
          <div class="flex justify-between text-gray-500 font-medium">
            <span class="text-meesho-magenta font-bold">✓ Placed</span>
            <span class="${order.status !== 'Placed' ? 'text-meesho-magenta font-bold' : ''}">Packed</span>
            <span class="${order.status === 'Shipped' || order.status === 'Delivered' ? 'text-meesho-magenta font-bold' : ''}">Shipped</span>
            <span class="${order.status === 'Delivered' ? 'text-green-700 font-bold' : ''}">Delivered</span>
          </div>
          <div class="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div class="bg-meesho-magenta h-full ${order.status === 'Placed' ? 'w-1/4' : order.status === 'Shipped' ? 'w-3/4' : 'w-full bg-green-600'}"></div>
          </div>
        </div>

        <div class="flex justify-between items-center pt-1 text-xs font-bold text-gray-800">
          <span>Total Paid: ₹${order.total}</span>
          <button onclick="showToast('Invoice downloaded for ${order.id}', 'info')" class="text-meesho-magenta hover:underline font-semibold">
            Download Invoice
          </button>
        </div>
      </div>
    `).join('');
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
}

function closeOrdersModal() {
  document.getElementById('orders-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// --------------------------------------------------------------------------
// Auth & User State
// --------------------------------------------------------------------------
function openAuthModal() {
  document.getElementById('auth-modal').classList.add('active');
  document.getElementById('auth-step-phone').classList.remove('hidden');
  document.getElementById('auth-step-otp').classList.add('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function sendAuthOTP() {
  const phone = document.getElementById('auth-phone-input').value.trim();
  if (!/^\d{10}$/.test(phone)) {
    showToast('Please enter a valid 10-digit mobile number', 'info');
    return;
  }

  document.getElementById('auth-step-phone').classList.add('hidden');
  document.getElementById('auth-step-otp').classList.remove('hidden');
  showToast(`OTP sent to +91 ${phone}. Demo OTP: 123456`, 'info');
}

function verifyAuthOTP() {
  const phone = document.getElementById('auth-phone-input').value.trim();
  state.currentUser = {
    name: 'Customer ' + phone.slice(-4),
    phone: phone
  };

  localStorage.setItem('MEESHO_USER', JSON.stringify(state.currentUser));
  updateUserUI();
  closeAuthModal();
  showToast('Logged in successfully! Welcome to Meesho.', 'success');
}

function logoutUser() {
  state.currentUser = null;
  localStorage.removeItem('MEESHO_USER');
  updateUserUI();
  showToast('Signed out of Meesho', 'info');
}

function updateUserUI() {
  const displayName = document.getElementById('user-display-name');
  const welcomeText = document.getElementById('dropdown-welcome-text');
  const authBtn = document.getElementById('profile-auth-btn');

  if (state.currentUser) {
    if (displayName) displayName.innerText = state.currentUser.name.split(' ')[0];
    if (welcomeText) welcomeText.innerText = `Hello, ${state.currentUser.name}`;
    if (authBtn) {
      authBtn.innerText = 'Sign Out';
      authBtn.className = 'w-full mt-2 py-1.5 bg-gray-100 text-gray-700 font-semibold rounded text-sm hover:bg-red-50 hover:text-red-600 transition';
    }
  } else {
    if (displayName) displayName.innerText = 'Profile';
    if (welcomeText) welcomeText.innerText = 'Hello User';
    if (authBtn) {
      authBtn.innerText = 'Sign In / Sign Up';
      authBtn.className = 'w-full mt-2 py-1.5 bg-meesho-magenta text-white font-semibold rounded text-sm hover:bg-meesho-dark transition';
    }
  }
}

// --------------------------------------------------------------------------
// Supplier & Download App Modals
// --------------------------------------------------------------------------
function openSupplierModal() {
  document.getElementById('supplier-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeSupplierModal() {
  document.getElementById('supplier-modal').classList.remove('active');
  document.body.style.overflow = '';
}
async function handleSupplierRegistration(e) {
  e.preventDefault();
  const form = e.target;
  const storeName = form.querySelector('input[type="text"]').value;
  const phone = form.querySelector('input[type="tel"]').value;

  try {
    await fetch('/api/supplier/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeName, phone })
    });
  } catch (err) {
    console.log('Saved locally or offline mode');
  }

  closeSupplierModal();
  showToast('Supplier request submitted! Our onboarding manager will call you within 24 hrs.', 'success');
}

function openDownloadAppModal() {
  document.getElementById('download-app-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeDownloadAppModal() {
  document.getElementById('download-app-modal').classList.remove('active');
  document.body.style.overflow = '';
}

// --------------------------------------------------------------------------
// Toast Notification Engine
// --------------------------------------------------------------------------
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle-2' : 'info'}" class="w-4 h-4 text-${type === 'success' ? 'green-400' : 'pink-400'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.remove();
  }, 3500);
}
