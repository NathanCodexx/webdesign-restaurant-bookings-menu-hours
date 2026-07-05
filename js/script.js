/* ── Assets ── */
const IMG = (file) => `img/${file}`;

/* ── Data ── */
const MENU_ITEMS = [
  { id: "truffle-arancini", name: "Truffle Arancini", desc: "Crispy risotto balls with black truffle and parmesan", price: 12.5, category: "starters", image: IMG("truffle-arancini.jpg"), badge: "Chef's Pick" },
  { id: "burrata-salad", name: "Burrata & Heirloom Tomato", desc: "Creamy burrata, basil oil, aged balsamic", price: 14.0, category: "starters", image: IMG("burrata-salad.jpg") },
  { id: "scallops", name: "Pan-Seared Scallops", desc: "Cauliflower purée, crispy pancetta, lemon butter", price: 16.5, category: "starters", image: IMG("scallops.jpg"), badge: "Popular" },
  { id: "soup", name: "Roasted Pumpkin Soup", desc: "Sage crème fraîche, toasted pumpkin seeds", price: 9.5, category: "starters", image: IMG("soup.jpg") },
  { id: "wagyu-steak", name: "Wagyu Ribeye", desc: "250g British wagyu, bone marrow butter, triple-cooked chips", price: 48.0, category: "mains", image: IMG("wagyu-steak.jpg"), badge: "Signature" },
  { id: "salmon", name: "Herb-Crusted Salmon", desc: "Wild Atlantic salmon, asparagus, beurre blanc", price: 28.0, category: "mains", image: IMG("salmon.jpg") },
  { id: "lamb-rack", name: "Herb-Crusted Lamb Rack", desc: "New Zealand lamb, mint jus, dauphinoise potatoes", price: 36.0, category: "mains", image: IMG("lamb-rack.jpg"), badge: "Popular" },
  { id: "risotto", name: "Wild Mushroom Risotto", desc: "Porcini, shiitake, truffle oil, aged parmesan", price: 24.0, category: "mains", image: IMG("risotto.jpg") },
  { id: "pasta", name: "Handmade Pappardelle", desc: "Slow-braised beef ragù, pecorino, fresh herbs", price: 22.0, category: "mains", image: IMG("pasta.jpg") },
  { id: "duck", name: "Confit Duck Leg", desc: "Cherry reduction, roasted root vegetables", price: 32.0, category: "mains", image: IMG("duck.jpg") },
  { id: "chocolate", name: "Dark Chocolate Fondant", desc: "Warm molten centre, vanilla bean ice cream", price: 11.0, category: "desserts", image: IMG("chocolate.jpg"), badge: "Must Try" },
  { id: "creme-brulee", name: "Vanilla Crème Brûlée", desc: "Madagascar vanilla, caramelised sugar crust", price: 9.5, category: "desserts", image: IMG("creme-brulee.jpg") },
  { id: "tiramisu", name: "Classic Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone, cocoa", price: 10.0, category: "desserts", image: IMG("tiramisu.jpg") },
  { id: "cheesecake", name: "Baked New York Cheesecake", desc: "Berry compote, whipped cream", price: 9.0, category: "desserts", image: IMG("cheesecake.jpg") },
  { id: "old-fashioned", name: "Smoked Old Fashioned", desc: "Bourbon, bitters, orange peel, cherry wood smoke", price: 14.0, category: "drinks", image: IMG("old-fashioned.jpg"), badge: "Signature" },
  { id: "wine", name: "Sommelier's Selection", desc: "Rotating red or white — ask your server", price: 12.0, category: "drinks", image: IMG("wine.jpg") },
  { id: "mocktail", name: "Garden Elixir", desc: "Cucumber, elderflower, lime, sparkling water", price: 8.0, category: "drinks", image: IMG("mocktail.jpg") },
  { id: "espresso", name: "Double Espresso", desc: "Single-origin beans, freshly ground", price: 3.5, category: "drinks", image: IMG("espresso.jpg") },
  { id: "beef-carpaccio", name: "Beef Carpaccio", desc: "Thinly sliced sirloin, rocket, parmesan shavings, truffle oil", price: 15.0, category: "starters", image: IMG("beef-carpaccio.jpg") },
  { id: "prawn-cocktail", name: "Classic Prawn Cocktail", desc: "Atlantic prawns, Marie Rose sauce, avocado, buttered brown bread", price: 13.5, category: "starters", image: IMG("prawn-cocktail.jpg"), badge: "Popular" },
  { id: "charcuterie-board", name: "Artisan Charcuterie Board", desc: "Cured meats, cornichons, wholegrain mustard, sourdough", price: 17.0, category: "starters", image: IMG("charcuterie-board.jpg") },
  { id: "goat-cheese-tart", name: "Caramelised Onion & Goat's Cheese Tart", desc: "Puff pastry, thyme, balsamic glaze, mixed leaves", price: 11.5, category: "starters", image: IMG("goat-cheese-tart.jpg") },
  { id: "chicken-supreme", name: "Roast Chicken Supreme", desc: "Free-range chicken, fondant potato, seasonal greens, jus", price: 26.0, category: "mains", image: IMG("chicken-supreme.jpg") },
  { id: "sea-bass", name: "Pan-Roasted Sea Bass", desc: "Crisp skin, samphire, lemon caper butter, crushed new potatoes", price: 30.0, category: "mains", image: IMG("sea-bass.jpg"), badge: "Chef's Pick" },
  { id: "beef-burger", name: "NathanCodexx Signature Burger", desc: "Dry-aged beef patty, brioche bun, aged cheddar, truffle aioli", price: 19.5, category: "mains", image: IMG("beef-burger.jpg"), badge: "Popular" },
  { id: "vegetable-lasagna", name: "Roasted Vegetable Lasagna", desc: "Layers of pasta, aubergine, courgette, ricotta, basil pesto", price: 20.0, category: "mains", image: IMG("vegetable-lasagna.jpg") },
  { id: "pork-belly", name: "Slow-Roasted Pork Belly", desc: "Crackling, apple purée, braised red cabbage, cider jus", price: 27.0, category: "mains", image: IMG("pork-belly.jpg") },
  { id: "panna-cotta", name: "Vanilla Bean Panna Cotta", desc: "Silky set cream, macerated berries, mint", price: 8.5, category: "desserts", image: IMG("panna-cotta.jpg") },
  { id: "lemon-tart", name: "Sharp Lemon Tart", desc: "Buttery pastry, tangy lemon curd, torched meringue", price: 9.0, category: "desserts", image: IMG("lemon-tart.jpg") },
  { id: "sticky-toffee-pudding", name: "Sticky Toffee Pudding", desc: "Warm date sponge, toffee sauce, clotted cream", price: 10.5, category: "desserts", image: IMG("sticky-toffee-pudding.jpg"), badge: "Must Try" },
  { id: "negroni", name: "Classic Negroni", desc: "Gin, Campari, sweet vermouth, orange twist", price: 13.0, category: "drinks", image: IMG("negroni.jpg") },
  { id: "champagne", name: "Champagne Flute", desc: "Premium brut — perfect for celebrations", price: 16.0, category: "drinks", image: IMG("champagne.jpg"), badge: "Signature" },
  { id: "craft-beer", name: "Craft Lager", desc: "Rotating local brewery selection on tap", price: 6.5, category: "drinks", image: IMG("craft-beer.jpg") },
  { id: "fresh-juice", name: "Cold-Pressed Juice", desc: "Daily blend — orange, carrot, ginger or green", price: 5.5, category: "drinks", image: IMG("fresh-juice.jpg") },
  { id: "crab-cakes", name: "Maryland Crab Cakes", desc: "Hand-picked crab, remoulade, pickled cucumber, lemon", price: 16.0, category: "starters", image: IMG("crab-cakes.jpg"), badge: "Chef's Pick" },
  { id: "filet-mignon", name: "Filet Mignon", desc: "200g centre-cut fillet, red wine jus, pommes purée, seasonal vegetables", price: 42.0, category: "mains", image: IMG("filet-mignon.jpg"), badge: "Signature" },
];

const OPENING_HOURS = [
  { day: "Sunday", open: "11:00", close: "21:00", dayIndex: 0 },
  { day: "Monday", open: "12:00", close: "22:00", dayIndex: 1 },
  { day: "Tuesday", open: "12:00", close: "22:00", dayIndex: 2 },
  { day: "Wednesday", open: "12:00", close: "22:00", dayIndex: 3 },
  { day: "Thursday", open: "12:00", close: "23:00", dayIndex: 4 },
  { day: "Friday", open: "12:00", close: "23:30", dayIndex: 5 },
  { day: "Saturday", open: "11:00", close: "23:30", dayIndex: 6 },
];

const LOCATIONS = [
  {
    id: "oxford-street",
    name: "Oxford Street",
    city: "London",
    address: "142 Oxford Street, London W1D 1LZ",
    phone: "+44 20 7123 4567",
    image: IMG("oxford-street.jpg"),
    seats: "85 seats",
    parking: "Nearby NCP",
  },
  {
    id: "reading",
    name: "Reading",
    city: "Oxfordshire",
    address: "24 Broad Street, Reading RG1 2BH",
    phone: "+44 118 456 7890",
    image: IMG("reading.jpg"),
    seats: "60 seats",
    parking: "Queen Victoria car park",
  },
  {
    id: "wembley",
    name: "Wembley",
    city: "London",
    address: "88 Wembley Park Boulevard, London HA9 0HP",
    phone: "+44 20 8456 1234",
    image: IMG("wembley.jpg"),
    seats: "120 seats",
    parking: "On-site parking",
  },
];

const CATEGORY_LABELS = {
  starters: "Starters",
  mains: "Main Courses",
  desserts: "Desserts",
  drinks: "Drinks & Cocktails",
};

/* ── State ── */
let order = {};
let activeFilter = "all";

/* ── Helpers ── */
function formatPrice(amount) {
  return `£${amount.toFixed(2)}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function parseTime(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

function isCurrentlyOpen() {
  const now = new Date();
  const today = OPENING_HOURS.find((h) => h.dayIndex === now.getDay());
  if (!today) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= parseTime(today.open) && current < parseTime(today.close);
}

function getOrderTotal() {
  return Object.entries(order).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);
}

function getOrderCount() {
  return Object.values(order).reduce((sum, qty) => sum + qty, 0);
}

/* ── Gallery ── */
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  const items = activeFilter === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((m) => m.category === activeFilter);

  grid.innerHTML = items.map((item) => `
    <article class="gallery-card${order[item.id] ? " selected" : ""}" data-id="${item.id}" tabindex="0" role="button" aria-label="Add ${item.name} to order">
      ${item.badge ? `<span class="gallery-badge">${item.badge}</span>` : ""}
      <img src="${item.image}" alt="${item.name}" loading="lazy" width="600" height="450" />
      <div class="gallery-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="gallery-card-footer">
          <span class="gallery-price">${formatPrice(item.price)}</span>
          <button class="gallery-add" aria-label="Add to order" data-id="${item.id}">${order[item.id] ? "✓" : "+"}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function initGalleryFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  document.getElementById("gallery-grid").addEventListener("click", (e) => {
    const id = e.target.closest("[data-id]")?.dataset.id;
    if (id && MENU_ITEMS.find((m) => m.id === id)) addToOrder(id);
  });

  document.getElementById("gallery-grid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".gallery-card");
      if (card) {
        e.preventDefault();
        addToOrder(card.dataset.id);
      }
    }
  });
}

/* ── Menu ── */
function renderMenu() {
  const container = document.getElementById("menu-categories");
  const categories = ["starters", "mains", "desserts", "drinks"];

  container.innerHTML = categories.map((cat) => `
    <div class="menu-category" id="menu-${cat}">
      <h3>${CATEGORY_LABELS[cat]}</h3>
      ${MENU_ITEMS.filter((m) => m.category === cat).map((item) => `
        <div class="menu-item">
          <div class="menu-item-info">
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
          </div>
          <div class="menu-item-actions">
            <span class="menu-item-price">${formatPrice(item.price)}</span>
            <button class="menu-add-btn" data-id="${item.id}" aria-label="Add ${item.name}">+</button>
          </div>
        </div>
      `).join("")}
    </div>
  `).join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".menu-add-btn");
    if (btn) addToOrder(btn.dataset.id);
  });
}

/* ── Order ── */
function addToOrder(id) {
  order[id] = (order[id] || 0) + 1;
  const item = MENU_ITEMS.find((m) => m.id === id);
  showToast(`${item.name} added to your order`);
  updateOrderUI();
  renderGallery();
}

function changeQty(id, delta) {
  order[id] = (order[id] || 0) + delta;
  if (order[id] <= 0) delete order[id];
  updateOrderUI();
  renderGallery();
}

function updateOrderUI() {
  const count = getOrderCount();
  const total = getOrderTotal();
  const list = document.getElementById("order-list");
  const countEl = document.getElementById("order-count");
  const totalEl = document.getElementById("order-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  countEl.textContent = `${count} item${count !== 1 ? "s" : ""}`;
  totalEl.textContent = formatPrice(total);
  checkoutBtn.disabled = count === 0;

  if (count === 0) {
    list.innerHTML = '<li class="order-empty">Your basket is empty. Pick dishes from the gallery or menu.</li>';
  } else {
    list.innerHTML = Object.entries(order).map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return `
        <li class="order-item">
          <div class="order-item-info">
            <div class="order-item-name">${item.name}</div>
            <div class="order-item-price">${formatPrice(item.price * qty)}</div>
          </div>
          <div class="order-item-qty">
            <button aria-label="Decrease quantity" data-id="${id}" data-delta="-1">−</button>
            <span>${qty}</span>
            <button aria-label="Increase quantity" data-id="${id}" data-delta="1">+</button>
          </div>
        </li>
      `;
    }).join("");
  }

  updateFormOrderSummary();

  list.querySelectorAll("[data-delta]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(btn.dataset.id, parseInt(btn.dataset.delta, 10)));
  });
}

function updateFormOrderSummary() {
  const summary = document.getElementById("form-order-summary");
  const itemsEl = document.getElementById("form-order-items");
  const count = getOrderCount();

  if (count === 0) {
    summary.hidden = true;
    return;
  }

  const text = Object.entries(order)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return `${qty}× ${item.name}`;
    })
    .join(", ");

  itemsEl.textContent = `${text} — ${formatPrice(getOrderTotal())}`;
  summary.hidden = false;
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

/* ── Hours ── */
function renderHours() {
  const grid = document.getElementById("hours-grid");
  const today = new Date().getDay();

  grid.innerHTML = OPENING_HOURS.map((h) => `
    <div class="hours-row${h.dayIndex === today ? " today" : ""}">
      <span class="hours-day">${h.day}${h.dayIndex === today ? '<span>Today</span>' : ""}</span>
      <span class="hours-time">${h.open} – ${h.close}</span>
    </div>
  `).join("");

  const status = document.getElementById("hours-status");
  const open = isCurrentlyOpen();
  status.className = `hours-status ${open ? "open" : "closed"}`;
  status.querySelector(".status-text").textContent = open
    ? "We're open now — walk-ins welcome subject to availability"
    : "We're currently closed — book ahead for your next visit";
}

/* ── Locations ── */
function renderLocations() {
  const grid = document.getElementById("locations-grid");
  grid.innerHTML = LOCATIONS.map((loc) => `
    <article class="location-card">
      <img src="${loc.image}" alt="${loc.name} restaurant interior" loading="lazy" width="800" height="200" />
      <div class="location-card-body">
        <h3>${loc.name}, ${loc.city}</h3>
        <p class="location-address">${loc.address}</p>
        <div class="location-meta">
          <span>📞 ${loc.phone}</span>
          <span>🪑 ${loc.seats}</span>
          <span>🅿️ ${loc.parking}</span>
        </div>
        <a href="#booking" class="btn btn-primary" data-location="${loc.id}">Book at ${loc.name}</a>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-location]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("booking-location").value = btn.dataset.location;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ── Booking ── */
function initBooking() {
  const dateInput = document.getElementById("booking-date");
  const today = new Date();
  dateInput.min = today.toISOString().split("T")[0];

  const form = document.getElementById("booking-form");
  const modal = document.getElementById("success-modal");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get("name");
    const location = LOCATIONS.find((l) => l.id === data.get("location"));
    const date = data.get("date");
    const time = data.get("time");
    const guests = data.get("guests");

    const message = document.getElementById("modal-message");
    message.innerHTML = `
      Thank you, <strong>${name}</strong>! Your table for <strong>${guests}</strong>
      at <strong>NathanCodexx ${location.name}</strong> is reserved for
      <strong>${formatDate(date)}</strong> at <strong>${time}</strong>.
      A confirmation has been sent to <strong>${data.get("email")}</strong>.
    `;

    modal.hidden = false;
    form.reset();
    order = {};
    updateOrderUI();
    renderGallery();
  });

  document.getElementById("modal-close").addEventListener("click", () => {
    modal.hidden = true;
  });

  modal.querySelector(".modal-backdrop").addEventListener("click", () => {
    modal.hidden = true;
  });
}

function formatDate(dateStr) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* ── Navigation ── */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });

  window.addEventListener("scroll", () => {
    document.querySelector(".header").style.background =
      window.scrollY > 50
        ? "rgba(12, 10, 9, 0.95)"
        : "rgba(12, 10, 9, 0.85)";
  });
}

/* ── Init ── */
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  initGalleryFilters();
  renderMenu();
  updateOrderUI();
  renderHours();
  renderLocations();
  initBooking();
  initNav();
});
