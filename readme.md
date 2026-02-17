# KAPIS Fine Dining — Website

A fully custom, multi-page restaurant website for **KAPIS Fine Dining**, a modern Kapampangan fine dining concept based in Angeles City, Pampanga. Built entirely with **vanilla HTML, CSS, and JavaScript** — no frameworks, no libraries, no build tools.

> Built as a portfolio project demonstrating production-grade frontend development skills.

---

## Live Demo

🔗 [kapisfine.netlify.app](https://kapisfine.netlify.app) *(deploy link — update after deploy)*

---

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Homepage with hero, about, featured dishes, experience cards, reservation CTA |
| `menu.html` | Full menu with filterable categories and URL deep linking (`#starters`, `#mains`, `#desserts`) |
| `tasting.html` | 8-course tasting menu with scroll-driven timeline animation |
| `gallery.html` | Masonry photo gallery with filterable categories and fullscreen lightbox |
| `reservations.html` | Reservation form with real-time validation and Monday-closed logic |
| `contact.html` | Contact form and restaurant info |
| `404.html` | Custom branded 404 error page |

---

## Features

### UI & Interactions
- **Animated hero** — word-by-word theatrical text reveal on page load
- **Smooth page transitions** — clip-path wipe animation between all pages with logo reveal
- **Scroll progress bar** — gold gradient line at top of every page
- **Dark / Light mode** — warm cream parchment light theme, saved via `localStorage`
- **Floating reserve button** — appears after scrolling past hero, hidden on reservations page

### Components
- **Toast notification system** — 4 types (success, info, warning, error) with progress bar, close button, and spring-physics animation
- **Lightbox viewer** — fullscreen image viewer with keyboard navigation (arrow keys, Escape), touch swipe support, and item counter
- **Skeleton loaders** — shimmer placeholders on menu and gallery cards before content reveals

### Animations
- **Counter animations** — stats count up from 0 using ease-out cubic easing when scrolled into view
- **Tasting menu timeline** — vertical progress line grows on scroll; each course card slides in via IntersectionObserver
- **Scroll reveal** — staggered fade-in for cards and sections throughout

### Forms
- **Real-time field validation** — per-field error messages, green/red border states, shake animation on error
- **Smart date picker** — blocks past dates and Mondays (restaurant closed)
- **Accessible form feedback** — toast confirmation on submit

### Technical
- **URL deep linking** — `menu.html#mains` scrolls and filters to that section; hash updates on filter click
- **Print-friendly menu** — `@media print` renders a clean black-and-white menu layout
- **`prefers-reduced-motion`** — all animations disabled for users who prefer reduced motion
- **Open Graph + Twitter Card** meta tags on all pages for proper social sharing previews
- **SEO** — meta descriptions, keywords, canonical URLs, `sitemap.xml`, `robots.txt`
- **Accessible** — `aria-label`, `role="dialog"`, `:focus-visible` styles, keyboard navigation throughout

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 — custom properties, Grid, Flexbox, animations, `@media` queries |
| Scripting | Vanilla JavaScript (ES6+) — no jQuery, no frameworks |
| Fonts | Google Fonts — Cormorant Garamond + Raleway |
| Icons | Font Awesome 6 |
| Deploy | Netlify / Vercel |

---

## File Structure

```
kapis-fine-dining/
├── index.html
├── menu.html
├── tasting.html
├── gallery.html
├── reservations.html
├── contact.html
├── 404.html
├── style.css
├── script.js
├── sitemap.xml
├── robots.txt
└── README.md
```

---

## Running Locally

No build step needed. Just open any `.html` file directly in your browser, or use a local server:

```bash
# Using VS Code Live Server extension, or:
npx serve .
# or
python -m http.server 8000
```

---

## Deployment (Netlify)

1. Push repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Select repo, leave build settings empty (static site)
4. Click **Deploy**
5. Update canonical URLs and sitemap with your live domain

---

## Notes

- All food images are placeholder icons — replace `.gallery-placeholder`, `.dish-placeholder`, and `.course-placeholder` elements with actual `<img>` tags
- Phone numbers, emails, and addresses are fictional — update before real deployment
- The `og-image.jpg` referenced in meta tags should be a 1200×630px social preview image

---

## Author

Built by **[your name here]** as a frontend portfolio project.

*Inspired by the rich culinary heritage of Pampanga, the gastronomic capital of the Philippines.*