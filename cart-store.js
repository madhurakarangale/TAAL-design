(() => {
  const storageKey = 'taalHealthcareCart';

  function normalizeItem(item) {
    if (!item || typeof item !== 'object') {
      throw new TypeError('Invalid item in the Taal+ cart.');
    }

    const quantity = Number(item.quantity);
    const price = Number(item.price);
    const mrp = Number(item.mrp ?? item.price);

    if (
      !item ||
      typeof item.id !== 'string' ||
      !item.id.trim() ||
      typeof item.name !== 'string' ||
      !item.name.trim() ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      !Number.isSafeInteger(price) ||
      price < 0 ||
      !Number.isSafeInteger(mrp) ||
      mrp < 0
    ) {
      throw new TypeError('Invalid item in the Taal+ cart.');
    }

    const rawImage = String(item.image || 'Assets/2.webp').replace(/\\/g, '/');
    const assetsIndex = rawImage.toLowerCase().lastIndexOf('assets/');

    return {
      id: item.id,
      name: item.name.trim(),
      pack: String(item.pack || ''),
      image: assetsIndex >= 0 ? rawImage.slice(assetsIndex) : rawImage,
      price,
      mrp,
      quantity,
      prescriptionRequired: Boolean(item.prescriptionRequired)
    };
  }

  function read() {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === null) return [];

    const items = JSON.parse(stored);
    if (!Array.isArray(items)) {
      throw new TypeError('Stored Taal+ cart data must be a list of items.');
    }

    return items.map(normalizeItem);
  }

  function write(items) {
    const normalized = items.map(normalizeItem);
    window.localStorage.setItem(storageKey, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent('taal-cart-updated'));
  }

  function getItem(id) {
    return read().find((item) => item.id === id) || null;
  }

  function addItem(item) {
    const newItem = normalizeItem(item);
    const items = read();
    const existingIndex = items.findIndex((entry) => entry.id === newItem.id);

    if (existingIndex === -1) {
      items.push(newItem);
    } else {
      items[existingIndex] = normalizeItem({
        ...items[existingIndex],
        ...newItem,
        quantity: items[existingIndex].quantity + newItem.quantity
      });
    }

    write(items);
  }

  function setItem(item) {
    const newItem = normalizeItem(item);
    const items = read();
    const existingIndex = items.findIndex((entry) => entry.id === newItem.id);

    if (existingIndex === -1) {
      items.push(newItem);
    } else {
      items[existingIndex] = newItem;
    }

    write(items);
  }

  function updateQuantity(id, quantity) {
    if (!Number.isSafeInteger(quantity) || quantity < 0) {
      throw new RangeError('Cart quantity must be a non-negative whole number.');
    }

    const items = read();
    if (quantity === 0) {
      write(items.filter((item) => item.id !== id));
      return;
    }

    const existing = items.find((item) => item.id === id);
    if (!existing) return;

    write(items.map((item) => (
      item.id === id ? normalizeItem({ ...item, quantity }) : item
    )));
  }

  function removeItem(id) {
    write(read().filter((item) => item.id !== id));
  }

  function clear() {
    window.localStorage.removeItem(storageKey);
    window.dispatchEvent(new CustomEvent('taal-cart-updated'));
  }

  function count() {
    return read().reduce((total, item) => total + item.quantity, 0);
  }

  function subtotal() {
    return read().reduce((total, item) => total + item.price * item.quantity, 0);
  }

  window.TaalCart = Object.freeze({
    read,
    getItem,
    addItem,
    setItem,
    updateQuantity,
    removeItem,
    clear,
    count,
    subtotal
  });
})();
