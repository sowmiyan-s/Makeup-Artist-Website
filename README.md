# Thilothana Makeup Artist Studio

A luxury bridal, groom, reception, and event makeup artist website for **Thilothana Makeup Artist** (Eachanari, Coimbatore, Tamil Nadu), built with a zero-backend HTML5 / CSS3 / ES6 architecture.

---

## Key Features

- **Authentic Tamil Nadu Wedding Showcase**: Hero slideshow, Bridal Experience process, The Thilothana Standard, Founder profile, Verified Client Reviews, FAQ accordion, and Studio Map & Booking.
- **Interactive Portfolio Gallery (`gallery.html`)**:
  - Category filter bar (`All Looks`, `Bridal`, `Groom`, `Wedding Couple`, `Reception & Engagement`, `Hair & Floral`).
  - Full-screen **Lightbox Slideshow Modal** with previous/next controls, keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), and a direct `"Book This Look"` link.
- **Premium Motion & Responsive UX**:
  - `IntersectionObserver` scroll-reveal animations with stagger delays and `@media (prefers-reduced-motion: reduce)` support.
  - Sticky frosted-glass header with collision-free responsive breakpoints from `320px` mobile to `1920px+` desktop.
  - Floating Quick-Connect buttons for instant WhatsApp and phone reach.
- **Client-Side Database Engine (`js/db.js`)**:
  - Runs on `localStorage` with an in-memory deep-cloned fallback (`DEFAULT_DB`).
  - Local-time timestamps for booking requests and admin filtering.
  - JSON export/import backup and MySQL/JSON reference schemas under `database/`.
- **Admin Control Panel (`login.html` / `admin.html`)**:
  - Filter pending callback/booking requests by name/phone, date, or service category.
  - Mark requests as completed, delete records, or export/import JSON backups.

---

## Project Structure

```text
MAKEUP ARTIST WEBSITE/
├── index.html               # Landing page (Hero slideshow, Services, Gallery preview, Process, About, Founder, Standards, Testimonials, FAQ, Booking, Footer)
├── gallery.html             # Filterable portfolio gallery with Lightbox slideshow
├── booking.html             # Dedicated appointment booking & studio map page
├── login.html               # Admin portal login
├── admin.html               # Admin dashboard (Pending, Completed, Database Backup)
│
├── css/
│   ├── normalize.css        # Base CSS reset
│   ├── bootstrap.min.css    # Bootstrap 4 grid & navbar utilities
│   ├── font-awesome.min.css # Font Awesome 4.7 icons
│   ├── style.css            # Primary theme, animations, lightbox, testimonials & quick-connect styles
│   ├── responsive.css       # Breakpoint overrides for tablet & mobile
│   ├── login.css            # Admin login card styles
│   └── admin.css            # Admin dashboard table & tab styles
│
├── js/
│   ├── db.js                # Client-side localStorage DAO, seed fixtures & JSON backup/restore
│   ├── main.js              # Preloader, sticky header, scroll-reveal, gallery filter, lightbox, FAQ & form handlers
│   ├── login.js             # Admin session guard & login form handler
│   └── admin.js             # Admin table rendering, filtering, completion & backup handlers
│
├── images/
│   ├── gallery/             # Tamil Nadu bridal, groom, couple, reception, haldi & poolajada photos
│   ├── tes.png              # Founder portrait
│   ├── logo.png / logo1.png # Header & footer brand logos
│   ├── fav.png              # Favicon
│   └── SOURCES.md           # Asset notes
│
├── fonts/                   # Font Awesome webfont files
└── database/
    ├── database.json        # Master JSON fixture data
    ├── schema.sql           # Relational MySQL/MariaDB schema
    └── README.md            # Database schema documentation
```

---

## Running Locally

No build step or backend server is required:

```bash
# Python 3
python -m http.server 8080
```

Then open `http://localhost:8080/index.html` in your browser.

---

## Customization Guide

- **Studio Contact & Brand Info**: Update `DEFAULT_DB.site_content` in `js/db.js` and the corresponding links in `index.html`, `gallery.html`, and `booking.html`.
- **Theme Colors**: Primary accent `#bc1939`, soft blush `#fff5f7`, and dark espresso `#211016` are defined in `css/style.css`.
- **Gallery Looks**: Add images to `images/gallery/` and add a matching `.gallery_item_col` card with `data-category` in `gallery.html` (and update `DEFAULT_DB.gallery_items` in `js/db.js`).
- **Admin Credentials**: Default demo credentials in `js/db.js` (`DEFAULT_DB.admin_users`) are `admin` / `admin123` — replace before deploying publicly.
