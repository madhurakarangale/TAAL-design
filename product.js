document.addEventListener('DOMContentLoaded', () => {
  // Thumbnail & mobile dot switcher
  const mainImg = document.getElementById('pdpMainImg');
  const thumbs = document.querySelectorAll('.pdp-thumb');
  const imgDots = document.querySelectorAll('.pdp-img-dot');

  function setProductImageView(view) {
    thumbs.forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    imgDots.forEach((d) => d.classList.toggle('is-active', d.dataset.view === view));
    if (mainImg) {
      mainImg.style.transform = view === 'pack' ? 'scale(1.06)' : 'scale(1)';
    }
  }

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => setProductImageView(btn.dataset.view));
  });

  imgDots.forEach((dot) => {
    dot.addEventListener('click', () => setProductImageView(dot.dataset.view));
  });

  // Mobile Read more / Read less toggle for tagline + Salts
  const mobileReadMoreBtn = document.getElementById('pdpMobileReadMore');
  const topHeroGrid = document.getElementById('medical-description');
  if (mobileReadMoreBtn && topHeroGrid) {
    mobileReadMoreBtn.addEventListener('click', () => {
      const isOpen = topHeroGrid.classList.toggle('is-info-open');
      mobileReadMoreBtn.setAttribute('aria-expanded', String(isOpen));
      mobileReadMoreBtn.innerHTML = isOpen
        ? 'Read less <span aria-hidden="true">⌃</span>'
        : 'Read more <span aria-hidden="true">⌄</span>';
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.pdp-faq-item');
  faqItems.forEach((item) => {
    const qBtn = item.querySelector('.pdp-faq-q');
    const plus = item.querySelector('.pdp-faq-plus');
    if (!qBtn) return;

    qBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const ob = other.querySelector('.pdp-faq-q');
        const op = other.querySelector('.pdp-faq-plus');
        if (ob) ob.setAttribute('aria-expanded', 'false');
        if (op) op.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        qBtn.setAttribute('aria-expanded', 'true');
        if (plus) plus.textContent = '−';
      }
    });
  });

  // Pack size selector
  const buyPrice = document.getElementById('buyBoxPrice');
  const buyMrp = document.getElementById('buyBoxMrp');
  const buyOff = document.getElementById('buyBoxOff');
  const packLabel = document.getElementById('selectedPackLabel');
  const floatingTitle = document.getElementById('floatingCartTitle');
  const stickyBar = document.getElementById('pdpStickyTopBar');
  const stickyPrice = document.getElementById('stickyBarPrice');
  const stickyMrp = document.getElementById('stickyBarMrp');
  const stickyPack = document.getElementById('stickyBarPack');
  const stickyAddBtn = document.getElementById('stickyAddToCart');
  const stickyBuyBtn = document.getElementById('stickyBuyNow');
  const siteHeader = document.querySelector('.site-header');
  const heroSection = document.getElementById('medical-description');

  document.querySelectorAll('.pdp-pack-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.pdp-pack-option').forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      if (buyPrice) buyPrice.textContent = opt.dataset.price;
      if (buyMrp) buyMrp.textContent = opt.dataset.mrp;
      if (buyOff) buyOff.textContent = opt.dataset.off;
      if (packLabel) packLabel.textContent = opt.dataset.label;
      if (floatingTitle) floatingTitle.textContent = `${opt.dataset.price} · Viropil Tablet`;
      if (stickyPrice) stickyPrice.textContent = opt.dataset.price;
      if (stickyMrp) stickyMrp.textContent = opt.dataset.mrp;
      const optShortName = opt.querySelector('.pack-opt-top span')?.textContent?.trim();
      if (stickyPack && optShortName) stickyPack.textContent = `· ${optShortName}`;
    });
  });

  // Sticky Top Product Summary Bar visibility & header offset
  function getEffectiveHeaderOffset() {
    if (!siteHeader) return 0;
    const pos = window.getComputedStyle(siteHeader).position;
    if (pos === 'sticky' || pos === 'fixed') {
      return siteHeader.getBoundingClientRect().height;
    }
    return 0;
  }

  function updateStickyTopBarPosition() {
    if (!stickyBar) return;
    if (window.innerWidth <= 768) {
      stickyBar.style.top = '';
      return;
    }
    stickyBar.style.top = `${getEffectiveHeaderOffset()}px`;
  }

  function updateStickyTopBarVisibility() {
    if (!stickyBar || !heroSection) return;
    let shouldShow = false;
    if (window.innerWidth <= 768) {
      const quickBoxEl = document.getElementById('quickLinksBox');
      if (quickBoxEl) {
        shouldShow = quickBoxEl.getBoundingClientRect().top <= window.innerHeight - 20;
      } else {
        shouldShow = heroSection.getBoundingClientRect().bottom <= getEffectiveHeaderOffset() + 16;
      }
    } else {
      const offset = getEffectiveHeaderOffset();
      const heroRect = heroSection.getBoundingClientRect();
      shouldShow = heroRect.bottom <= offset + 16;
    }
    stickyBar.classList.toggle('is-visible', shouldShow);
    stickyBar.setAttribute('aria-hidden', String(!shouldShow));
  }

  if (stickyBar) {
    updateStickyTopBarPosition();
    updateStickyTopBarVisibility();
    window.addEventListener('scroll', updateStickyTopBarVisibility, { passive: true });
    window.addEventListener('resize', () => {
      updateStickyTopBarPosition();
      updateStickyTopBarVisibility();
    });
  }

  // Quick PIN switcher
  const pinBtn = document.getElementById('pdpPinBtn');
  const pinValue = document.getElementById('pdpPinValue');
  if (pinBtn && pinValue) {
    const pins = ['Pune, 411002', 'Mumbai, 400001', 'Bengaluru, 560001', 'Delhi, 110001'];
    let pinIdx = 0;
    pinBtn.addEventListener('click', () => {
      pinIdx = (pinIdx + 1) % pins.length;
      pinValue.textContent = pins[pinIdx];
    });
  }

  // Cart counter & Right-Side Cart Drawer synced with window.TaalCart
  const cartBadge = document.getElementById('cartCount');
  const floatingCartBar = document.getElementById('floatingCartBar');
  const floatingCount = document.getElementById('floatingCartCount');
  const floatingSub = document.getElementById('floatingCartSub');
  const floatingAddBtn = document.getElementById('floatingAddBtn');
  const pdpBuyBtn = document.getElementById('pdpBuyNow');

  const drawer = document.getElementById('pdpCartDrawer');
  const drawerBackdrop = document.getElementById('pdpCartDrawerBackdrop');
  const drawerClose = document.getElementById('pdpDrawerClose');
  const drawerCount = document.getElementById('pdpDrawerCount');
  const drawerItems = document.getElementById('pdpDrawerItems');
  const drawerOffers = document.getElementById('pdpDrawerOffers');
  const drawerAddresses = document.getElementById('pdpDrawerAddresses');
  const drawerItemsLabel = document.getElementById('pdpDrawerItemsLabel');
  const drawerSubtotal = document.getElementById('pdpDrawerSubtotal');
  const drawerDelivery = document.getElementById('pdpDrawerDelivery');
  const drawerDiscountRow = document.getElementById('pdpDrawerDiscountRow');
  const drawerDiscount = document.getElementById('pdpDrawerDiscount');
  const drawerTotal = document.getElementById('pdpDrawerTotal');
  const drawerPayBtn = document.getElementById('pdpDrawerPayBtn');
  const drawerPayAmount = document.getElementById('pdpDrawerPayAmount');

  const mainProductId = 'medicine-viropil-pep-tablet';
  let activeDrawerOffer = { id: 'save100', type: 'flat', value: 100 };
  let selectedDrawerAddrId = 'default-home';

  function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getSelectedPackProduct() {
    const activePack = document.querySelector('.pdp-pack-option.active');
    const price = Number((activePack?.dataset.price || buyPrice?.textContent || '2900').replace(/[^\d]/g, '')) || 2900;
    const mrp = Number((activePack?.dataset.mrp || buyMrp?.textContent || '4121').replace(/[^\d]/g, '')) || 4121;
    const pack = activePack?.dataset.label || '1 BOTTLE OF 30 TABLETS';
    return {
      id: mainProductId,
      name: 'Viropil PEP Tablet',
      pack,
      image: 'Assets/2.webp',
      price,
      mrp,
      quantity: 1,
      prescriptionRequired: true
    };
  }

  function getDrawerAddresses() {
    const fallback = [
      {
        id: 'default-home',
        name: 'Madhura Karangale',
        line: '123 Green Park, Near ABC School, Pune, Maharashtra – 411001'
      },
      {
        id: 'default-work',
        name: 'Madhura Karangale (Work)',
        line: '401 Ganga Prestige Arcade, Laxmi Road, Pune – 411002'
      }
    ];
    try {
      const saved = JSON.parse(window.localStorage.getItem('taalHealthcareSavedAddresses') || '[]');
      if (Array.isArray(saved) && saved.length > 0) {
        return saved.map((a) => ({
          id: a.id,
          name: `${a.firstName} ${a.lastName}`.trim(),
          line: `${a.address}, ${a.city}, ${a.state} – ${a.pinCode}`
        }));
      }
    } catch {
      // use fallback
    }
    return fallback;
  }

  function renderDrawerAddresses() {
    if (!drawerAddresses) return;
    const addrs = getDrawerAddresses();
    if (!addrs.some((a) => a.id === selectedDrawerAddrId)) {
      selectedDrawerAddrId = addrs[0].id;
    }
    drawerAddresses.innerHTML = addrs.map((addr) => `
      <label class="pdp-drawer-addr-option${addr.id === selectedDrawerAddrId ? ' is-selected' : ''}">
        <input type="radio" name="pdpDrawerAddress" value="${addr.id}" ${addr.id === selectedDrawerAddrId ? 'checked' : ''} />
        <div>
          <strong>${addr.name}</strong>
          <span>${addr.line}</span>
        </div>
      </label>
    `).join('');
  }

  function renderCartDrawer() {
    if (!drawer) return;
    const items = window.TaalCart.read();
    const totalCount = items.reduce((sum, it) => sum + it.quantity, 0);
    const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;

    let discount = 0;
    if (activeDrawerOffer && subtotal > 0) {
      discount = activeDrawerOffer.type === 'percent'
        ? Math.round((subtotal * activeDrawerOffer.value) / 100)
        : Math.min(subtotal, activeDrawerOffer.value);
    }
    const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

    if (drawerCount) drawerCount.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    if (drawerItemsLabel) drawerItemsLabel.textContent = `Items (${totalCount})`;
    if (drawerSubtotal) drawerSubtotal.textContent = formatINR(subtotal);
    if (drawerDelivery) {
      drawerDelivery.textContent = deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee);
      drawerDelivery.classList.toggle('is-free', deliveryFee === 0);
    }
    if (drawerDiscountRow && drawerDiscount) {
      drawerDiscountRow.hidden = discount <= 0;
      drawerDiscount.textContent = `- ${formatINR(discount)}`;
    }
    if (drawerTotal) drawerTotal.textContent = formatINR(finalTotal);
    if (drawerPayAmount) drawerPayAmount.textContent = formatINR(finalTotal);
    if (drawerPayBtn) drawerPayBtn.classList.toggle('is-disabled', items.length === 0);

    if (drawerItems) {
      if (items.length === 0) {
        drawerItems.innerHTML = '<div class="pdp-drawer-empty">Your cart is empty. Add a medicine to continue.</div>';
      } else {
        drawerItems.innerHTML = items.map((item) => `
          <div class="pdp-drawer-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" />
            <div class="pdp-drawer-item-info">
              <div class="pdp-drawer-item-top">
                <strong>${item.name}</strong>
                <button type="button" class="pdp-drawer-item-remove" data-drawer-remove="${item.id}">Remove</button>
              </div>
              <span class="pdp-drawer-item-pack">${item.pack || 'Standard pack'}</span>
              <div class="pdp-drawer-item-bottom">
                <div class="pdp-drawer-qty" role="group" aria-label="Quantity for ${item.name}">
                  <button type="button" data-drawer-step="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                  <span>${item.quantity}</span>
                  <button type="button" data-drawer-step="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
                </div>
                <strong class="pdp-drawer-item-price">${formatINR(item.price * item.quantity)}</strong>
              </div>
            </div>
          </div>
        `).join('');
      }
    }
  }

  function openCartDrawer() {
    if (!drawer || !drawerBackdrop) return;
    renderDrawerAddresses();
    renderCartDrawer();
    drawerBackdrop.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (floatingCartBar) floatingCartBar.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.hidden = true;
    if (floatingCartBar) floatingCartBar.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  const pdpAddBtn = document.getElementById('pdpAddToCart');

  function syncPdpCountUI() {
    const totalCount = window.TaalCart.count();
    if (cartBadge) {
      cartBadge.textContent = String(totalCount);
      cartBadge.hidden = false;
    }
    if (floatingCount) {
      floatingCount.textContent = String(totalCount);
    }
    if (floatingSub) {
      floatingSub.textContent = totalCount === 0 ? 'Cart empty' : (totalCount === 1 ? '1 item in cart' : `${totalCount} items in cart`);
    }
  }

  function renderStepperForButton(btn) {
    if (!btn) return;
    const itemInCart = window.TaalCart.getItem(mainProductId);
    const qty = itemInCart ? itemInCart.quantity : 0;
    let stepper = btn.parentElement.querySelector(`.inline-cart-stepper[data-for="${btn.id}"]`);

    if (qty > 0) {
      btn.hidden = true;
      if (!stepper) {
        stepper = document.createElement('div');
        stepper.className = 'inline-cart-stepper';
        stepper.dataset.for = btn.id;
        stepper.setAttribute('role', 'group');
        stepper.setAttribute('aria-label', 'Product quantity in cart');
        stepper.innerHTML = `<button type="button" data-step="dec" aria-label="Decrease quantity">−</button><span>${qty}</span><button type="button" data-step="inc" aria-label="Increase quantity">+</button>`;
        stepper.addEventListener('click', (e) => {
          const stepBtn = e.target.closest('button[data-step]');
          if (!stepBtn) return;
          const cur = window.TaalCart.getItem(mainProductId);
          const curQty = cur ? cur.quantity : 0;
          const nextQty = stepBtn.dataset.step === 'inc' ? curQty + 1 : Math.max(0, curQty - 1);
          window.TaalCart.updateQuantity(mainProductId, nextQty);
          syncAllCartViews();
        });
        btn.insertAdjacentElement('afterend', stepper);
      } else {
        stepper.querySelector('span').textContent = String(qty);
        stepper.hidden = false;
      }
    } else {
      if (stepper) stepper.hidden = true;
      btn.hidden = false;
    }
  }

  function syncPdpAddButtons() {
    renderStepperForButton(pdpAddBtn);
    renderStepperForButton(stickyAddBtn);
  }

  function syncAllCartViews() {
    syncPdpCountUI();
    syncPdpAddButtons();
    renderCartDrawer();
  }

  if (pdpAddBtn) {
    pdpAddBtn.addEventListener('click', () => {
      window.TaalCart.addItem(getSelectedPackProduct());
      syncAllCartViews();
    });
  }

  if (pdpBuyBtn) {
    pdpBuyBtn.addEventListener('click', () => {
      if (!window.TaalCart.getItem(mainProductId)) {
        window.TaalCart.addItem(getSelectedPackProduct());
      }
      window.location.href = 'checkout.html';
    });
  }

  if (stickyAddBtn) {
    stickyAddBtn.addEventListener('click', () => {
      window.TaalCart.addItem(getSelectedPackProduct());
      syncAllCartViews();
    });
  }

  if (stickyBuyBtn) {
    stickyBuyBtn.addEventListener('click', () => {
      if (!window.TaalCart.getItem(mainProductId)) {
        window.TaalCart.addItem(getSelectedPackProduct());
      }
      window.location.href = 'checkout.html';
    });
  }

  if (floatingAddBtn) {
    floatingAddBtn.addEventListener('click', () => {
      window.TaalCart.addItem(getSelectedPackProduct());
      syncAllCartViews();
      floatingAddBtn.textContent = 'Added ✓';
      setTimeout(() => {
        floatingAddBtn.textContent = 'Add to cart';
      }, 1100);
    });
  }

  document.querySelectorAll('.alt-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.alt-med-card');
      const name = card?.querySelector('h3')?.textContent?.trim() || 'Alternative Medicine';
      const pack = card?.querySelector('.alt-pack')?.textContent?.trim() || 'Pack of 30 tablets';
      const price = Number((card?.querySelector('.alt-price')?.textContent || '950').replace(/[^\d]/g, '')) || 950;
      const image = card?.querySelector('img')?.getAttribute('src') || 'Assets/2.webp';
      window.TaalCart.addItem({
        id: `medicine-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name,
        pack,
        image,
        price,
        mrp: price,
        quantity: 1,
        prescriptionRequired: true
      });
      syncAllCartViews();
      const orig = btn.textContent;
      btn.textContent = 'Added ✓';
      setTimeout(() => {
        btn.textContent = orig;
      }, 1100);
    });
  });

  // Drawer interactions
  if (floatingCartBar) {
    floatingCartBar.addEventListener('click', openCartDrawer);
  }
  if (drawerClose) drawerClose.addEventListener('click', closeCartDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCartDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      closeCartDrawer();
    }
  });

  if (drawerItems) {
    drawerItems.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('button[data-drawer-remove]');
      if (removeBtn) {
        window.TaalCart.removeItem(removeBtn.dataset.drawerRemove);
        syncAllCartViews();
        return;
      }
      const stepBtn = e.target.closest('button[data-drawer-step]');
      if (stepBtn) {
        const id = stepBtn.dataset.id;
        const item = window.TaalCart.getItem(id);
        if (!item) return;
        const nextQty = stepBtn.dataset.drawerStep === 'inc' ? item.quantity + 1 : item.quantity - 1;
        window.TaalCart.updateQuantity(id, nextQty);
        syncAllCartViews();
      }
    });
  }

  if (drawerOffers) {
    drawerOffers.addEventListener('click', (e) => {
      const offerBtn = e.target.closest('.pdp-drawer-offer');
      if (!offerBtn) return;
      const isSame = activeDrawerOffer && activeDrawerOffer.id === offerBtn.dataset.offerId;
      drawerOffers.querySelectorAll('.pdp-drawer-offer').forEach((b) => b.classList.remove('is-active'));
      if (isSame) {
        activeDrawerOffer = null;
      } else {
        offerBtn.classList.add('is-active');
        activeDrawerOffer = {
          id: offerBtn.dataset.offerId,
          type: offerBtn.dataset.discountType,
          value: Number(offerBtn.dataset.discountValue)
        };
      }
      renderCartDrawer();
    });
  }

  if (drawerAddresses) {
    drawerAddresses.addEventListener('change', (e) => {
      const radio = e.target.closest('input[name="pdpDrawerAddress"]');
      if (!radio) return;
      selectedDrawerAddrId = radio.value;
      renderDrawerAddresses();
    });
  }

  window.addEventListener('taal-cart-updated', syncAllCartViews);
  window.addEventListener('storage', (e) => {
    if (e.key === 'taalHealthcareCart') syncAllCartViews();
  });

  syncAllCartViews();

  // Quick Links mobile collapse & active highlight
  const quickBox = document.getElementById('quickLinksBox');
  const quickToggle = document.getElementById('quickLinksToggle');
  const quickLinks = document.querySelectorAll('.pdp-qlink');

  if (quickToggle && quickBox) {
    quickToggle.addEventListener('click', () => {
      const isOpen = quickBox.classList.toggle('open');
      quickToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  quickLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetEl = targetId && targetId.startsWith('#') ? document.querySelector(targetId) : null;
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', targetId);
      }
      quickLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      if (window.innerWidth <= 1024 && quickBox && quickToggle) {
        quickBox.classList.remove('open');
        quickToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Scroll spy to keep Quick Links active state synced while scrolling
  const quickSections = Array.from(quickLinks)
    .map((link) => {
      const href = link.getAttribute('href');
      const el = href && href.startsWith('#') ? document.querySelector(href) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  if (quickSections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = quickSections.find((s) => s.el === entry.target);
            if (match) {
              quickLinks.forEach((l) => l.classList.remove('active'));
              match.link.classList.add('active');
            }
          }
        });
      },
      { rootMargin: '-140px 0px -65% 0px', threshold: 0 }
    );
    quickSections.forEach((s) => observer.observe(s.el));
  }

  // View more detail toggle in General Information
  const viewMoreBtn = document.getElementById('viewMoreDetailBtn');
  const viewMorePanel = document.getElementById('generalInfoMore');
  if (viewMoreBtn && viewMorePanel) {
    viewMoreBtn.addEventListener('click', () => {
      const isHidden = viewMorePanel.hidden;
      viewMorePanel.hidden = !isHidden;
      viewMoreBtn.setAttribute('aria-expanded', String(isHidden));
      viewMoreBtn.innerHTML = isHidden
        ? '<span>Hide details</span> <span aria-hidden="true">↑</span>'
        : '<span>View more detail</span> <span aria-hidden="true">→</span>';
    });
  }

  // Share button
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => { });
      }
      shareBtn.title = 'Link copied!';
    });
  }
});
