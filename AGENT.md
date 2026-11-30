# AGENT.md — AI System Rules & Guardrails for the NEXSORA Codebase

> **Read this first.** This file is the primary instruction manual for any AI model or coding session working in this repository.
> Companion docs: [`ARCHITECTURE.md`](./ARCHITECTURE.md) (technical blueprint) and [`BUSINESS_SPECS.md`](./BUSINESS_SPECS.md) (services, pricing, copy).
> If these documents and the code ever disagree, **the code on disk wins** — then update the docs in the same change.

---

## 1. Project Overview

| Field | Value |
|---|---|
| Brand | **NEXSORA** (always uppercase in copy and logo) |
| Official Website | `https://Nexsorasolution.com` (use normalized lowercase `https://nexsorasolution.com` inside `<link rel="canonical">`, `sitemap.xml`, and `robots.txt`) |
| Official Email | `Connect@Nexsorasolution.com` (`mailto:Connect@Nexsorasolution.com`) |
| Facebook | `https://www.facebook.com/share/1JRr4tGeYB/` |
| Instagram | `https://www.instagram.com/nexsorasolutions` |
| LinkedIn | `https://www.linkedin.com/company/nexsora-solution/` |
| Location | Karachi, Pakistan — serving Pakistan (PK) and global clients |
| What we sell | Web Development (Custom / WordPress / Shopify), AI Chatbots & Workflow Automation, Custom CRM (HubSpot, Zoho, Salesforce, Dynamics 365), Managed Linux Web Hosting (5 tiers, PKR pricing) |
| Hosting platform | **Cloudflare Pages** (static frontend + edge proxy functions in `/functions/api/contact.js` and `/functions/api/chat.js`) → **Vercel Flask API** (`https://nexsora-backend.vercel.app`) |
| Build step | **None.** Files are served exactly as they sit on disk. |

---

## 2. Non-Negotiable Architecture Rules

### 2.1 Zero-build stack
- Static **HTML5** pages + **one** stylesheet (`/assets/css/styles.css`) + **one** Vanilla ES6 script (`/assets/js/main.js`, wrapped in an IIFE, `'use strict'`).
- **Never** introduce React, Next.js, Vue, Svelte, Vite, Webpack, Tailwind CLI, npm build scripts, or a `package.json` unless the user explicitly asks for it.
- No external JS libraries or CDNs. The only external request is Google Fonts (`Plus Jakarta Sans` + `Inter`).
- No external images for illustrations. All graphics are **inline `<svg>`**.

### 2.2 Clean folder routing
Every page lives at `<route>/index.html` so Cloudflare Pages serves extensionless URLs:

| Route | File |
|---|---|
| `/` | `/index.html` |
| `/services/web-development` | `/services/web-development/index.html` |
| `/services/ai-crm` | `/services/ai-crm/index.html` |
| `/hosting` | `/hosting/index.html` |
| `/work` | `/work/index.html` |
| `/about` | `/about/index.html` |
| `/contact` | `/contact/index.html` |

- All internal links and asset paths **must be root-relative**: `/about`, `/assets/css/styles.css`, `/contact?plan=Li-Three`.
- ❌ Never use `.html` in links (`/about.html`, `/about/index.html`).
- ❌ Never use relative paths (`./`, `../`, `assets/...`). Pages sit at different folder depths, so relative paths break.
- Adding a new page = create `<route>/index.html` **and** add it to `sitemap.xml`, the desktop nav / dropdown, the mobile drawer, and the footer on **all** pages.

### 2.3 Shared shell consistency
The shell is copy-pasted (no templating) into all 7 HTML files:
- `<header class="site-header">` → `<nav class="nav-shell glass-nav">` with the inline SVG logo (`.brand-svg`, `viewBox="0 0 184 28"`), the Services dropdown (`#services-dropdown-menu`), and the desktop CTA.
- The mobile drawer `#mobile-nav-drawer` (`[data-mobile-drawer]`) and its toggle `[data-mobile-toggle]`.
- `<footer class="site-footer">`.
- The legacy `<div class="ambient-mesh" aria-hidden="true">` background placeholder.

**Any change to the header, logo, dropdown, drawer, or footer must be applied identically to all 7 files in the same change.** When editing a page's body, only touch `<head>` (SEO / JSON-LD) and `<main class="site-main">`.

Nav links carry `data-route="<path>"`. `initActiveRoute()` uses them to set `.is-active` and `aria-current="page"`. Keep `data-route` on every nav, dropdown, and drawer link.

### 2.4 Unique inline SVG IDs
Every `<linearGradient>`, `<radialGradient>`, `<clipPath>`, `<mask>`, or `<filter>` inside an inline SVG needs an `id` that is **unique within its page**. Duplicate IDs make gradients render from the wrong definition.
- Convention: `<color>G-<page>-<slot>`, e.g. `tealG-home-s3`, `cyanG-aicrm-h1`, `greenG-host-h1`, or `<page>-sv<N>-g1` (e.g. `work-sv4-g1`).
- Page keys in use: `home`, `webdev`, `aicrm`, `host`, `work`, `about`.
- Before adding an SVG, search the page for the ID you plan to use.
- Decorative SVGs get `aria-hidden="true"` (on the SVG or its `.svg-illustration` wrapper).

### 2.5 SEO standards (every page)
- Exactly **one `<h1>`** per page.
- `<title>`, `<meta name="description">`, `<link rel="canonical" href="https://nexsorasolution.com/<route>">` (home uses a trailing `/`; other routes do not).
- Open Graph (`og:title`, `og:description`, `og:type`, `og:url`) and Twitter (`twitter:card`, `twitter:title`, `twitter:description`).
- JSON-LD in `<script type="application/ld+json">` must be **valid JSON** and **match the visible content**:
  - `FAQPage` Q&A text must match the on-page FAQ accordion word for word. If you edit an FAQ, update both.
  - `/hosting` `OfferCatalog` → `Product` → `Offer` prices must match `BUSINESS_SPECS.md` and the pricing cards and table.
- Update `sitemap.xml` when routes change.

### 2.6 Accessibility standards
- Interactive toggles keep their ARIA states in sync through JS: `aria-expanded` (dropdown, mobile toggle, FAQ triggers, AI widget toggle), `aria-hidden` (drawer, FAQ panels, AI panel), `aria-pressed` (work filter pills), `aria-current="page"` (active nav).
- Buttons are `<button type="button">`; navigation is `<a href>`.
- Keyboard support: Escape closes the dropdown, drawer, and menus; Arrow keys move through dropdown items.
- **Every animation must have a `@media (prefers-reduced-motion: reduce)` override**, and JS motion must check `matchMedia('(prefers-reduced-motion: reduce)')`.
- Animate only GPU-friendly properties: `transform`, `opacity`, `background-position`, `stroke-dashoffset`.

---

## 3. Working Conventions

### CSS
- `styles.css` is **append-only by section**: add new modular rules at the bottom under a `/* ===== Section Name ===== */` comment. Don't scatter edits through older sections unless you're fixing a bug there.
- Reuse the existing design system first (`.bento-grid`, `.glass-card`, `.glass-card-dark`, `.btn-primary`, `.btn-secondary`, `.eyebrow-badge`, `.section-header`, `.pill-tag`, and so on). See `ARCHITECTURE.md §3`.
- Use the CSS custom properties in `:root` (`var(--brand-teal)`, etc.) rather than raw hex values where a token exists.
- Mobile-first: base styles target mobile; enhance with `min-width` media queries.

### JavaScript
- Add new behavior as a named `initXxx()` function inside the IIFE in `main.js`, and register it in the single `DOMContentLoaded` handler.
- Every initializer must **no-op safely** when its DOM hooks are absent (`if (!el) return;`), because the same script runs on all 7 pages.
- Bind behavior through `data-*` attributes or IDs, not styling classes.
- Inject user input with `textContent`, not `innerHTML`.

### Copy & Brand Links
- No placeholder text (no "Lorem ipsum"). Write sharp, authoritative B2B/SME copy.
- **Never revert official contact or social links to placeholders** (`#`, bare `facebook.com`, or legacy emails). Always preserve `Connect@Nexsorasolution.com`, `https://Nexsorasolution.com`, Facebook (`https://www.facebook.com/share/1JRr4tGeYB/`), Instagram (`https://www.instagram.com/nexsorasolutions`), and LinkedIn (`https://www.linkedin.com/company/nexsora-solution/`) across footers, JSON-LD `sameAs` arrays, JS helpers, and the Cloudflare Worker.
- **Never invent prices, specs, plan names, or client metrics.** Use `BUSINESS_SPECS.md` only. Web, AI, and CRM projects are **quote-based**, so don't publish fixed prices for them.
- Prices: `Rs. 3,600 / yr` style in UI copy; numeric `"3600"` + `"PKR"` in JSON-LD.

### Lead flow & Edge-Proxied Backend API
- Browser JS in `/assets/js/main.js` calls same-origin `/api/contact` and `/api/chat` (`NEXSORA_API_CONFIG.baseUrl = ''`, with automatic `localFallbackUrl` only on `file://` or `localhost` without Wrangler). **Never hard-code any API key in frontend JS.**
- Cloudflare Pages Functions (`/functions/api/contact.js` and `/functions/api/chat.js`) read `context.env.NEXSORA_PUBLIC_API_KEY` from Cloudflare Pages Secrets and proxy `POST` requests to `https://nexsora-backend.vercel.app/api/contact` and `/api/chat` with `X-NEXSORA-KEY` and `X-Forwarded-For` (`CF-Connecting-IP`).
- Every conversion CTA points to `/contact`, optionally with a supported `?service=` or `?plan=` value (full list in `ARCHITECTURE.md §6`). Never invent a new query value without adding the matching `<option>` in `/contact/index.html` and an entry in `main.js` (`SERVICE_INFO` or `HOSTING_PLANS`).
- Never remove the honeypot field `website_url_hp`. Always HTML-escape untrusted server/LLM text first (`formatAiReply()` / `escapeHtml()`) before rendering HTML inside `#form-status` or `.ai-msg-bot`, and preserve the local keyword fallback (`getBotReply()`) so offline/network errors never break the chat UI.

---

## 4. Pre-Commit Checklist

- [ ] All 7 pages still have exactly one `<h1>`.
- [ ] No `href` contains `.html`, `./`, or `../`; assets load from `/assets/...`.
- [ ] Header, drawer, and footer are identical across all 7 files (if you touched them).
- [ ] No duplicate `id` attributes within any page (including SVG gradient IDs).
- [ ] Every JSON-LD block parses as valid JSON, and FAQ/price data matches the visible content.
- [ ] Any new animation has a `prefers-reduced-motion` override.
- [ ] Prices and specs match `BUSINESS_SPECS.md` exactly (pricing cards, comparison table, JSON-LD, `/contact` select, `HOSTING_PLANS` in `main.js`, and the AI widget reply).
- [ ] `/contact?plan=...` and `/contact?service=...` deep links still pre-select correctly.
- [ ] `sitemap.xml` reflects the current routes.

Quick validation (no server needed). Save this as a scratch `.py` file **outside the repo** and run it with `python <file>` from the repo root:

```python
import re, json, glob
pages = ['index.html'] + glob.glob('*/index.html') + glob.glob('services/*/index.html')
for p in pages:
    h = open(p, encoding='utf-8').read()
    ids = re.findall(r'\sid="([^"]+)"', h)
    issues = []
    if len(re.findall(r'<h1[\s>]', h)) != 1: issues.append('h1 count')
    if re.search(r'href="[^"]*\.html|href="\.\.?/', h): issues.append('bad link')
    dups = sorted({i for i in ids if ids.count(i) > 1})
    if dups: issues.append(f'duplicate ids {dups}')
    for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        try: json.loads(blk)
        except ValueError as e: issues.append(f'JSON-LD {e}')
    if h.count('<div') != h.count('</div>'): issues.append('div imbalance')
    print(p, 'OK' if not issues else issues)
```

> Windows PowerShell 5 doesn't support `&&`, and it mangles quotes in long `python -c` one-liners. Chain commands with `;` and prefer script files.
> The local sandbox can't bind ports, so validate with static Python checks instead of a dev server.
