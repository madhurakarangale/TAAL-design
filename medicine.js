document.addEventListener('DOMContentLoaded', () => {
  const productsGrid = document.getElementById('medicineProductsGrid');
  const emptyResultsMsg = document.getElementById('emptyResultsMsg');
  const filterCategory = document.getElementById('filterCategory');
  const filterBrand = document.getElementById('filterBrand');
  const filterPrice = document.getElementById('filterPrice');
  const filterOffer = document.getElementById('filterOffer');
  const sortSelect = document.getElementById('sortSelect');
  const searchInput = document.getElementById('medicineSearch');
  const bannerSearchInput = document.getElementById('bannerMedicineSearch');
  const bannerSearchForm = document.getElementById('bannerSearchForm');
  const headerCartCount = document.getElementById('cartCount');
  const viewAllCategoriesBtn = document.getElementById('viewAllCategoriesBtn');
  const resetBrandFilterBtn = document.getElementById('resetBrandFilter');
  const readMoreBtn = document.getElementById('readMoreBtn');
  const aboutMoreText = document.getElementById('aboutMoreText');

  const catalog = [
    {
      id: 'med-tdf-lamivudine',
      name: 'Tenofovir Disoproxil Fumarate + Lamivudine IP',
      sub: '300 mg + 300 mg | Tablet',
      category: 'HIV Care',
      brand: 'Cipla',
      price: 620,
      mrp: 850,
      discount: 27,
      badgeTone: 'burgundy',
      offers: ['app', 'discount'],
      image: 'Assets/2.webp',
      prescriptionRequired: true
    },
    {
      id: 'med-paracetamol-500',
      name: 'Paracetamol 500mg',
      sub: '500 mg | Tablet',
      category: 'Pain Relief',
      brand: 'Cipla',
      price: 48,
      mrp: 56,
      discount: 15,
      badgeTone: 'mint',
      offers: ['discount'],
      image: 'Assets/3.webp',
      prescriptionRequired: false
    },
    {
      id: 'med-amoxicillin-500',
      name: 'Amoxicillin 500mg',
      sub: '500 mg | Capsule',
      category: 'Antibiotics',
      brand: 'Aurobindo Pharma',
      price: 72,
      mrp: 90,
      discount: 20,
      badgeTone: 'burgundy',
      offers: ['cashback', 'discount'],
      image: 'Assets/1.png',
      prescriptionRequired: true
    },
    {
      id: 'med-metformin-500',
      name: 'Metformin 500mg',
      sub: '500 mg | Tablet',
      category: 'Diabetes Care',
      brand: 'Emcure',
      price: 45,
      mrp: 50,
      discount: 10,
      badgeTone: 'mint',
      offers: ['cashback'],
      image: 'Assets/med-irny.png',
      prescriptionRequired: true
    },
    {
      id: 'med-ibuprofen-400',
      name: 'Ibuprofen 400mg',
      sub: '400 mg | Tablet',
      category: 'Pain Relief',
      brand: 'Spegra',
      price: 60,
      mrp: 80,
      discount: 25,
      badgeTone: 'burgundy',
      offers: ['app', 'discount'],
      image: 'Assets/2.webp',
      prescriptionRequired: false
    },
    {
      id: 'med-azithromycin-500',
      name: 'Azithromycin 500mg',
      sub: '500 mg | Tablet',
      category: 'Antibiotics',
      brand: 'Emcure',
      price: 88,
      mrp: 100,
      discount: 12,
      badgeTone: 'mint',
      offers: ['discount'],
      image: 'Assets/3.webp',
      prescriptionRequired: true
    }
  ];

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function updateHeaderCartBadge() {
    if (!headerCartCount) return;
    const count = window.TaalCart.count();
    headerCartCount.textContent = String(count);
    headerCartCount.hidden = false;
  }

  function syncActiveCategoryCards() {
    const val = filterCategory ? filterCategory.value : 'all';
    document.querySelectorAll('.med-v2-cat-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.category === val);
    });
  }

  function syncActiveBrandTiles() {
    const val = filterBrand ? filterBrand.value : 'all';
    document.querySelectorAll('.med-v2-brand-tile').forEach((tile) => {
      tile.classList.toggle('is-active', tile.dataset.brand === val);
    });
  }

  function getFilteredItems() {
    const category = filterCategory ? filterCategory.value : 'all';
    const brand = filterBrand ? filterBrand.value : 'all';
    const priceRange = filterPrice ? filterPrice.value : 'all';
    const offer = filterOffer ? filterOffer.value : 'all';
    const query = (bannerSearchInput && bannerSearchInput.value.trim())
      ? bannerSearchInput.value.trim().toLowerCase()
      : (searchInput ? searchInput.value.trim().toLowerCase() : '');

    let filtered = catalog.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (brand !== 'all' && item.brand !== brand) return false;
      if (offer !== 'all' && !item.offers.includes(offer)) return false;
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        if (item.price < min || item.price > max) return false;
      }
      if (query && !(`${item.name} ${item.sub} ${item.brand} ${item.category}`.toLowerCase().includes(query))) {
        return false;
      }
      return true;
    });

    const sortBy = sortSelect ? sortSelect.value : 'popularity';
    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      filtered = [...filtered].sort((a, b) => b.discount - a.discount);
    }

    return filtered;
  }

  function renderProducts() {
    const items = getFilteredItems();
    emptyResultsMsg.hidden = items.length > 0;
    productsGrid.hidden = items.length === 0;

    productsGrid.innerHTML = items.map((item) => `
      <article class="med-v2-card">
        <div class="med-v2-thumb">
          <span class="med-v2-badge med-v2-badge--${item.badgeTone}">${item.discount}% OFF</span>
          <button type="button" class="med-v2-wish" aria-label="Save ${item.name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <a href="product.html" aria-label="View ${item.name}"><img src="${item.image}" alt="${item.name}" loading="lazy" /></a>
        </div>
        <h3 class="med-v2-title"><a href="product.html">${item.name}</a></h3>
        <p class="med-v2-brand-mobile">${item.brand}</p>
        <p class="med-v2-sub">${item.sub}</p>
        <div class="med-v2-price-row">
          <span class="med-v2-price">${formatCurrency(item.price)}</span>
          <span class="med-v2-mrp">${formatCurrency(item.mrp)}</span>
        </div>
        ${(() => {
          const inCart = window.TaalCart.getItem(item.id);
          if (inCart && inCart.quantity > 0) {
            return `<div class="inline-cart-stepper" data-id="${item.id}" role="group" aria-label="Quantity for ${item.name}">
              <button type="button" data-step="dec" aria-label="Decrease quantity">−</button>
              <span>${inCart.quantity}</span>
              <button type="button" data-step="inc" aria-label="Increase quantity">+</button>
            </div>`;
          }
          return `<button type="button" class="med-v2-add-btn" data-id="${item.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add to cart
          </button>`;
        })()}
      </article>
    `).join('');
  }

  // Events
  productsGrid.addEventListener('click', (event) => {
    const wishBtn = event.target.closest('.med-v2-wish');
    if (wishBtn) {
      wishBtn.classList.toggle('is-liked');
      const path = wishBtn.querySelector('path');
      if (path) path.setAttribute('fill', wishBtn.classList.contains('is-liked') ? 'currentColor' : 'none');
      return;
    }

    const stepBtn = event.target.closest('.inline-cart-stepper button[data-step]');
    if (stepBtn) {
      const stepper = stepBtn.closest('.inline-cart-stepper');
      const id = stepper.dataset.id;
      const existing = window.TaalCart.getItem(id);
      if (existing) {
        const nextQty = stepBtn.dataset.step === 'inc' ? existing.quantity + 1 : existing.quantity - 1;
        window.TaalCart.updateQuantity(id, nextQty);
        updateHeaderCartBadge();
        renderProducts();
      }
      return;
    }

    const addBtn = event.target.closest('.med-v2-add-btn');
    if (!addBtn) return;

    const item = catalog.find((entry) => entry.id === addBtn.dataset.id);
    if (!item) return;

    window.TaalCart.addItem({
      id: item.id,
      name: item.name,
      pack: item.sub,
      image: item.image,
      price: item.price,
      mrp: item.mrp,
      quantity: 1,
      prescriptionRequired: item.prescriptionRequired
    });

    updateHeaderCartBadge();
    renderProducts();
  });

  [filterCategory, filterBrand, filterPrice, filterOffer, sortSelect].forEach((el) => {
    if (!el) return;
    el.addEventListener('change', () => {
      syncActiveCategoryCards();
      syncActiveBrandTiles();
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (bannerSearchInput) bannerSearchInput.value = searchInput.value;
      renderProducts();
    });
  }

  if (bannerSearchInput) {
    bannerSearchInput.addEventListener('input', () => {
      if (searchInput) searchInput.value = bannerSearchInput.value;
      renderProducts();
    });
  }

  if (bannerSearchForm) {
    bannerSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      renderProducts();
      document.getElementById('catalogSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.querySelectorAll('.med-v2-cat-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (!filterCategory) return;
      const cat = card.dataset.category;
      const hasOption = Array.from(filterCategory.options).some((opt) => opt.value === cat);
      if (hasOption) {
        filterCategory.value = filterCategory.value === cat ? 'all' : cat;
        syncActiveCategoryCards();
        renderProducts();
        document.getElementById('catalogSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (viewAllCategoriesBtn) {
    viewAllCategoriesBtn.addEventListener('click', () => {
      if (filterCategory) filterCategory.value = 'all';
      syncActiveCategoryCards();
      renderProducts();
    });
  }

  document.querySelectorAll('.med-v2-brand-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      if (!filterBrand) return;
      const brand = tile.dataset.brand;
      filterBrand.value = filterBrand.value === brand ? 'all' : brand;
      syncActiveBrandTiles();
      renderProducts();
    });
  });

  if (resetBrandFilterBtn) {
    resetBrandFilterBtn.addEventListener('click', () => {
      if (filterBrand) filterBrand.value = 'all';
      syncActiveBrandTiles();
      renderProducts();
    });
  }

  if (readMoreBtn && aboutMoreText) {
    readMoreBtn.addEventListener('click', () => {
      const expanded = readMoreBtn.getAttribute('aria-expanded') === 'true';
      readMoreBtn.setAttribute('aria-expanded', String(!expanded));
      aboutMoreText.hidden = expanded;
      readMoreBtn.innerHTML = expanded ? 'Read more <span aria-hidden="true">⌄</span>' : 'Read less <span aria-hidden="true">⌃</span>';
    });
  }

  // FAQs accordion (supports both .med-v2-faq-q and .faq-question)
  document.querySelectorAll('.med-v2-faq .faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const toggle = btn.querySelector('.faq-toggle');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.med-v2-faq .faq-item').forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        const otherToggle = other.querySelector('.faq-toggle');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherToggle) otherToggle.textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        if (toggle) toggle.textContent = '−';
      }
    });
  });

  document.querySelectorAll('.med-v2-faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.med-v2-faq-item');
      const answer = item.querySelector('.med-v2-faq-a');
      const plus = btn.querySelector('.med-v2-faq-plus');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.med-v2-faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.med-v2-faq-q').setAttribute('aria-expanded', 'false');
        other.querySelector('.med-v2-faq-a').hidden = true;
        other.querySelector('.med-v2-faq-plus').textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
        plus.textContent = '−';
      }
    });
  });

  window.addEventListener('taal-cart-updated', updateHeaderCartBadge);
  window.addEventListener('pageshow', updateHeaderCartBadge);

  window.addEventListener('storage', (event) => {
    if (event.key === 'taalHealthcareCart') updateHeaderCartBadge();
  });

  renderProducts();
  updateHeaderCartBadge();

  // Duplicate featured brand strip items once for a seamless mobile right-to-left marquee
  const brandsBarInner = document.querySelector('.med-v2-brands-bar-inner');
  if (brandsBarInner && !brandsBarInner.dataset.marqueeReady && window.innerWidth <= 768) {
    brandsBarInner.dataset.marqueeReady = 'true';
    const originalChildren = Array.from(brandsBarInner.children);
    const sep = document.createElement('span');
    sep.className = 'med-v2-brand-sep';
    sep.setAttribute('aria-hidden', 'true');
    brandsBarInner.appendChild(sep);
    originalChildren.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      brandsBarInner.appendChild(clone);
    });
  }
});
