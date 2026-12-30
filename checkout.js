document.addEventListener('DOMContentLoaded', () => {
  const stepper = document.getElementById('checkoutStepper');
  const emptyState = document.getElementById('checkoutEmpty');
  const layout = document.getElementById('checkoutLayout');
  const cartCard = document.getElementById('checkoutCartCard');
  const offersCard = document.getElementById('checkoutOffersCard');
  const cartItemsContainer = document.getElementById('checkoutCartItems');
  const itemCountLabel = document.getElementById('checkoutItemCount');
  const summaryItemsLabel = document.getElementById('summaryItemsLabel');
  const subtotalLabel = document.getElementById('checkoutSubtotal');
  const deliveryChargeLabel = document.getElementById('checkoutDeliveryCharge');
  const savingsLabel = document.getElementById('checkoutSavings');
  const couponDiscountRow = document.getElementById('couponDiscountRow');
  const totalLabel = document.getElementById('checkoutTotal');
  const headerCartCount = document.getElementById('cartCount');

  const detailsPanel = document.getElementById('detailsPanel');
  const paymentPanel = document.getElementById('paymentPanel');
  const detailsForm = document.getElementById('deliveryDetailsForm');

  const selectedAddressView = document.getElementById('selectedAddressView');
  const displayAddrName = document.getElementById('displayAddrName');
  const displayAddrLine1 = document.getElementById('displayAddrLine1');
  const displayAddrLine2 = document.getElementById('displayAddrLine2');
  const displayAddrTag = document.getElementById('displayAddrTag');
  const deliverCheckbox = document.getElementById('deliverToAddressCheckbox');
  const changeAddressButton = document.getElementById('changeAddressButton');

  const savedAddressSection = document.getElementById('savedAddressSection');
  const savedAddressList = document.getElementById('savedAddressList');
  const showAddressFormButton = document.getElementById('showAddressFormButton');
  const closeAddressPickerButton = document.getElementById('closeAddressPickerButton');
  const addressFormFields = document.getElementById('addressFormFields');
  const addAddressButton = document.getElementById('addAddressButton');
  const cancelAddressButton = document.getElementById('cancelAddressButton');
  const addressFormStatus = document.getElementById('addressFormStatus');

  const offersGrid = document.getElementById('offersGrid');
  const offersStatus = document.getElementById('offersStatus');
  const viewAllOffersBtn = document.getElementById('viewAllOffersBtn');

  const paymentForm = document.getElementById('paymentDetailsForm');
  const continueButton = document.getElementById('continueToPayment');
  const placeOrderButton = document.getElementById('placeOrder');
  const backButton = document.getElementById('backToDetails');
  const successPanel = document.getElementById('checkoutSuccess');
  const prescriptionNotice = document.getElementById('prescriptionNotice');
  const prescriptionInput = document.getElementById('prescriptionUpload');
  const prescriptionDropzone = document.getElementById('prescriptionDropzone');
  const prescriptionFilePreview = document.getElementById('prescriptionFilePreview');
  const prescriptionFileName = document.getElementById('prescriptionFileName');
  const prescriptionFileSize = document.getElementById('prescriptionFileSize');
  const removePrescriptionBtn = document.getElementById('removePrescriptionBtn');
  const prescriptionError = document.getElementById('prescriptionError');
  const selectedPaymentSummary = document.getElementById('selectedPaymentSummary');
  const deliverySummary = document.getElementById('checkoutDeliverySummary');

  const savedAddressesKey = 'taalHealthcareSavedAddresses';

  const defaultAddress = {
    id: 'default-home',
    firstName: 'Madhura',
    lastName: 'Karangale',
    phone: '9876543210',
    countryCode: '+91',
    email: 'madhura@example.com',
    address: '123 Green Park, Near ABC School',
    city: 'Pune',
    district: 'Pune',
    pinCode: '411001',
    state: 'Maharashtra',
    country: 'India',
    tag: 'Home • Default'
  };

  let currentStep = 'details';
  let checkoutItems = [];
  let savedAddresses = [];
  let selectedAddress = defaultAddress;
  let activeOffer = {
    id: 'save100',
    type: 'flat',
    value: 100,
    label: 'SAVE100'
  };

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function makeTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  }

  function createTrashIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const paths = [
      ['polyline', { points: '3 6 5 6 21 6' }],
      ['path', { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }],
      ['path', { d: 'M10 11v6' }],
      ['path', { d: 'M14 11v6' }],
      ['path', { d: 'M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }]
    ];

    paths.forEach(([tag, attrs]) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });

    return svg;
  }

  function readSavedAddresses() {
    try {
      const stored = window.localStorage.getItem(savedAddressesKey);
      if (stored === null) return [];
      const addresses = JSON.parse(stored);
      if (!Array.isArray(addresses)) return [];
      return addresses.filter((addr) => addr && typeof addr === 'object' && addr.id && addr.firstName && addr.address);
    } catch {
      return [];
    }
  }

  function updateProceedState() {
    const hasItems = checkoutItems.length > 0;
    const isAddressReady = Boolean(selectedAddress && deliverCheckbox.checked);
    const isFormClosed = addressFormFields.hidden && savedAddressSection.hidden;
    continueButton.disabled = !(hasItems && isAddressReady && isFormClosed);
  }

  function renderSelectedAddressCard() {
    const addr = selectedAddress || defaultAddress;
    displayAddrName.textContent = `${addr.firstName} ${addr.lastName}`.trim();
    displayAddrLine1.textContent = addr.address;
    displayAddrLine2.textContent = `${addr.city}, ${addr.state} – ${addr.pinCode}`;
    displayAddrTag.textContent = addr.tag || 'Home • Default';
  }

  function setAddressViewMode(mode) {
    // mode: 'summary' | 'picker' | 'form'
    selectedAddressView.hidden = mode !== 'summary';
    savedAddressSection.hidden = mode !== 'picker';
    addressFormFields.hidden = mode !== 'form';

    addressFormFields.querySelectorAll('input, select, textarea, button').forEach((field) => {
      field.disabled = mode !== 'form';
    });

    updateProceedState();
  }

  function renderSavedAddresses() {
    const allAddresses = savedAddresses.length > 0 ? savedAddresses : [defaultAddress];
    savedAddressList.replaceChildren(...allAddresses.map((address) => {
      const option = document.createElement('label');
      option.className = 'checkout-saved-address-option';
      option.classList.toggle('is-selected', selectedAddress && selectedAddress.id === address.id);

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'savedShippingAddress';
      radio.value = address.id;
      radio.checked = Boolean(selectedAddress && selectedAddress.id === address.id);
      radio.addEventListener('change', () => {
        selectedAddress = address;
        addressFormStatus.hidden = true;
        renderSelectedAddressCard();
        renderSavedAddresses();
        setAddressViewMode('summary');
      });

      const copy = document.createElement('span');
      copy.className = 'checkout-saved-address-copy';
      copy.appendChild(makeTextElement('strong', '', `${address.firstName} ${address.lastName}`));
      copy.appendChild(makeTextElement(
        'span',
        '',
        `${address.address}, ${address.city}, ${address.state} – ${address.pinCode}`
      ));
      copy.appendChild(makeTextElement(
        'small',
        '',
        `${address.countryCode || '+91'} ${address.phone} · ${address.email}`
      ));

      option.append(radio, copy);
      return option;
    }));
  }

  function resetAddressFields() {
    addressFormFields.querySelectorAll('input, select, textarea').forEach((field) => {
      if (field.name === 'countryCode') {
        field.value = '+91';
      } else if (field.name === 'country') {
        field.value = 'India';
      } else {
        field.value = '';
      }
    });
  }

  function getAddressFromForm() {
    const formData = new FormData(detailsForm);
    const fields = [
      'countryCode', 'firstName', 'lastName', 'phone', 'email', 'address',
      'city', 'district', 'pinCode', 'state', 'country'
    ];
    const address = Object.fromEntries(fields.map((field) => [
      field,
      String(formData.get(field) || '').trim()
    ]));
    address.id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    address.tag = 'Saved Address';
    return address;
  }

  function renderStepper(step) {
    const stepOrder = ['cart', 'details', 'payment'];
    const currentIndex = stepOrder.indexOf(step);
    stepper.dataset.currentStep = step;

    stepper.querySelectorAll('[data-progress-step]').forEach((stepElement) => {
      const stepName = stepElement.dataset.progressStep;
      const stepIndex = stepOrder.indexOf(stepName);
      const isComplete = step === 'complete' || stepIndex < currentIndex;
      const isCurrent = step === stepName;
      const marker = stepElement.querySelector('.checkout-step-marker');

      stepElement.classList.toggle('is-complete', isComplete);
      stepElement.classList.toggle('is-current', isCurrent);
      marker.textContent = isComplete ? '✓' : String(stepIndex + 1);

      if (isCurrent) {
        stepElement.setAttribute('aria-current', 'step');
      } else {
        stepElement.removeAttribute('aria-current');
      }
    });
  }

  function setStep(step) {
    currentStep = step;
    renderStepper(step);
    detailsPanel.hidden = step !== 'details';
    offersCard.hidden = step !== 'details';
    paymentPanel.hidden = step !== 'payment';
    successPanel.hidden = step !== 'complete';
    continueButton.hidden = step !== 'details';
    placeOrderButton.hidden = step !== 'payment';
    backButton.hidden = step !== 'payment';

    if (step === 'complete') {
      detailsPanel.hidden = true;
      paymentPanel.hidden = true;
      cartCard.hidden = true;
      offersCard.hidden = true;
    }
  }

  function calculateDiscount(subtotal) {
    if (!activeOffer || subtotal <= 0) return 0;
    if (activeOffer.type === 'percent') {
      return Math.round((subtotal * activeOffer.value) / 100);
    }
    return Math.min(subtotal, activeOffer.value);
  }

  function updateSummaryTotals() {
    const itemCount = checkoutItems.reduce((total, item) => total + item.quantity, 0);
    const subtotal = checkoutItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const discount = calculateDiscount(subtotal);
    const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;
    const total = Math.max(0, subtotal - discount + deliveryFee);

    itemCountLabel.textContent = `(${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;
    summaryItemsLabel.textContent = `Items (${itemCount})`;
    subtotalLabel.textContent = formatCurrency(subtotal);

    if (deliveryFee === 0) {
      deliveryChargeLabel.textContent = 'FREE';
      deliveryChargeLabel.classList.add('checkout-free');
    } else {
      deliveryChargeLabel.textContent = formatCurrency(deliveryFee);
      deliveryChargeLabel.classList.remove('checkout-free');
    }

    couponDiscountRow.hidden = discount <= 0;
    savingsLabel.textContent = `- ${formatCurrency(discount)}`;
    totalLabel.textContent = formatCurrency(total);

    if (headerCartCount) {
      headerCartCount.textContent = String(itemCount);
      headerCartCount.hidden = false;
    }
  }

  function renderCartItem(item) {
    const article = document.createElement('article');
    article.className = 'checkout-line-item';

    const image = document.createElement('img');
    image.className = 'checkout-item-image';
    image.src = item.image;
    image.alt = item.name;
    image.loading = 'lazy';

    const details = document.createElement('div');
    details.className = 'checkout-item-details';
    details.appendChild(makeTextElement('h3', 'checkout-item-name', item.name));
    if (item.pack) {
      details.appendChild(makeTextElement('p', 'checkout-item-pack', item.pack));
    }
    if (item.prescriptionRequired) {
      details.appendChild(makeTextElement('span', 'checkout-rx-badge', 'Prescription required'));
    }

    const controls = document.createElement('div');
    controls.className = 'checkout-item-controls';

    const selectWrap = document.createElement('div');
    selectWrap.className = 'checkout-qty-select-wrap';
    const qtySelect = document.createElement('select');
    qtySelect.className = 'checkout-qty-select';
    qtySelect.dataset.itemId = item.id;
    qtySelect.setAttribute('aria-label', `Quantity for ${item.name}`);

    const maxQty = Math.max(10, item.quantity);
    for (let q = 1; q <= maxQty; q += 1) {
      const opt = document.createElement('option');
      opt.value = String(q);
      opt.textContent = `Qty: ${q}`;
      opt.selected = q === item.quantity;
      qtySelect.appendChild(opt);
    }

    qtySelect.addEventListener('change', () => {
      const nextQty = Number(qtySelect.value);
      if (Number.isSafeInteger(nextQty) && nextQty >= 1) {
        window.TaalCart.updateQuantity(item.id, nextQty);
        renderCart();
      }
    });

    selectWrap.appendChild(qtySelect);
    controls.appendChild(selectWrap);

    const priceActions = document.createElement('div');
    priceActions.className = 'checkout-item-price-actions';

    const priceStack = document.createElement('div');
    priceStack.className = 'checkout-item-price-stack';
    priceStack.appendChild(makeTextElement(
      'strong',
      'checkout-item-total',
      formatCurrency(item.price * item.quantity)
    ));
    if (item.mrp && item.mrp > item.price) {
      priceStack.appendChild(makeTextElement(
        's',
        'checkout-item-mrp-mobile',
        formatCurrency(item.mrp * item.quantity)
      ));
      const pct = Math.round(((item.mrp - item.price) / item.mrp) * 100);
      if (pct > 0) {
        priceStack.appendChild(makeTextElement(
          'span',
          'checkout-item-off-mobile',
          `${pct}% Off`
        ));
      }
    }
    priceActions.appendChild(priceStack);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'checkout-trash-btn';
    removeBtn.dataset.cartAction = 'remove';
    removeBtn.dataset.itemId = item.id;
    removeBtn.setAttribute('aria-label', `Remove ${item.name} from cart`);
    removeBtn.appendChild(createTrashIcon());
    priceActions.appendChild(removeBtn);

    article.append(image, details, controls, priceActions);
    return article;
  }

  function renderCart() {
    checkoutItems = window.TaalCart.read();
    const hasItems = checkoutItems.length > 0;
    emptyState.hidden = true;
    layout.hidden = false;

    if (!hasItems) {
      if (currentStep !== 'details') setStep('details');
      cartItemsContainer.replaceChildren();
      const emptyCart = document.createElement('div');
      emptyCart.className = 'checkout-cart-empty';
      const browseIcon = makeTextElement('a', 'checkout-empty-icon', '＋');
      browseIcon.href = 'product.html';
      browseIcon.setAttribute('aria-label', 'Browse medicines');
      const emptyCartMessage = makeTextElement('p', '', 'Your cart is empty');
      emptyCart.append(browseIcon, emptyCartMessage);
      cartItemsContainer.appendChild(emptyCart);
      prescriptionNotice.hidden = true;
      updateSummaryTotals();
      updateProceedState();
      return;
    }

    cartItemsContainer.replaceChildren(...checkoutItems.map(renderCartItem));
    prescriptionNotice.hidden = !checkoutItems.some((item) => item.prescriptionRequired);
    updateSummaryTotals();
    updateProceedState();
  }

  function syncPaymentMethod() {
    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    if (!selected) return;

    document.querySelectorAll('.checkout-payment-method').forEach((method) => {
      method.classList.toggle('is-selected', method.querySelector('input').checked);
    });

    document.querySelectorAll('[data-payment-fields]').forEach((panel) => {
      const isActive = panel.dataset.paymentFields === selected.value;
      panel.hidden = !isActive;
      panel.querySelectorAll('[data-required]').forEach((input) => {
        input.required = isActive;
      });
    });

    const selectedLabel = selected.closest('.checkout-payment-method').querySelector('.payment-method-copy strong');
    selectedPaymentSummary.textContent = `Selected payment method: ${selectedLabel.textContent}`;
  }

  function updateDeliverySummary() {
    const addr = selectedAddress || defaultAddress;
    const name = `${addr.firstName} ${addr.lastName}`.trim();
    const rxText = prescriptionInput && prescriptionInput.files && prescriptionInput.files[0]
      ? ` · Prescription attached: ${prescriptionInput.files[0].name}`
      : '';
    deliverySummary.textContent = `Delivering to ${name} · ${addr.address}, ${addr.city} ${addr.pinCode}${rxText}`;
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function clearPrescriptionFile() {
    if (!prescriptionInput) return;
    prescriptionInput.value = '';
    prescriptionFilePreview.hidden = true;
    prescriptionDropzone.hidden = false;
    prescriptionError.hidden = true;
    prescriptionError.textContent = '';
  }

  function handlePrescriptionFile(file) {
    if (!file) return;

    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf'];
    const lowerName = file.name.toLowerCase();
    const isValidType = allowedExtensions.some((ext) => lowerName.endsWith(ext));
    const maxBytes = 5 * 1024 * 1024;

    if (!isValidType) {
      clearPrescriptionFile();
      prescriptionError.textContent = 'Please upload a JPG, PNG, or PDF file.';
      prescriptionError.hidden = false;
      return;
    }

    if (file.size > maxBytes) {
      clearPrescriptionFile();
      prescriptionError.textContent = 'File is too large. Maximum allowed size is 5 MB.';
      prescriptionError.hidden = false;
      return;
    }

    prescriptionError.hidden = true;
    prescriptionError.textContent = '';
    prescriptionFileName.textContent = file.name;
    prescriptionFileSize.textContent = formatFileSize(file.size);
    prescriptionDropzone.hidden = true;
    prescriptionFilePreview.hidden = false;
  }

  if (prescriptionInput && prescriptionDropzone) {
    prescriptionInput.addEventListener('change', () => {
      handlePrescriptionFile(prescriptionInput.files[0]);
    });

    ['dragenter', 'dragover'].forEach((eventName) => {
      prescriptionDropzone.addEventListener(eventName, (event) => {
        event.preventDefault();
        prescriptionDropzone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach((eventName) => {
      prescriptionDropzone.addEventListener(eventName, (event) => {
        event.preventDefault();
        prescriptionDropzone.classList.remove('is-dragover');
      });
    });

    prescriptionDropzone.addEventListener('drop', (event) => {
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (!file) return;
      try {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        prescriptionInput.files = dataTransfer.files;
      } catch {
        // Fallback: still preview the dropped file even if assigning files fails
      }
      handlePrescriptionFile(file);
    });

    removePrescriptionBtn.addEventListener('click', clearPrescriptionFile);
  }

  // Event Listeners
  cartItemsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-cart-action="remove"]');
    if (!button) return;

    if (currentStep !== 'details') setStep('details');
    window.TaalCart.removeItem(button.dataset.itemId);
    renderCart();
  });

  if (offersGrid) {
    offersGrid.addEventListener('click', (event) => {
      const tile = event.target.closest('.checkout-offer-tile');
      if (!tile) return;

      const offerId = tile.dataset.offerId;
      const isAlreadyActive = activeOffer && activeOffer.id === offerId;

      offersGrid.querySelectorAll('.checkout-offer-tile').forEach((t) => t.classList.remove('is-active'));

      if (isAlreadyActive) {
        activeOffer = null;
        offersStatus.hidden = true;
      } else {
        tile.classList.add('is-active');
        activeOffer = {
          id: offerId,
          type: tile.dataset.discountType,
          value: Number(tile.dataset.discountValue),
          label: tile.dataset.offerLabel
        };
        offersStatus.textContent = `Offer ${activeOffer.label} applied to your order summary.`;
        offersStatus.hidden = false;
      }

      updateSummaryTotals();
    });
  }

  if (viewAllOffersBtn) {
    viewAllOffersBtn.addEventListener('click', () => {
      const expanded = viewAllOffersBtn.getAttribute('aria-expanded') === 'true';
      viewAllOffersBtn.setAttribute('aria-expanded', String(!expanded));
      if (!expanded) {
        offersStatus.textContent = 'Select any offer card above to apply it directly to your Order Summary.';
        offersStatus.hidden = false;
      } else if (!activeOffer) {
        offersStatus.hidden = true;
      }
    });
  }

  deliverCheckbox.addEventListener('change', updateProceedState);

  changeAddressButton.addEventListener('click', () => {
    addressFormStatus.hidden = true;
    renderSavedAddresses();
    setAddressViewMode('picker');
  });

  closeAddressPickerButton.addEventListener('click', () => {
    addressFormStatus.hidden = true;
    setAddressViewMode('summary');
  });

  showAddressFormButton.addEventListener('click', () => {
    addressFormStatus.hidden = true;
    setAddressViewMode('form');
    const firstInput = addressFormFields.querySelector('input, textarea, select');
    if (firstInput) firstInput.focus();
  });

  cancelAddressButton.addEventListener('click', () => {
    addressFormStatus.hidden = true;
    setAddressViewMode('summary');
  });

  addAddressButton.addEventListener('click', () => {
    if (!detailsForm.reportValidity()) return;

    const address = getAddressFromForm();
    const nextAddresses = [...savedAddresses, address];
    try {
      window.localStorage.setItem(savedAddressesKey, JSON.stringify(nextAddresses));
    } catch {
      addressFormStatus.textContent = 'Could not save address in this browser. Check storage settings.';
      addressFormStatus.hidden = false;
      return;
    }

    savedAddresses = nextAddresses;
    selectedAddress = address;
    addressFormStatus.hidden = true;
    resetAddressFields();
    renderSelectedAddressCard();
    renderSavedAddresses();
    setAddressViewMode('summary');
  });

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', syncPaymentMethod);
  });

  detailsForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (checkoutItems.length === 0 || !selectedAddress || !deliverCheckbox.checked) return;
    if (!addressFormFields.hidden || !savedAddressSection.hidden) return;

    updateDeliverySummary();
    syncPaymentMethod();
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  paymentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!paymentForm.reportValidity()) return;

    const orderNumber = `TP-${Date.now().toString().slice(-8)}`;
    document.getElementById('checkoutOrderNumber').textContent = orderNumber;
    setStep('complete');
    window.TaalCart.clear();
    updateSummaryTotals();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('changePaymentMethod').addEventListener('click', () => {
    const firstOption = document.querySelector('#paymentMethodOptions input[name="paymentMethod"]');
    if (firstOption) {
      firstOption.focus();
      firstOption.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  backButton.addEventListener('click', () => {
    setStep('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'taalHealthcareCart') renderCart();
    if (event.key === savedAddressesKey) {
      savedAddresses = readSavedAddresses();
      selectedAddress = savedAddresses[0] || defaultAddress;
      renderSelectedAddressCard();
      renderSavedAddresses();
    }
  });

  // Init
  savedAddresses = readSavedAddresses();
  selectedAddress = savedAddresses[0] || defaultAddress;
  renderSelectedAddressCard();
  renderSavedAddresses();
  setAddressViewMode('summary');
  renderCart();
  syncPaymentMethod();
  renderStepper(currentStep);
});
