# ARCHITECTURE.md — NEXSORA Technical Blueprint

> Verified against the files on disk. For rules and guardrails see [`AGENT.md`](./AGENT.md). For prices and offerings see [`BUSINESS_SPECS.md`](./BUSINESS_SPECS.md).

---

## 1. Stack at a Glance

| Layer | Implementation |
|---|---|
| Markup | Hand-written static HTML5, one `index.html` per route folder |
| Styles | Single stylesheet: `/assets/css/styles.css` (custom properties, mobile-first, sectioned, append-only) |
| Behavior | Single script: `/assets/js/main.js` (Vanilla ES6, IIFE, `'use strict'`, loaded at end of `<body>`) |
| Fonts | Google Fonts: `Plus Jakarta Sans` (500–800, display) and `Inter` (400–600, body) |
| Graphics | 100% inline `<svg>`, with no raster images |
| Hosting | Cloudflare Pages (static), clean URLs via folder `index.html` |
| Backend | Cloudflare Pages Function: `/functions/api/contact.js` → `POST /api/contact` |
| Build | **None** |

---

## 2. Directory Tree

```
nexsora-website/
├── index.html                          # "/" Home: bento hero, ecosystem bar, 4 service pillars, stats,
│                                       #   featured cases, hosting spotlight, reviews, FAQ, conversion banner
├── services/
│   ├── web-development/index.html      # "/services/web-development": 3 tracks (Custom / WordPress / Shopify),
│   │                                   #   4-phase process, 3 starter packages, hosting tip, FAQ
│   └── ai-crm/index.html               # "/services/ai-crm": AI chatbots, workflow automation, AI agents,
│                                       #   manual-vs-NEXSORA comparison, 4 CRM platforms, FAQ
├── hosting/index.html                  # "/hosting": hero, 5-plan pricing grid (#pricing-plans),
│                                       #   comparison table, FAQ, OfferCatalog JSON-LD
├── work/index.html                     # "/work": filter pills + 6 case-study cards, reviews
├── about/index.html                    # "/about": vision, 4 pillars, methodology, tech stack, Karachi roots
├── contact/index.html                  # "/contact": multi-intent lead form + live selection summary card
├── assets/
│   ├── css/styles.css                  # Entire design system + page sections + Iteration 7 visual layer
│   └── js/main.js                      # All client behavior (10 initializers)
├── functions/
│   └── api/contact.js                  # Cloudflare Pages Function: lead intake API
├── _headers                            # Cloudflare security headers + immutable asset caching
├── robots.txt                          # Allow all + sitemap pointer
├── sitemap.xml                         # 7 canonical URLs
├── AGENT.md                            # AI rules & guardrails (read first)
├── ARCHITECTURE.md                     # This file
├── BUSINESS_SPECS.md                   # Services, pricing, company facts (source of truth)
└── .cursorrules                        # IDE pointer to the three docs above
```

### Config files

**`_headers`**
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
```
> ⚠️ `/assets/*` is cached for 1 year as `immutable`, and asset URLs are not fingerprinted. After changing `styles.css` or `main.js`, returning visitors may keep the old file until a hard refresh. If cache-busting becomes necessary, add a version query (`/assets/css/styles.css?v=8`) on **all 7 pages** at once.

**`robots.txt`**: `User-agent: *`, `Allow: /`, `Sitemap: https://nexsorasolution.com/sitemap.xml`.

**`sitemap.xml`**: `/` (weekly, 1.0); `/services/web-development`, `/services/ai-crm`, `/hosting` (monthly, 0.9); `/work`, `/about`, `/contact` (monthly, 0.8).

---

## 3. Page Anatomy (shared by all 7 pages)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset> <meta viewport> <title> <meta description> <link rel="canonical">
  <!-- Open Graph: og:title, og:description, og:type, og:url -->
  <!-- Twitter: twitter:card (summary_large_image), twitter:title, twitter:description -->
  <!-- Google Fonts preconnect + stylesheet; /assets/css/styles.css -->
  <script type="application/ld+json">…</script>
</head>
<body>
  <div class="ambient-mesh" aria-hidden="true"></div>       <!-- legacy bg layer (still present) -->
  <header class="site-header">
    <nav class="nav-shell glass-nav" aria-label="Primary Navigation">
      <div class="nav-inner">
        <a href="/" class="brand-link"><svg class="brand-svg" viewBox="0 0 184 28" …></svg></a>
        <div class="nav-links">  <!-- data-route links + Services dropdown (data-dropdown) --> </div>
        <div class="nav-actions"> <a class="btn-primary nav-cta-desktop" href="/contact"> + button.mobile-toggle </div>
      </div>
    </nav>
    <div id="mobile-nav-drawer" class="mobile-drawer" data-mobile-drawer aria-hidden="true">…</div>
  </header>
  <main class="site-main">  <!-- page content: <section class="bento-grid"> blocks --> </main>
  <footer class="site-footer">…</footer>
  <script src="/assets/js/main.js"></script>
</body>
</html>
```
At runtime JS also injects `.liquid-aurora` (prepended to `<body>`) and `.ai-widget-root` (appended to `<body>`).

### SEO metadata per page

| Route | `<title>` | JSON-LD `@type`s |
|---|---|---|
| `/` | NEXSORA \| Web Development, AI Automation, Custom CRM & Cloud Hosting | `Organization`, `WebSite`, `FAQPage` |
| `/services/web-development` | Custom Website, WordPress & Shopify Development \| NEXSORA | `Service` (`provider: Organization`), `FAQPage` |
| `/services/ai-crm` | AI Chatbots, Workflow Automation & Custom CRM Solutions \| NEXSORA | `Service` (`provider: Organization`), `FAQPage` |
| `/hosting` | Linux Web Hosting Plans in Pakistan \| Free SSL & .com Domain \| NEXSORA | `@graph`: `Organization`, `OfferCatalog` → 5 × `Product` + `Offer` (PKR), `FAQPage` |
| `/work` | Case Studies, Portfolio & Verified Client Reviews \| NEXSORA | `CollectionPage`, `Organization` |
| `/about` | About NEXSORA \| Unified Web Engineering, AI Automation & CRM Consultancy | `AboutPage`, `Organization` |
| `/contact` | Get a Quote, Book an AI/CRM Audit or Order Hosting \| NEXSORA | `ContactPage`, `Organization` |

Canonical: `https://nexsorasolution.com/` for home; `https://nexsorasolution.com/<route>` (no trailing slash) elsewhere. Every page's `Organization` JSON-LD object includes `"email": "Connect@Nexsorasolution.com"`, `"url": "https://Nexsorasolution.com"`, and `"sameAs"` pointing to NEXSORA's official Facebook (`https://www.facebook.com/share/1JRr4tGeYB/`), Instagram (`https://www.instagram.com/nexsorasolutions`), and LinkedIn (`https://www.linkedin.com/company/nexsora-solution/`) profiles.

---

## 4. Design System (`/assets/css/styles.css`)

### 4.1 `:root` tokens (exact)
```css
--bg-canvas: #F8FAFC;           /* page background */
--brand-charcoal: #232528;      /* primary dark / headings */
--brand-obsidian: #16181D;      /* deepest dark */
--brand-teal: #00A896;          /* NEXSORA Teal: primary brand */
--brand-teal-hover: #008F7F;
--brand-teal-soft: rgba(0, 168, 150, 0.12);
--text-primary: #111827;
--text-secondary: #475569;
--text-muted: #94A3B8;
--font-display: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--container-max: 1280px;
--radius-card: 24px;
--radius-nav: 20px;
--radius-btn: 12px;
--transition-fast: 0.2s cubic-bezier(0.16, 1, 0.3, 1);
--transition-card: 0.25s cubic-bezier(0.16, 1, 0.3, 1);
```

### 4.2 Accent palette (used as literals in gradients and SVGs; not tokenized)

| Color | Hex | Typical use |
|---|---|---|
| Electric Cyan | `#06B6D4` | Aurora orb 2, SVG gradients |
| Sky / Ocean Cyan | `#0284C7` | `.btn-primary` gradient end, `.text-liquid` |
| Emerald | `#10B981` | Success accents, SVG metrics, aurora orb 1 |
| Royal Indigo | `#4F46E5` | Aurora orb 3, `.text-liquid`, SVG depth |
| Violet (minor) | `#7C3AED` | Indigo gradient partner |

### 4.3 Bento grid layout
- `.bento-grid`: `display:grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 1rem` (1.5rem at ≥1024px); `max-width: var(--container-max)`; centered.
- Children default to full width on mobile (`.col-span-12`).
- **Span classes:**
  - `col-span-12` (all sizes)
  - `md-span-6` (≥768px)
  - `lg-span-3`, `lg-span-4`, `lg-span-5`, `lg-span-6`, `lg-span-7`, `lg-span-8` (≥1024px)
- `.bento-section` adds vertical section spacing. `.section-header` / `.section-title` / `.section-subtitle` form the standard section intro.
- Common hero pattern: `.glass-card.hero-card.lg-span-8` + `.glass-card-dark.hero-dark-tile.lg-span-4` (or a `.hero-stack.lg-span-4` wrapper on home).

**Breakpoints in use:** 640px, 768px, 960px, 1024px (desktop nav + grid), 1200px (5-column pricing grid). Mobile-first `min-width` queries throughout.

### 4.4 Glass surfaces
| Class | Look |
|---|---|
| `.glass-nav` | White frosted gradient (0.72→0.52), `blur(24px) saturate(190%)`, white rim + inset highlight |
| `.glass-card` | White frosted gradient (0.68→0.42), `blur(22px) saturate(185%)`, `position:relative; overflow:hidden`; `::before` light-sheen sweep on hover, lift `translateY(-5px)` + teal glow |
| `.glass-card-dark` | Charcoal → obsidian → deep-teal gradient (`rgba(35,37,40,.88)` → `rgba(13,59,58,.92)`), teal border `rgba(0,168,150,.32)`, `position:relative; overflow:hidden` |

### 4.5 Buttons & atoms
- `.btn-primary`: teal → `#0284C7` gradient, inset glass rim, `::after` light-sweep on hover.
- `.btn-secondary`, `.btn-secondary-dark` (for dark tiles), `.link-arrow` (text link with →).
- `.eyebrow-badge` + `.pulse-dot` (animated `pulse-teal`), `.pill-tag` / `.pill-tag-dark`, `.case-badge`, `.route-badge`, `.uptime-badge` / `.uptime-dot`, `.micro-trust-bar` / `.micro-trust-item` / `.micro-trust-check`, `.spec-check`.

### 4.6 Component class families (by section)
| Area | Classes |
|---|---|
| Shell | `site-header`, `nav-shell`, `nav-inner`, `brand-link`, `brand-svg`, `nav-links`, `nav-link`, `nav-dropdown`, `nav-dropdown-trigger`, `nav-chevron`, `nav-dropdown-menu`, `dropdown-item(-title/-desc)`, `nav-actions`, `nav-cta-desktop`, `mobile-toggle`, `icon-menu`, `icon-close`, `mobile-drawer(-inner/-cta)`, `mobile-nav-group`, `mobile-nav-label`, `mobile-nav-link`, `mobile-sub-link`, `site-main`, `site-footer`, `footer-*`, `social-btn` |
| Hero | `hero-card`, `hero-title`, `hero-subtitle`, `cta-row`, `hero-stack`, `hero-dark-tile`, `hero-dark-title`, `metric-list`, `metric-row`, `metric-icon`, `metric-label`, `metric-value`, `hero-hosting-tile/-title/-text` |
| Services | `ecosystem-bar`, `ecosystem-item`, `service-card`, `service-card-head`, `service-icon-box`, `service-card-title`, `service-card-desc` |
| Proof | `stat-card`, `stat-value`, `stat-label`, `case-card`, `case-title`, `case-flow`, `case-result`, `case-visual-header`, `portfolio-card`, `portfolio-client`, `portfolio-stack`, `filter-bar`, `filter-pill`, `review-card`, `review-quote`, `review-footer`, `review-author`, `review-role`, `stars-row` |
| Hosting | `hosting-spotlight(-title/-desc)`, `hosting-mini-grid/-card/-name/-price/-specs/-tag`, `hosting-perks`, `hosting-perk-item`, `hosting-perks-dark`, `hosting-perk-dark-row`, `pricing-grid`, `pricing-card` (+ `is-popular` / `is-featured`), `pricing-header`, `pricing-badge(-slot)`, `pricing-name`, `pricing-price`, `pricing-subtitle`, `pricing-specs`, `pricing-cta`, `pricing-muted-note`, `comparison-card`, `table-scroll`, `comparison-table`, `comparison-table-2col`, `col-popular`, `col-nexsora`, `table-check`, `table-dash`, `table-select-link`, `hosting-tip-strip`, `hosting-tip-text` |
| Service pages | `starter-card`, `starter-title`, `starter-desc`, `starter-meta-card/-label/-title/-text`, `package-card`, `package-audience`, `deliverables-list`, `process-card`, `process-step-num`, `process-title`, `process-desc` |
| About | `methodology-card`, `methodology-grid`, `methodology-step(-label/-title/-desc)` |
| FAQ & CTA | `faq-card`, `faq-list`, `faq-item`, `faq-trigger`, `faq-icon`, `faq-panel`, `faq-panel-inner`, `faq-answer`, `conversion-banner`, `conversion-title`, `conversion-subtext` |
| Contact | `contact-form`, `form-grid-2`, `form-group`, `form-label`, `form-control`, `form-submit-btn`, `form-status` (+ `is-success` / `is-error`), `summary-card`, `summary-title`, `summary-price`, `summary-desc` |
| AI widget | `ai-widget-root`, `ai-widget-panel`, `ai-widget-header`, `ai-widget-title-wrap`, `ai-widget-close`, `ai-widget-messages`, `ai-msg`, `ai-msg-bot`, `ai-msg-user`, `ai-quick-chips`, `ai-chip`, `ai-widget-form`, `ai-widget-input`, `ai-widget-send`, `ai-widget-toggle` |
| State | `is-active`, `is-open`, `is-hidden`, `is-revealed`, `is-popular`, `is-featured`, `is-success`, `is-error` |

### 4.7 Iteration 7 visual layer (bottom of `styles.css`)
| Feature | Classes / keyframes |
|---|---|
| Liquid aurora backdrop | `.liquid-aurora` (fixed, `z-index:-1`, `pointer-events:none`) → `.aurora-orb` (`blur(85px)`) `.aurora-orb-1` teal/emerald (20s), `-2` cyan (24s), `-3` indigo (28s), `-4` teal (22s); `.aurora-grid` 28px dot grid. Keyframes `auroraOrb1–4` |
| Liquid gradient text | `.text-liquid`: 120° gradient `#00A896 → #0284C7 → #10B981 → #4F46E5 → #00A896`, `background-size:240%`, clipped to text, `liquidTextFlow` 6s. Used on one key phrase per `<h1>` |
| Hero entrance | `.hero-reveal-0` … `.hero-reveal-3` (eyebrow → h1 → subtitle → CTA row), delays 0.05 / 0.18 / 0.32 / 0.46s, `heroTitleReveal` |
| Scroll reveal | `.reveal-item` → `.is-revealed` (opacity + translateY, 0.6s), toggled by `initSmoothReveal()` |
| SVG illustration | `.svg-illustration` wrapper; `.svg-anim` marks animated SVG parts; keyframes `dashFlow`, `floatY`, `pulseRing` |
| Case card header | `.case-visual-header`: full-bleed 140px SVG banner at top of `/work` case cards |
| Misc | `.glass-card:hover .process-step-num` gradient text |

All keyframes: `auroraOrb1`, `auroraOrb2`, `auroraOrb3`, `auroraOrb4`, `dashFlow`, `floatY`, `heroTitleReveal`, `liquidTextFlow`, `pulse-teal`, `pulseRing`. Each animated family has a `@media (prefers-reduced-motion: reduce)` override.

### 4.8 Inline SVG gradient ID registry
| Page | IDs in use |
|---|---|
| `/` | `cyanG-home-s2`, `tealG-home-s3`, `greenG-home-s4` (service cards 2–4) |
| `/services/web-development` | `tealG-webdev-h1` (hero dark tile) |
| `/services/ai-crm` | `tealG-aicrm-h1`, `cyanG-aicrm-h1` |
| `/hosting` | `greenG-host-h1`, `tealG-host-h1` |
| `/work` | `work-sv1-g1` … `work-sv6-g1` (one per case card) |
| `/about` | `tealG-about-h1`, `cyanG-about-h1` |

Reserved (planned, not yet on disk): `tealG-home-h1` / `cyanG-home-h1` / `indigoG-home-h1` (home hero tile), `tealG-home-s1` (home web card), `cyanG-webdev-t1`, `tealG-webdev-t2`, `indigoG-webdev-t3` (web-dev track cards).

---

## 5. JavaScript Modules (`/assets/js/main.js`)

Everything runs inside one IIFE. A single `DOMContentLoaded` handler calls, in order:

```js
initLiquidAurora(); initActiveRoute(); initServicesDropdown(); initMobileDrawer(); initSmoothScroll();
initFaqAccordion(); initPortfolioFilter(); initContactForm(); initNexsoraAiWidget(); initSmoothReveal();
```
Each initializer returns early if its DOM hooks are missing, so the same script is safe on every page.

| Initializer | DOM hooks | Behavior |
|---|---|---|
| `normalizePath(p)` *(helper)* | — | Strips `/index.html` and trailing `/`; returns `/` for root |
| `initLiquidAurora()` | creates `.liquid-aurora` | Prepends the aurora div (4 `.aurora-orb` spans + `.aurora-grid`) to `<body>`; skips if it already exists |
| `initActiveRoute()` | `[data-route]`, `[data-services-trigger]` | Adds `.is-active` + `aria-current="page"` to links whose `data-route` matches the current path; marks the Services trigger active on any `/services/*` path |
| `initServicesDropdown()` | `[data-dropdown]`, `[data-services-trigger]`, `[data-dropdown-menu]` (`#services-dropdown-menu`) | Click toggles `.is-open` + `aria-expanded`; ArrowDown opens and focuses the first item; ArrowUp/Down cycle items; Escape closes and refocuses the trigger; outside click closes |
| `initMobileDrawer()` | `[data-mobile-toggle]`, `[data-mobile-drawer]` (`#mobile-nav-drawer`) | Toggles `.is-open`, `aria-expanded`, `aria-hidden`; closes on Escape, on link click, and when resized to ≥1024px |
| `initSmoothScroll()` | `a[href^="#"]` | Smooth-scrolls to in-page anchors (`auto` when reduced motion is on) |
| `initFaqAccordion()` | `[data-faq-list]` › `[data-faq-item]` › `[data-faq-trigger]` + `[data-faq-panel]` | Toggles `.is-open` on the item, `aria-expanded` on the trigger, `aria-hidden` on the panel; one-open-at-a-time within a `[data-faq-list]` |
| `initPortfolioFilter()` | `[data-filter]` buttons, `[data-categories]` cards | Filters by space-separated categories (`all`, `web-shopify`, `ai-automation`, `crm`); sets `.is-active` + `aria-pressed` on pills and `.is-hidden` on cards; supports `/work?category=<value>` |
| `initContactForm()` | `#nexsora-contact-form`, `#inquiry-service`, `#hosting-plan-group`, `#hosting-plan`, `#selection-summary-card`, `#form-status`, `#contact-submit-btn` | Query-param hydration, live summary card, client validation, `POST /api/contact` (see §6–7) |
| `initNexsoraAiWidget()` | creates `.ai-widget-root` with `#nexsora-ai-panel`, `[data-ai-toggle]`, `[data-ai-close]`, `[data-ai-messages]`, `[data-ai-form]`, `[data-ai-input]`, `[data-ai-chip]` | Floating "Ask NEXSORA AI" assistant on every page. **Rule-based, client-only (no API call).** Keyword router `getBotReply()`: hosting/price/`li-` → hosting plans; crm/hubspot/zoho/salesforce/dynamics → CRM comparison; wordpress/shopify/web → web services; ai/bot/whatsapp → AI solutions; fallback → `/contact`. Chips: `hosting`, `crm`, `web`, `quote`. User text uses `textContent`; bot replies use trusted static HTML |
| `initSmoothReveal()` | `.bento-grid` › `.glass-card`, `.glass-card-dark`, `.section-header` | Adds `.reveal-item` with staggered `transitionDelay` (`(index % 4) × 60ms` → 0/60/120/180ms); an `IntersectionObserver` (`threshold 0.08`, `rootMargin 0 0 -24px 0`) adds `.is-revealed` once. Reveals everything immediately on reduced motion or when the observer is unsupported. Skips elements inside `header` or `.ai-widget-root` |

### FAQ markup contract (copy exactly)
```html
<div class="faq-list" data-faq-list>
  <div class="faq-item is-open" data-faq-item>
    <button type="button" class="faq-trigger" data-faq-trigger aria-expanded="true" aria-controls="faq-panel-1">
      <span>Question text</span>
      <svg class="faq-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">…chevron…</svg>
    </button>
    <div id="faq-panel-1" class="faq-panel" data-faq-panel aria-hidden="false">
      <div class="faq-panel-inner"><p class="faq-answer">Answer text</p></div>
    </div>
  </div>
</div>
```
Panel ID prefixes in use: `faq-panel-N` (home), `web-faq-N`, `aicrm-faq-N`, `hosting-faq-N`. Only the first item starts open (`is-open`, `aria-expanded="true"`, `aria-hidden="false"`). FAQ text must match the page's `FAQPage` JSON-LD.

### Portfolio filter contract
```html
<button type="button" class="filter-pill is-active" data-filter="all" aria-pressed="true">All Projects</button>
<article class="glass-card case-card portfolio-card md-span-6 lg-span-4" data-categories="ai-automation crm">…</article>
```

---

## 6. `/contact` URL Query Parameter Contract

Hydration logic (in `initContactForm()`):
1. If `?plan=` matches a key in `HOSTING_PLANS` → set `#inquiry-service` = `hosting` and `#hosting-plan` = that plan. **`plan` takes precedence over `service`.**
2. Else if `?service=` matches an existing `<option value>` in `#inquiry-service` → select it.
3. Unknown values are ignored silently (form keeps its default).
4. `updateUI()` runs on load and on every `change` of either select.

### `?plan=` (case-sensitive)
| Value | Summary card title | Linked from |
|---|---|---|
| `Li-One` | Li-One Plan | `/hosting` cards, table, JSON-LD |
| `Li-Two` | Li-Two Plan | `/hosting` |
| `Li-Three` | Li-Three Plan (Most Popular) | `/hosting` |
| `Li-Four` | Li-Four Plan | `/hosting` |
| `Li-Five` | Li-Five Plan (Unlimited Scale) | `/hosting` |

### `?service=` (must equal an `<option value>`)
| Value | Option label | Linked from |
|---|---|---|
| `web-development` | General Web Development Inquiry | `/services/web-development` |
| `wordpress` | WordPress / WooCommerce Development | `/services/web-development` |
| `shopify` | Shopify E-Commerce Store | `/services/web-development` |
| `custom-web` | Custom Web Application / Portal | `/services/web-development` |
| `launchpad-web` | LaunchPad Starter Website Package | `/services/web-development` |
| `business-web` | Growth Business Website Package | `/services/web-development` |
| `ecommerce-web` | E-Commerce Commerce Pro Package | `/services/web-development` |
| `ai-crm` | AI Automation & CRM Architecture Audit | `/services/ai-crm` |
| `ai-automation` | Custom AI Chatbot (Web / WhatsApp) & Workflow Automation | `/services/ai-crm` |
| `crm-consulting` | CRM Platform Selection & Consulting | — |
| `hubspot-crm` | HubSpot CRM Implementation & Migration | `/services/ai-crm` |
| `zoho-crm` | Zoho CRM / Zoho One Setup | `/services/ai-crm` |
| `salesforce-crm` | Salesforce Sales/Service Cloud Architecture | `/services/ai-crm` |
| `dynamics-365` | Microsoft Dynamics 365 & Power Automate | `/services/ai-crm` |
| `hosting` | Order Linux Web Hosting Plan | (set automatically by `?plan=`) |
| `web-hosting-bundle` | Website Build + Linux Hosting Bundle | `/hosting` |

`/work` also supports `?category=all|web-shopify|ai-automation|crm` (see `initPortfolioFilter()`).

### Summary card (`#selection-summary-card`) behavior
- **Hosting mode** (`service` = `hosting` or `web-hosting-bundle`): `#hosting-plan-group` is shown (`hidden = false`). The card renders "Selected Hosting Plan" → plan name, price, a note (bundle vs. instant activation), and 4 spec bullets from `HOSTING_PLANS`. Defaults to `Li-Three` if no plan is chosen.
- **Service mode** (anything else): `#hosting-plan-group` is hidden and `plan` is sent as `''`. The card renders "Selected Scope" → `SERVICE_INFO[service].title` + `.desc`, plus 3 fixed bullets: *Free 20-Min Strategy Call Included · Clear Fixed-Scope Proposal · Response Within 4 Business Hours*.

**Adding a new service or plan requires 3 synced edits:** an `<option>` in `/contact/index.html`, an entry in `SERVICE_INFO` or `HOSTING_PLANS` in `main.js`, and the CTA link `/contact?service=<value>` on the source page.

### Form fields (`#nexsora-contact-form`, `novalidate`)
| `name` | Element ID | Required (client) |
|---|---|---|
| `name` | `#inquiry-name` | ≥ 2 chars |
| `email` | `#inquiry-email` | matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| `phone` | `#inquiry-phone` | ≥ 7 chars |
| `company` | `#inquiry-company` | optional |
| `service` | `#inquiry-service` (`<select required>`) | yes |
| `plan` | `#hosting-plan` (inside `#hosting-plan-group`) | only when visible |
| `budget` | `#inquiry-budget` | optional |
| `message` | `#inquiry-message` | ≥ 10 chars |
| `website_url_hp` | honeypot input (visually hidden) | must stay empty |

Submit flow: the button is disabled and reads "Sending Inquiry..." → `fetch('/api/contact', {method:'POST', JSON})`. On success, `#form-status.is-success` shows `data.message`, the form resets, and the summary card re-renders. On an API error, `.is-error` shows `data.error`. On a network failure (e.g. local file preview), it shows an **offline preview** success message with a locally generated `NX-…` reference.

---

## 7. Cloudflare Pages Function: `POST /api/contact`

File: `/functions/api/contact.js`. Exports `onRequestPost`, `onRequestOptions` (204 + CORS), and `onRequest` (fallback → `405 {"success":false,"error":"Method not allowed."}`).

**CORS headers:** `Access-Control-Allow-Origin: *`, `Allow-Methods: POST, OPTIONS`, `Allow-Headers: Content-Type`. Responses are `application/json; charset=utf-8`.

### Request
`Content-Type: application/json` is required, otherwise the function returns `400 "Expected application/json payload."`.
```json
{
  "name": "Ayesha Khan",
  "email": "ayesha@company.com",
  "phone": "+92 300 1234567",
  "company": "Company Ltd",
  "service": "hosting",
  "plan": "Li-Three",
  "budget": "Hosting Plan Only (Rs. 3,600 – Rs. 15,000/yr)",
  "message": "We need hosting for our WordPress site.",
  "website_url_hp": ""
}
```

### Processing order
1. **Honeypot:** if `website_url_hp` is non-empty, the function returns a fake **success** (200, with an `NX-` reference) and sends nothing.
2. **Sanitize:** each field is passed through `sanitizeText()`, which strips `<…>` tags, trims, and truncates. Max lengths: name 120, email 160, phone 40, company 140, service 80, plan 40, budget 120, message 3000.
3. **Validate** (400 on failure, `{ success:false, error }`):
   - `name` ≥ 2 → "Please enter your full name (at least 2 characters)."
   - `email` regex → "Please provide a valid work email address."
   - `phone` ≥ 7 → "Please provide a valid phone or WhatsApp number."
   - `service` non-empty → "Please select a service or hosting inquiry."
   - `message` ≥ 10 → "Please share at least 10 characters about your project or hosting needs."
4. **Reference ID:** `` `NX-${Date.now().toString(36).toUpperCase()}` `` (e.g. `NX-MBX3K9Q2`).
5. **Lead record:** `{ referenceId, name, email, phone, company|'N/A', service, plan|'N/A', budget|'N/A', message, submittedAt (ISO) }`.
6. **Optional email** (if `env.RESEND_API_KEY`): `POST https://api.resend.com/emails`, from `NEXSORA Lead Engine <noreply@nexsorasolution.com>` to `Connect@Nexsorasolution.com`, `reply_to` = the lead's email, subject `[NX-…] New NEXSORA Inquiry: <service> (<plan>)`, plain-text body.
7. **Optional webhook** (if `env.LEAD_WEBHOOK_URL`): `POST` the lead record as JSON (for Slack, a CRM, or a WhatsApp automation).

### Responses
```json
// 200
{ "success": true, "referenceId": "NX-MBX3K9Q2", "message": "Thank you! Your inquiry has been logged by NEXSORA. Reference ID: NX-MBX3K9Q2" }
// 400
{ "success": false, "error": "Please provide a valid work email address." }
// 500 (any thrown error, including Resend/webhook failures)
{ "success": false, "error": "Unable to process your inquiry right now. Please try again or email Connect@Nexsorasolution.com." }
```

### Environment variables (Cloudflare Pages → Settings → Environment variables / Secrets)
| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Optional | Enables lead notification email via Resend (the sender domain must be verified in Resend) |
| `LEAD_WEBHOOK_URL` | Optional | Forwards the JSON lead record to an automation endpoint |

With neither set, the API still validates and returns a reference ID, but the lead isn't delivered anywhere. Configure at least one in production.

---

## 8. Deployment

- Cloudflare Pages project: **no build command**, output directory = repository root (`/`).
- The `functions/` directory is auto-detected and deployed as Pages Functions (`/functions/api/contact.js` → `/api/contact`).
- `_headers` is applied automatically by Cloudflare Pages.
- Local preview: open the files through any static server. Without the Functions runtime, the contact form falls back to "offline preview mode". Use `npx wrangler pages dev .` to emulate Functions locally.
