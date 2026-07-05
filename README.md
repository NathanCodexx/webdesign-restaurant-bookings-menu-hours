# NathanCodexx Food Restaurants

A sophisticated, responsive restaurant website for **NathanCodexx Food Restaurants** — a fine-dining brand with locations on Oxford Street (London), Reading (Oxfordshire), and Wembley (London).

Built as a static front-end site with no build step, no framework, and no backend. All interactivity runs in the browser with vanilla JavaScript.

---

## Features

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen landing with CTAs, brand stats, and scroll indicator |
| **Gallery** | 36 dishes with photos; filter by category; tap to add to order |
| **Menu** | Full menu by category with live order basket and running total |
| **Opening Hours** | Sunday–Saturday schedule with live open/closed indicator |
| **Find Us** | Three location cards with booking links and social media footer |
| **Booking** | Reservation form with pre-order summary and confirmation modal |

---

## Tools & Technologies

### Core stack

| Tool | Role |
|------|------|
| **HTML5** | Semantic page structure, accessibility attributes, form elements |
| **CSS3** | Layout, theming, animations, responsive breakpoints |
| **JavaScript (ES6+)** | Menu data, gallery filters, cart logic, hours check, booking form |

### Design and typography

| Tool | Role |
|------|------|
| **Google Fonts** | [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) (display headings) and [Outfit](https://fonts.google.com/specimen/Outfit) (body text) |
| **CSS Custom Properties** | Centralised colour palette, spacing, and typography tokens |
| **CSS Grid and Flexbox** | Gallery grid, menu layout, location cards, sticky order panel |
| **SVG icons** | Inline social media icons in the Find Us footer |

### Layout and UX techniques

- Fixed header with backdrop blur
- Mobile hamburger navigation
- Sticky order sidebar on desktop
- Toast notifications for cart actions
- Modal dialog for booking confirmation
- Smooth scroll navigation
- Lazy-loaded images

### Assets and media

| Tool | Role |
|------|------|
| **Unsplash** | Source photography for dishes, locations, and backgrounds (saved locally) |
| **Python** | Used to download and organise images into the `img/` folder |
| **Local image files** | 41 JPEG assets served from `img/` — no external image dependencies at runtime |

### Development and preview

| Tool | Role |
|------|------|
| **Cursor** | AI-assisted code editor used to design and build the site |
| **Python HTTP Server** | Local preview via `python -m http.server` |
| **Any modern browser** | Chrome, Firefox, Safari, or Edge for testing |

### What is not used

- No React, Vue, or Angular
- No npm, webpack, or bundler
- No CSS preprocessor (Sass/Less)
- No backend or database
- No third-party UI library

---

## Project Structure

```
webdesign-restaurant-bookings-menu-hours/
├── index.html          # Single-page site — all sections and markup
├── css/
│   └── styles.css      # Full stylesheet (~1,160 lines)
├── js/
│   └── script.js       # Menu data, rendering, cart, booking logic
├── img/                # Local images (dishes, locations, backgrounds)
│   ├── hero-bg.jpg
│   ├── booking-bg.jpg
│   ├── truffle-arancini.jpg
│   ├── oxford-street.jpg
│   └── ...             # 41 images total
└── README.md
```

---

## Menu Categories

The site includes **36 menu items** across four categories:

- **Starters** — e.g. Truffle Arancini, Burrata Salad, Crab Cakes
- **Main Courses** — e.g. Wagyu Ribeye, Filet Mignon, Sea Bass
- **Desserts** — e.g. Chocolate Fondant, Sticky Toffee Pudding
- **Drinks and Cocktails** — e.g. Old Fashioned, Negroni, Champagne

Menu data lives in `js/script.js` as a `MENU_ITEMS` array. Images are referenced via the `IMG()` helper:

```javascript
const IMG = (file) => `img/${file}`;
```

---

## Locations

| Venue | Address |
|-------|---------|
| Oxford Street | 142 Oxford Street, London W1D 1LZ |
| Reading | 24 Broad Street, Reading RG1 2BH |
| Wembley | 88 Wembley Park Boulevard, London HA9 0HP |

---

## Getting Started

### Option 1 — Open directly

Double-click `index.html` or open it in your browser.

### Option 2 — Local server (recommended)

Serving over HTTP avoids path issues with some browsers:

```bash
python -m http.server 3456
```

Then open [http://localhost:3456](http://localhost:3456).

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0c0a09` | Page base |
| Gold accent | `#c9a962` | Buttons, headings, highlights |
| Cream text | `#f5f0e8` | Body copy |
| Display font | Cormorant Garamond | Headings, logo |
| Body font | Outfit | UI text, forms, menu |

The theme uses a dark luxury palette with gold accents, inspired by upscale restaurant branding.

---

## Browser Support

Works in all modern browsers that support:

- CSS Grid and Flexbox
- CSS Custom Properties
- ES6 JavaScript (`const`, arrow functions, template literals)
- DOM APIs without polyfills

---

## Customisation

| Task | Where to edit |
|------|---------------|
| Add or edit dishes | `MENU_ITEMS` array in `js/script.js` |
| Change opening hours | `OPENING_HOURS` array in `js/script.js` |
| Update locations | `LOCATIONS` array in `js/script.js` |
| Adjust colours and fonts | CSS variables in `:root` at top of `css/styles.css` |
| Add dish images | Save JPEG to `img/` and reference filename in menu item |

---

## License

This project was created as a portfolio/demo website for NathanCodexx Food Restaurants.

Food photography sourced from [Unsplash](https://unsplash.com) and stored locally for offline use.
