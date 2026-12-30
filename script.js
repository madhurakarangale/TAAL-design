document.addEventListener('DOMContentLoaded', () => {
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const headerNavigation = document.getElementById('headerNavigation');

  if (mobileNavToggle && headerNavigation) {
    const closeMobileNavigation = () => {
      headerNavigation.classList.remove('is-open');
      mobileNavToggle.setAttribute('aria-expanded', 'false');
      mobileNavToggle.setAttribute('aria-label', 'Open navigation menu');
    };

    mobileNavToggle.addEventListener('click', () => {
      const isOpen = headerNavigation.classList.toggle('is-open');
      mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
      mobileNavToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    headerNavigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNavigation);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileNavigation();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMobileNavigation();
    });
  }

  // 1. Testimonials Carousel
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');
  let currentIndex = 0;

  function getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visible);
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 20;
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
  }

  if (prevBtn && nextBtn && track) {
    prevBtn.addEventListener('click', () => {
      const cards = track.querySelectorAll('.testimonial-card');
      const maxIndex = Math.max(0, cards.length - getVisibleCount());
      currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      const cards = track.querySelectorAll('.testimonial-card');
      const maxIndex = Math.max(0, cards.length - getVisibleCount());
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const toggle = item.querySelector('.faq-toggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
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

  // 3. Medicine Category Tabs & Cart Counter
  const medTabs = document.querySelectorAll('.med-tab');
  const medGrid = document.getElementById('medGrid');
  const cartBadge = document.getElementById('cartCount');

  function renderCartBadge() {
    if (!cartBadge) return;
    const count = window.TaalCart.count();
    cartBadge.textContent = String(count);
    cartBadge.hidden = count === 0;
  }

  const catalogByCategory = {
    hiv: [
      { name: 'Virapil', rx: 'Rx required', pack: 'Pack of 30 tablets · Emcure', price: '₹1,950', mrp: '₹3,000', discount: '35% off', img: 'Assets/med-virapil.png' },
      { name: 'Spegra', rx: 'Rx required', pack: 'Pack of 30 tablets · Emcure', price: '₹2,480', mrp: '₹4,000', discount: '38% off', img: 'Assets/med-spegra.png' },
      { name: 'Auroteg-50', rx: 'Rx required', pack: 'Pack of 30 tablets · Aurobindo', price: '₹1,150', mrp: '₹1,600', discount: '28% off', img: 'Assets/med-auroteg.png' },
      { name: 'Taftrio', rx: 'Rx required', pack: 'Pack of 30 tablets · Hetero', price: '₹2,800', mrp: '₹4,800', discount: '42% off', img: 'Assets/med-taftrio-3d.png' }
    ],
    hepatitis: [
      { name: 'Tenofovir Alafenamide 25mg', rx: 'Rx required', pack: 'Pack of 30 tablets · Hetero', price: '₹1,450', mrp: '₹2,100', discount: '31% off', img: 'Assets/med-taftrio-3d.png' },
      { name: 'Entecavir 0.5mg', rx: 'Rx required', pack: 'Pack of 30 tablets · Emcure', price: '₹1,280', mrp: '₹1,850', discount: '31% off', img: 'Assets/med-virapil.png' },
      { name: 'Sofosbuvir + Velpatasvir', rx: 'Rx required', pack: 'Pack of 28 tablets · Emcure', price: '₹5,900', mrp: '₹8,500', discount: '31% off', img: 'Assets/med-spegra.png' },
      { name: 'Tenofovir Disoproxil 300mg', rx: 'Rx required', pack: 'Pack of 30 tablets · Aurobindo', price: '₹920', mrp: '₹1,300', discount: '29% off', img: 'Assets/med-auroteg.png' }
    ],
    prep: [
      { name: 'Tenvir-EM', rx: 'Rx required', pack: 'Pack of 30 tablets', price: '₹1,250', mrp: '₹1,800', discount: '31% off', img: 'Assets/med-taftrio.jpg' },
      { name: 'Ricovir-EM', rx: 'Rx required', pack: 'Pack of 30 tablets', price: '₹1,180', mrp: '₹1,650', discount: '28% off', img: 'Assets/med-abalam.jpg' },
      { name: 'Tafero-EM', rx: 'Rx required', pack: 'Pack of 30 tablets', price: '₹1,650', mrp: '₹2,200', discount: '25% off', img: 'Assets/med-taffic.jpg' },
      { name: 'PrEP Starter Pack', rx: 'Rx required', pack: '30 tablets + lab kit', price: '₹2,100', mrp: '₹2,800', discount: '25% off', img: 'Assets/med-nevivir.jpg' }
    ],
    pep: [
      { name: 'Taftrio (PEP 28-day)', rx: 'Rx required', pack: 'Pack of 30 tablets', price: '₹2,800', mrp: '₹4,800', discount: '42% off', img: 'Assets/med-taftrio.jpg' },
      { name: 'Taffic (PEP 28-day)', rx: 'Rx required', pack: 'Pack of 30 tablets', price: '₹2,600', mrp: '₹4,388', discount: '41% off', img: 'Assets/med-taffic.jpg' },
      { name: 'Tenvir-EM + Dolutegravir', rx: 'Rx required', pack: '28-day course', price: '₹2,200', mrp: '₹3,100', discount: '29% off', img: 'Assets/med-abalam.jpg' },
      { name: 'Urgent PEP Kit', rx: 'Rx required', pack: 'Complete 28-day pack', price: '₹2,950', mrp: '', discount: '', img: 'Assets/med-nevivir.jpg' }
    ],
    tests: [
      { name: '4th Gen HIV Combo Test', rx: 'Lab booking', pack: 'Home or clinic sample', price: '₹650', mrp: '₹900', discount: '28% off', img: 'Assets/med-taftrio.jpg' },
      { name: 'Full STI Panel', rx: 'Lab booking', pack: '7-infection screening', price: '₹2,400', mrp: '₹3,200', discount: '25% off', img: 'Assets/med-abalam.jpg' },
      { name: 'HIV Viral Load Test', rx: 'Lab booking', pack: 'Quantitative RNA PCR', price: '₹3,200', mrp: '₹4,000', discount: '20% off', img: 'Assets/med-taffic.jpg' },
      { name: 'CD4 Count Test', rx: 'Lab booking', pack: 'Clinic sample collection', price: '₹1,100', mrp: '', discount: '', img: 'Assets/med-nevivir.jpg' }
    ],
    wellness: [
      { name: 'Daily Multivitamin', rx: 'No Rx needed', pack: 'Pack of 60 tablets', price: '₹450', mrp: '₹600', discount: '25% off', img: 'Assets/med-nevivir.jpg' },
      { name: 'Water-Based Lubricant', rx: 'No Rx needed', pack: '100 ml bottle', price: '₹320', mrp: '₹400', discount: '20% off', img: 'Assets/med-abalam.jpg' },
      { name: 'Ultra-Thin Condoms', rx: 'No Rx needed', pack: 'Pack of 20', price: '₹280', mrp: '₹350', discount: '20% off', img: 'Assets/med-taffic.jpg' },
      { name: 'Intimate Hygiene Wash', rx: 'No Rx needed', pack: '150 ml bottle', price: '₹390', mrp: '', discount: '', img: 'Assets/med-taftrio.jpg' }
    ],
    vitamins: [
      { name: 'Vitamin D3 60K', rx: 'No Rx needed', pack: 'Pack of 8 capsules', price: '₹260', mrp: '₹340', discount: '24% off', img: 'Assets/med-nevivir.jpg' },
      { name: 'B-Complex + Zinc', rx: 'No Rx needed', pack: 'Pack of 30 tablets', price: '₹180', mrp: '₹220', discount: '18% off', img: 'Assets/med-abalam.jpg' },
      { name: 'Omega-3 Support', rx: 'No Rx needed', pack: 'Pack of 60 softgels', price: '₹590', mrp: '₹750', discount: '21% off', img: 'Assets/med-taffic.jpg' },
      { name: 'Immunity Daily', rx: 'No Rx needed', pack: 'Pack of 30 tablets', price: '₹420', mrp: '', discount: '', img: 'Assets/med-taftrio.jpg' }
    ]
  };

  function getCardCartId(card) {
    const name = card?.querySelector('.med-title-row h3')?.textContent?.trim();
    if (!name) return null;
    return `medicine-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }

  function syncIndexCartButtons() {
    document.querySelectorAll('.med-card').forEach((card) => {
      const id = getCardCartId(card);
      if (!id) return;
      const existing = window.TaalCart.getItem(id);
      const btn = card.querySelector('.btn-add-cart');
      const stepper = card.querySelector('.inline-cart-stepper');

      if (existing && existing.quantity > 0) {
        if (btn) btn.hidden = true;
        if (stepper) {
          stepper.querySelector('span').textContent = String(existing.quantity);
          stepper.hidden = false;
        } else if (btn) {
          const newStepper = document.createElement('div');
          newStepper.className = 'inline-cart-stepper';
          newStepper.dataset.id = id;
          newStepper.setAttribute('role', 'group');
          newStepper.setAttribute('aria-label', 'Item quantity');
          newStepper.innerHTML = `<button type="button" data-step="dec" aria-label="Decrease quantity">−</button><span>${existing.quantity}</span><button type="button" data-step="inc" aria-label="Increase quantity">+</button>`;
          newStepper.addEventListener('click', (e) => {
            const stepBtn = e.target.closest('button[data-step]');
            if (!stepBtn) return;
            const current = window.TaalCart.getItem(id);
            if (!current) return;
            const nextQty = stepBtn.dataset.step === 'inc' ? current.quantity + 1 : current.quantity - 1;
            window.TaalCart.updateQuantity(id, nextQty);
            renderCartBadge();
            syncIndexCartButtons();
          });
          btn.insertAdjacentElement('afterend', newStepper);
        }
      } else {
        if (stepper) stepper.hidden = true;
        if (btn) btn.hidden = false;
      }
    });
  }

  function bindAddToCart() {
    document.querySelectorAll('.btn-add-cart').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.med-card');
        const name = card.querySelector('.med-title-row h3').textContent.trim();
        const pack = card.querySelector('.med-pack').textContent.trim();
        const price = Number(card.querySelector('.med-price').textContent.replace(/[^\d]/g, ''));
        const mrpText = card.querySelector('.med-mrp s')?.textContent || price;
        const mrp = Number(String(mrpText).replace(/[^\d]/g, ''));
        const image = card.querySelector('.med-img-box img')?.getAttribute('src') || 'Assets/2.webp';
        const rxLabel = card.querySelector('.rx-label')?.textContent.toLowerCase() || '';
        const prescriptionRequired = rxLabel.includes('rx required');
        const id = `medicine-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

        window.TaalCart.addItem({
          id,
          name,
          pack,
          image,
          price,
          mrp,
          quantity: 1,
          prescriptionRequired
        });
        renderCartBadge();
        syncIndexCartButtons();
      });
    });
    syncIndexCartButtons();
  }

  function renderMedicines(category) {
    if (!medGrid) return;
    const items = catalogByCategory[category] || catalogByCategory.hiv;
    medGrid.innerHTML = items
      .map(
        (item) => `
      <article class="med-card" data-category="${category}">
        <div class="med-img-box">
          ${item.discount ? `<span class="discount-badge">${item.discount}</span>` : ''}
          <img src="${item.img}" alt="${item.name}" />
        </div>
        <div class="med-info">
          <div class="med-title-row">
            <h3>${item.name}</h3>
            <span class="rx-label">${item.rx}</span>
          </div>
          <p class="med-pack">${item.pack}</p>
          <div class="med-price-row">
            <span class="med-price">${item.price}</span>
            ${item.mrp ? `<span class="med-mrp">MRP <s>${item.mrp}</s></span>` : ''}
          </div>
          <button type="button" class="btn-add-cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add to cart
          </button>
        </div>
      </article>`
      )
      .join('');
    bindAddToCart();
  }

  medTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      medTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderMedicines(tab.dataset.category);
    });
  });

  renderCartBadge();
  bindAddToCart();

  // 4. Doctors Carousel (3 visible cards, smooth auto-rotation through all doctors)
  const doctorsViewport = document.getElementById('doctorsViewport');
  const doctorsTrack = document.getElementById('doctorsTrack');
  const prevDoctorBtn = document.getElementById('prevDoctor');
  const nextDoctorBtn = document.getElementById('nextDoctor');
  const doctorsDots = document.getElementById('doctorsDots');

  if (doctorsViewport && doctorsTrack) {
    const originalCards = Array.from(doctorsTrack.querySelectorAll('.doctor-card'));
    const totalDoctors = originalCards.length;
    const gap = 20;
    let docIndex = 0;
    let autoTimer = null;
    let isTransitioning = false;

    // Clone initial cards so the rotation loops seamlessly without jumping backwards
    const cloneCount = Math.min(3, totalDoctors);
    for (let i = 0; i < cloneCount; i += 1) {
      const clone = originalCards[i].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      doctorsTrack.appendChild(clone);
    }

    // Build dot indicators
    if (doctorsDots) {
      doctorsDots.innerHTML = '';
      originalCards.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `doctors-dot${idx === 0 ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Show doctor ${idx + 1}`);
        dot.addEventListener('click', () => {
          goToDoctor(idx);
          restartAutoRotate();
        });
        doctorsDots.appendChild(dot);
      });
    }

    function updateDoctorsDots() {
      if (!doctorsDots) return;
      const activeDot = ((docIndex % totalDoctors) + totalDoctors) % totalDoctors;
      doctorsDots.querySelectorAll('.doctors-dot').forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeDot);
      });
    }

    function positionDoctorsTrack(animate = true) {
      const firstCard = doctorsTrack.querySelector('.doctor-card');
      if (!firstCard) return;
      const cardWidth = firstCard.getBoundingClientRect().width;
      doctorsTrack.style.transition = animate
        ? 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
        : 'none';
      doctorsTrack.style.transform = `translateX(-${docIndex * (cardWidth + gap)}px)`;
    }

    function goToDoctor(nextIdx) {
      if (isTransitioning) return;
      docIndex = nextIdx;
      isTransitioning = true;
      positionDoctorsTrack(true);
      updateDoctorsDots();
    }

    function nextDoctor() {
      goToDoctor(docIndex + 1);
    }

    function prevDoctor() {
      if (isTransitioning) return;
      if (docIndex <= 0) {
        docIndex = totalDoctors;
        positionDoctorsTrack(false);
        // Force reflow before animating backwards
        void doctorsTrack.offsetWidth;
      }
      goToDoctor(docIndex - 1);
    }

    doctorsTrack.addEventListener('transitionend', () => {
      isTransitioning = false;
      if (docIndex >= totalDoctors) {
        docIndex = 0;
        positionDoctorsTrack(false);
      }
    });

    function startAutoRotate() {
      stopAutoRotate();
      autoTimer = window.setInterval(nextDoctor, 3200);
    }

    function stopAutoRotate() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAutoRotate() {
      startAutoRotate();
    }

    if (nextDoctorBtn) {
      nextDoctorBtn.addEventListener('click', () => {
        nextDoctor();
        restartAutoRotate();
      });
    }

    if (prevDoctorBtn) {
      prevDoctorBtn.addEventListener('click', () => {
        prevDoctor();
        restartAutoRotate();
      });
    }

    doctorsViewport.addEventListener('mouseenter', stopAutoRotate);
    doctorsViewport.addEventListener('mouseleave', startAutoRotate);
    doctorsViewport.addEventListener('focusin', stopAutoRotate);
    doctorsViewport.addEventListener('focusout', startAutoRotate);

    window.addEventListener('resize', () => {
      positionDoctorsTrack(false);
    });

    positionDoctorsTrack(false);
    startAutoRotate();
  }

  // 5. Mobile Paper-Clip Review Card Stack (active on <= 768px only)
  const reviewsBento = document.getElementById('reviewsBento');
  const nextReviewStackBtn = document.getElementById('nextReviewStackBtn');
  const reviewsCounter = document.getElementById('reviewsCounter');

  if (reviewsBento) {
    const cards = Array.from(reviewsBento.querySelectorAll('.review-card'));
    let activeOrder = cards.map((_, i) => i);
    let shownIndex = 1;
    let isRemoving = false;

    function applyStackPositions() {
      activeOrder.forEach((cardIdx, pos) => {
        cards[cardIdx].dataset.stackPos = String(pos);
      });
      if (reviewsCounter) {
        reviewsCounter.textContent = `${shownIndex} / ${cards.length}`;
      }
    }

    function peelTopCard() {
      if (window.innerWidth > 768 || isRemoving || cards.length < 2) return;
      isRemoving = true;

      const topCard = cards[activeOrder[0]];
      topCard.classList.add('is-removing');

      window.setTimeout(() => {
        topCard.classList.remove('is-removing');
        const moved = activeOrder.shift();
        activeOrder.push(moved);
        shownIndex = (shownIndex % cards.length) + 1;
        applyStackPositions();
        isRemoving = false;
      }, 420);
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.stackPos === '0') {
          peelTopCard();
        }
      });
    });

    if (nextReviewStackBtn) {
      nextReviewStackBtn.addEventListener('click', peelTopCard);
    }

    applyStackPositions();
  }

  // 6. About Taal+ Corner Crawl Animation on Scroll
  const aboutFrame = document.getElementById('aboutVisualFrame');
  if (aboutFrame) {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      aboutFrame.classList.add('is-visible');
    } else {
      const aboutObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              aboutFrame.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.28 }
      );
      aboutObserver.observe(aboutFrame);
    }
  }

  // 7. About Page T-A-A-L Pillars: 4-Scroll Step-by-Step Pop Reveal
  const taalTrack = document.getElementById('taalScrollTrack');
  const taalCards = Array.from(document.querySelectorAll('#taalHorizontal .ab-taal-card'));
  if (taalTrack && taalCards.length) {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      taalCards.forEach((card) => card.classList.add('is-revealed'));
    } else {
      let mobileObserver = null;

      function updateTaalOnScroll() {
        if (window.innerWidth <= 768) return;
        const rect = taalTrack.getBoundingClientRect();
        const scrollable = Math.max(1, taalTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const thresholds = [0.02, 0.28, 0.54, 0.80];

        taalCards.forEach((card, index) => {
          const threshold = thresholds[index] ?? index * 0.25;
          if (progress >= threshold || rect.top <= window.innerHeight * 0.55 && index === 0) {
            card.classList.add('is-revealed');
          } else {
            card.classList.remove('is-revealed');
          }
        });
      }

      function setupMobileTaalObserver() {
        if (mobileObserver) {
          mobileObserver.disconnect();
          mobileObserver = null;
        }
        if (window.innerWidth > 768 || !('IntersectionObserver' in window)) return;

        mobileObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
              }
            });
          },
          { threshold: 0.35 }
        );
        taalCards.forEach((card) => mobileObserver.observe(card));
      }

      window.addEventListener('scroll', updateTaalOnScroll, { passive: true });
      window.addEventListener('resize', () => {
        updateTaalOnScroll();
        setupMobileTaalObserver();
      });

      updateTaalOnScroll();
      setupMobileTaalObserver();
    }
  }
});
