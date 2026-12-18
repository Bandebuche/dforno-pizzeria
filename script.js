const MENU_SECTIONS = [
  {
    key: 'pizzas',
    banner: 'THE NEAPOLITAN PIZZAS',
    badgeLabel: '100% PURE VEGETARIAN · 48-HR SOURDOUGH',
    items: [
      {
        id: 'margherita',
        name: 'Classic Margherita',
        price: 419,
        img: 'assets/cutout-margherita.jpg',
        desc: 'Classic Italian San Marzano tomato sauce, fresh fior di latte mozzarella, sweet garden basil, aged parmesan, and extra virgin olive oil.'
      },
      {
        id: 'hot-margherita',
        name: 'Hot Margherita',
        price: 449,
        img: 'assets/hero-margherita.jpg',
        desc: 'Slow-simmered tomato sauce infused with ghost pepper heat, molten fresh mozzarella, basil leaves, aged parmesan, and creamy feta.'
      },
      {
        id: 'mushroom-truffle',
        name: 'Mushroom Truffle',
        price: 489,
        img: 'assets/cutout-truffle-burrata.jpg',
        desc: 'Silky house béchamel, fresh mozzarella, wood-sautéed wild mushrooms, aromatic white truffle oil, and shaved aged parmesan.'
      },
      {
        id: 'the-pop',
        name: 'The Pop',
        price: 519,
        img: 'assets/specialty-pizzas.jpg',
        desc: 'San Marzano tomato sauce, fresh mozzarella, earthy mushrooms, caramelized onion, fresh basil pesto, sundried tomatoes, truffle oil & whipped ricotta.'
      },
      {
        id: 'burrata-special',
        name: 'Burrata Cheese Neapolitan',
        price: 549,
        img: 'assets/hero-flatlay.jpg',
        desc: 'Blistered 48-hour sourdough crust crowned with a whole fresh creamy burrata ball, blistered cherry tomatoes, and basil pesto drizzle.'
      },
      {
        id: 'quattro-formaggi',
        name: 'Quattro Formaggi',
        price: 499,
        img: 'assets/cutout-truffle-burrata.jpg',
        desc: 'Rich four-cheese harmony of fresh mozzarella, sharp aged cheddar, whipped ricotta, and aged parmesan finished with cracked black pepper.'
      },
      {
        id: 'smoky-harvest',
        name: 'Smoky Harvest & Pesto',
        price: 479,
        img: 'assets/specialty-pizzas.jpg',
        desc: 'House-ground Genovese basil pesto, fire-charred bell peppers, black olives, sweet corn, zucchini, and molten mozzarella.'
      },
      {
        id: 'red-flame',
        name: 'Red Flame',
        price: 469,
        img: 'assets/cutout-margherita.jpg',
        desc: 'Wood-roasted chili tomato sauce, pickled jalapeños, charred onions, smoky paprika oil, molten mozzarella, and crumbled feta.'
      }
    ]
  },
  {
    key: 'breads',
    banner: 'WOOD-FIRED GARLIC BREADS',
    badgeLabel: '100% PURE VEGETARIAN · BAKED FRESH',
    items: [
      {
        id: 'classic-garlic-bread',
        name: 'Classic Wood-Fired Garlic Bread',
        price: 199,
        img: 'assets/sides-pasta.jpg',
        desc: 'Airy blistered sourdough brushed with roasted garlic herb butter, flaky sea salt, and fresh chopped parsley.'
      },
      {
        id: 'truffled-mushroom-gb',
        name: 'Truffled Mushroom Garlic Bread',
        price: 249,
        img: 'assets/sides-pasta.jpg',
        desc: 'Toasted sourdough topped with garlic butter, bubbling mozzarella cheese, and earthy truffled wild mushrooms.'
      },
      {
        id: 'stuffed-mushroom-gb',
        name: 'Mushroom Loaded Stuffed Garlic Bread',
        price: 279,
        img: 'assets/story-kitchen.jpg',
        desc: 'Dforno fan-favorite fold stuffed generously with herbed mushrooms, roasted garlic butter, and a molten cheese pull.'
      }
    ]
  },
  {
    key: 'pastas',
    banner: 'THE PASTA BAR',
    badgeLabel: '100% PURE VEGETARIAN · IN-HOUSE SAUCES',
    items: [
      {
        id: 'pesto-pasta',
        name: 'House Basil Pesto Pasta',
        price: 349,
        img: 'assets/sides-pasta.jpg',
        desc: 'Al dente pasta tossed in fragrant in-house basil pesto, toasted nuts, sundried tomatoes, and aged parmesan shavings.'
      },
      {
        id: 'truffle-alfredo',
        name: 'Truffle Cream Rigatoni',
        price: 369,
        img: 'assets/wood-oven.jpg',
        desc: 'Velvety parmesan cream sauce folded with sautéed mushrooms, cracked black pepper, and a delicate white truffle finish.'
      }
    ]
  },
  {
    key: 'beverages',
    banner: 'CRAFT MOCKTAILS & PAIRINGS',
    badgeLabel: '100% PURE VEGETARIAN · CHILLED COOLERS',
    items: [
      {
        id: 'basil-lime-mocktail',
        name: 'Basil & Lime Mocktail',
        price: 149,
        img: 'assets/sides-pasta.jpg',
        desc: 'Signature crisp hand-muddled garden basil, zesty lime juice, and chilled sparkle crafted to cut through rich sourdough & burrata.'
      },
      {
        id: 'sicilian-orange-spritz',
        name: 'Sicilian Citrus Spritz',
        price: 169,
        img: 'assets/hero-flatlay.jpg',
        desc: 'Bittersweet Nagpur & Sicilian orange reduction served over ice with fresh rosemary and sparkling botanical fizz.'
      }
    ]
  }
];

const ALL_ITEMS = MENU_SECTIONS.flatMap((sec) =>
  sec.items.map((item) => ({ ...item, category: sec.key }))
);

const state = {
  activeView: 'home',
  menuFilter: 'all',
  cart: []
};

const homeView = document.getElementById('homeView');
const menusView = document.getElementById('menusView');
const navMenuBtn = document.getElementById('navMenuBtn');
const primaryNav = document.getElementById('primaryNav');
const menuSectionsContainer = document.getElementById('menuSectionsContainer');
const menuFilterPills = document.querySelectorAll('.menu-filter-pill');
const cartDrawer = document.getElementById('orderDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const navTrayCountEl = document.getElementById('navTrayCount');
const halfModal = document.getElementById('halfModal');

function switchView(viewName, filterCategory = 'all', scrollTargetId = null) {
  state.activeView = viewName;
  if (viewName === 'menus') {
    homeView.classList.add('hidden');
    menusView.classList.remove('hidden');
    navMenuBtn.classList.add('active');
    setMenuFilter(filterCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    menusView.classList.add('hidden');
    homeView.classList.remove('hidden');
    navMenuBtn.classList.remove('active');
    if (scrollTargetId) {
      setTimeout(() => {
        document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  primaryNav.classList.remove('mobile-open');
}

function setMenuFilter(category) {
  state.menuFilter = category;
  menuFilterPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.filter === category);
  });
  renderFullMenus();
}

function renderFullMenus() {
  const visibleSections = state.menuFilter === 'all'
    ? MENU_SECTIONS
    : MENU_SECTIONS.filter((sec) => sec.key === state.menuFilter);

  menuSectionsContainer.innerHTML = visibleSections.map((sec) => `
    <section aria-label="${sec.banner}">
      <div class="cyan-banner">
        <h2>${sec.banner}</h2>
      </div>
      <div class="menu-cards-3col">
        ${sec.items.map((item) => `
          <article class="ppc-menu-card">
            <div class="ppc-card-photo">
              <img src="${item.img}" alt="${item.name}">
            </div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <span class="veg-badge-cyan">${sec.badgeLabel}</span>
            <div class="ppc-price-row">
              <span>12" WOOD-FIRED · ₹${item.price}</span>
              <button type="button" class="text-action-btn" data-add="${item.id}">+ ADD TO TRAY</button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `).join('');
}

function updateCartUI() {
  const count = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  const total = state.cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

  cartCountEl.textContent = count;
  navTrayCountEl.textContent = count;
  cartTotalEl.textContent = `₹${total}`;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <p>YOUR ORDER TRAY IS EMPTY.</p>
        <p>Add wood-fired Neapolitan pizzas, stuffed garlic bread, or a Basil &amp; Lime mocktail to send your order.</p>
      </div>
    `;
    return;
  }

  cartItemsEl.innerHTML = state.cart.map((entry, idx) => `
    <div class="cart-item">
      <div>
        <h4>${entry.name}</h4>
        <small>${entry.note ? entry.note + ' • ' : ''}₹${entry.price} EACH</small>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" type="button" data-dec="${idx}" aria-label="Decrease quantity">-</button>
        <span>${entry.qty}</span>
        <button class="qty-btn" type="button" data-inc="${idx}" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `).join('');
}

function addToCart(item, note = '') {
  const existing = state.cart.find((c) => c.id === item.id && c.note === note);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, note, qty: 1 });
  }
  updateCartUI();
  openDrawer();
}

function openDrawer() {
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function openHalfModal() {
  halfModal.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function closeAllOverlays() {
  cartDrawer.classList.remove('open');
  halfModal.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

function buildOrderMessage() {
  if (state.cart.length === 0) return '';
  const lines = state.cart.map((item) =>
    `• ${item.qty}x ${item.name}${item.note ? ` (${item.note})` : ''} — ₹${item.price * item.qty}`
  );
  const total = state.cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
  return `Hello Dforno Pizzeria! I'd like to place an order:\n\n${lines.join('\n')}\n\nTotal: ₹${total}\n(Nandanvan Rd, Nagpur)`;
}

function updateLiveHoursPill() {
  const pill = document.getElementById('liveHoursPill');
  if (!pill) return;
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  const hour = ist.getHours();

  if (hour >= 17 && hour < 23) {
    pill.textContent = 'OPEN NOW · CLOSES 11 PM';
  } else {
    pill.textContent = 'MON–SUN: 5–11 PM';
  }
}

document.querySelectorAll('[data-view="menus"]').forEach((btn) => {
  btn.addEventListener('click', () => switchView('menus', 'all'));
});

document.getElementById('openFullMenuBtn').addEventListener('click', () => switchView('menus', 'all'));
document.getElementById('storyMenuBtn').addEventListener('click', () => switchView('menus', 'all'));
document.getElementById('backHomeBtn').addEventListener('click', () => switchView('home'));
document.getElementById('brandHomeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('home');
});

document.querySelectorAll('[data-home-jump]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('home', 'all', link.dataset.homeJump);
  });
});

document.querySelectorAll('[data-jump-menu]').forEach((btn) => {
  btn.addEventListener('click', () => switchView('menus', btn.dataset.jumpMenu));
});

menuFilterPills.forEach((pill) => {
  pill.addEventListener('click', () => setMenuFilter(pill.dataset.filter));
});

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  if (!addBtn) return;
  const item = ALL_ITEMS.find((m) => m.id === addBtn.dataset.add);
  if (item) addToCart(item);
});

cartItemsEl.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  if (inc) {
    state.cart[Number(inc.dataset.inc)].qty += 1;
    updateCartUI();
  }
  if (dec) {
    const index = Number(dec.dataset.dec);
    state.cart[index].qty -= 1;
    if (state.cart[index].qty <= 0) state.cart.splice(index, 1);
    updateCartUI();
  }
});

['openCartBtn', 'navTrayLink', 'mosaicPickupBtn', 'mosaicDeliveryBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openDrawer);
});

['navHalfBtn', 'mosaicHalfBtn', 'locHalfBtn', 'menuHalfBtn', 'footerHalfBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openHalfModal);
});

document.getElementById('closeDrawerBtn').addEventListener('click', closeAllOverlays);
document.getElementById('closeHalfBtn').addEventListener('click', closeAllOverlays);
drawerBackdrop.addEventListener('click', closeAllOverlays);

document.getElementById('halfForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const halfA = document.getElementById('halfA').value;
  const halfB = document.getElementById('halfB').value;
  closeAllOverlays();
  addToCart(
    {
      id: `half-${halfA}-${halfB}`,
      name: 'Half & Half Neapolitan Pizza',
      price: 499
    },
    `${halfA} + ${halfB}`
  );
});

document.getElementById('whatsappOrderBtn').addEventListener('click', () => {
  const msg = buildOrderMessage();
  if (!msg) return;
  window.open(`https://wa.me/918010524775?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

document.getElementById('copyOrderBtn').addEventListener('click', async () => {
  const msg = buildOrderMessage();
  if (!msg) return;
  const btn = document.getElementById('copyOrderBtn');
  try {
    await navigator.clipboard.writeText(msg);
    btn.textContent = 'COPIED TO CLIPBOARD ✓';
    setTimeout(() => {
      btn.textContent = 'COPY ORDER SUMMARY';
    }, 2000);
  } catch {
    btn.textContent = 'CALL +91 80105 24775';
  }
});

document.getElementById('reserveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const guests = document.getElementById('guestCount').value;
  const date = document.getElementById('reserveDate').value;
  const slot = document.getElementById('reserveSlot').value;
  const phone = document.getElementById('guestPhone').value.trim();
  const statusEl = document.getElementById('reserveStatus');

  statusEl.innerHTML = `
    <strong style="color: #69C6E7;">GRAZIE, ${name.toUpperCase()}!</strong><br>
    Table request received for ${guests} guests on ${date} at ${slot}.<br><br>
    <a class="pill-btn pill-red" href="https://wa.me/918010524775?text=${encodeURIComponent(`Hi Dforno Pizzeria, I'd like to reserve a table for ${guests} guests under ${name} (${phone}) on ${date} at ${slot}.`)}" target="_blank" rel="noopener">CONFIRM VIA WHATSAPP</a>
  `;
  statusEl.classList.add('visible');
});

const reserveDateInput = document.getElementById('reserveDate');
if (reserveDateInput) {
  reserveDateInput.valueAsDate = new Date();
}

document.getElementById('mobileMenuToggle').addEventListener('click', () => {
  primaryNav.classList.toggle('mobile-open');
});

renderFullMenus();
updateCartUI();
updateLiveHoursPill();
