# BUSINESS_SPECS.md — Single Source of Truth for NEXSORA Services, Pricing & Copy

> **Authoritative.** Any price, plan spec, service name, or contact detail on the site must match this file exactly.
> Never invent new tiers, prices, discounts, client names, or metrics. If the business changes an offer, update this file **first**, then sync every location listed in [§6](#6-where-each-fact-lives-sync-map).

---

## 1. Company Facts

| Fact | Value |
|---|---|
| Brand name | **NEXSORA** |
| Official Website | `https://Nexsorasolution.com` (display: `Nexsorasolution.com` or `https://Nexsorasolution.com`; normalized lowercase `https://nexsorasolution.com` in canonical/sitemap/robots) |
| Official Email (public + lead inbox) | `Connect@Nexsorasolution.com` (`mailto:Connect@Nexsorasolution.com`) |
| Transactional sender (Worker) | `NEXSORA Lead Engine <noreply@nexsorasolution.com>` |
| Facebook | `https://www.facebook.com/share/1JRr4tGeYB/` |
| Instagram | `https://www.instagram.com/nexsorasolutions` |
| LinkedIn | `https://www.linkedin.com/company/nexsora-solution/` |
| Location | Karachi, Pakistan |
| Market | Pakistan (PK) and global clients |
| Response promise | Reply within **4 business hours** |
| Free consultation | **Free 20-minute** strategy / architecture call |
| Footer status line | `99.9% Edge Network Uptime` |
| Positioning | One accountable engineering team for web, AI automation, CRM, and hosting, replacing fragmented freelancers and vendors |

---

## 2. Core Service Pillars

### Pillar 1 — Web Development (`/services/web-development`)
Three engineering tracks:

| Track | Scope | `/contact` deep link |
|---|---|---|
| **Custom Websites & Web Apps** | Sub-second static edge sites, client portals, REST/GraphQL API integrations | `?service=custom-web` |
| **WordPress & WooCommerce** | Lightweight custom themes, security hardening, Core Web Vitals optimization | `?service=wordpress` |
| **Shopify E-Commerce** | Custom Liquid sections, local and global payment gateways, checkout conversion optimization | `?service=shopify` |

General web inquiry: `?service=web-development`.

**Three starter anchor packages.** These are quote-based, with **no published fixed prices**:

| Package | Label / Audience | Deliverables | Deep link |
|---|---|---|---|
| **LaunchPad Site** | "For Startups & Professionals": fast, credible market presence | Up to 5 custom-designed pages · Mobile-responsive UI & clean typography · Contact & WhatsApp lead capture · On-page SEO & SSL deployment | `?service=launchpad-web` |
| **Growth Business Platform** | "Most Requested": for scaling B2B & service teams | Custom WordPress or multi-page web platform · CMS blog & case-study manager · CRM form & pipeline integration · Speed & JSON-LD schema optimization | `?service=business-web` |
| **E-Commerce Commerce Pro** | "Shopify or WooCommerce": built for online retail revenue | Full online store setup & theme polish · Product catalog & variant architecture · Payment gateway & shipping integration · Abandoned-cart & order workflows | `?service=ecommerce-web` |

Delivery process (4 phases): **Discovery & Sitemap → UI/UX Prototyping → Agile Build & QA → Launch & Managed Care.**
Payment gateways referenced in copy: local PK (JazzCash, Easypaisa, PayFast, Safepay, bank checkout APIs) plus international (Stripe, PayPal, and others).
Cross-sell tip on the page: pair a web build with **Li-Two (Rs. 6,600/yr)** or **Li-Three (Rs. 10,800/yr)** for a free `.com`, free SSL, and weekly backups.

### Pillar 2 — AI & Automation (`/services/ai-crm`)

| Offering | Scope | Deep link |
|---|---|---|
| **24/7 AI Sales & Support Chatbots** | Web & WhatsApp agents trained on your catalogs, documentation, and SOPs; synced to your CRM | `?service=ai-automation` |
| **Business Workflow Automation** | Instant lead routing, follow-ups, API syncing | `?service=ai-automation` |
| **Custom AI Agents & Internal Copilots** | Bespoke agents and copilots for internal teams | `?service=ai-automation` |
| **AI Automation & CRM Architecture Audit** | 20-minute review of lead response, AI workflows, and CRM pipelines | `?service=ai-crm` |

### Pillar 3 — Custom CRM Solutions (`/services/ai-crm`)

| Platform | Positioning (as used in site copy and AI widget) | Deep link |
|---|---|---|
| **HubSpot CRM** | Best for inbound sales: pipelines, custom properties, chatbot lead sync, clean migration | `?service=hubspot-crm` |
| **Zoho CRM / Zoho One** | Top SME value: Deluge workflow automation, quote/invoice pipelines, multi-branch reporting | `?service=zoho-crm` |
| **Salesforce** | Complex enterprise pipelines: Sales & Service Cloud objects, Flow automation, permissions, ERP/API integrations | `?service=salesforce-crm` |
| **Microsoft Dynamics 365** | Microsoft 365 / ERP stacks: Power Automate flows, Microsoft 365 sync, Power BI | `?service=dynamics-365` |

Platform-agnostic selection consulting: `?service=crm-consulting`.

### Pillar 4 — Managed Linux Web Hosting (`/hosting`)
See §3. Bundle option: **Website Build + Linux Hosting Bundle** (`?service=web-hosting-bundle`), a full website build with managed hosting, free DNS setup, and SSL.

---

## 3. Linux Hosting Matrix (PKR, billed annually)

| Plan | Price | Disk | Bandwidth (monthly) | Email Accounts | MySQL DBs | Subdomains | FTP | SSL | Free `.com` (1st yr) | Badge |
|---|---|---|---|---|---|---|---|---|---|---|
| **Li-One** | **Rs. 3,600 / yr** | 1 GB | 10 GB | 25 | 2 | 2 | 2 | ✓ | ✗ No free domain | — |
| **Li-Two** | **Rs. 6,600 / yr** | 3 GB | 30 GB | 50 | 4 | 4 | 4 | ✓ | ✓ | "Best Starter Value" |
| **Li-Three** | **Rs. 10,800 / yr** | 5 GB | 50 GB | 100 | 8 | 8 | 8 | ✓ | ✓ | **"Most Popular"** |
| **Li-Four** | **Rs. 12,000 / yr** | 10 GB | 100 GB | 200 | 15 | 15 | 15 | ✓ | ✓ | — |
| **Li-Five** | **Rs. 15,000 / yr** | Unlimited | Unlimited | Unlimited | **20** (not unlimited) | Unlimited | Unlimited | ✓ | ✓ | "Unlimited Scale" |

**Universal inclusions (all 5 plans):** Free SSL Certificate · Softaculous 1-Click Script Installer · Courtesy Weekly Site Backups.

Plan subtitles used on the pricing cards:
- Li-One: "Ideal for personal sites & starter landing pages"
- Li-Two: "Lowest entry tier with a Free .com domain"
- Li-Three: "Balanced power for business sites & WordPress"
- Li-Four: "High-capacity hosting for multi-site teams"
- Li-Five: "Maximum resources for high-traffic operations"

### Common hallucination traps (do NOT do these)
- ❌ Li-Five does **not** have unlimited MySQL. It has **20 MySQL databases**.
- ❌ Li-One does **not** include a free domain.
- ❌ There's no monthly pricing, no USD hosting pricing, no "Li-Six", no discounts, and no money-back guarantee.
- ❌ Plan keys are case-sensitive in URLs and code: `Li-One`, `Li-Two`, `Li-Three`, `Li-Four`, `Li-Five`.
- ❌ Backups are "courtesy weekly" backups. Don't call them daily or guaranteed.

---

## 4. Budget Ranges (`/contact` → `#inquiry-budget`)

| Option value |
|---|
| `Hosting Plan Only (Rs. 3,600 – Rs. 15,000/yr)` |
| `Starter Project ($300 – $800 / PKR Equivalent)` |
| `Growth Project ($800 – $2,500 / PKR Equivalent)` |
| `Enterprise AI / CRM ($2,500+ / PKR Equivalent)` |
| `Need Consultation First` |

These are indicative budget brackets for lead qualification, **not** published package prices.

---

## 5. Portfolio / Case Studies (`/work`)
Six case studies. Filter categories: `web-shopify`, `ai-automation`, `crm`.

| Client (as shown) | Industry | Project | Categories |
|---|---|---|---|
| UrbanCart PK | Retail E-Commerce | High-Velocity Shopify Storefront & Checkout Optimization | `web-shopify` |
| CloudScale Advisory | B2B Consulting | 24/7 AI WhatsApp & Web Lead Qualifier Synced with HubSpot | `ai-automation crm` |
| Meridian Logistics | Supply Chain | Enterprise Corporate Portal & Customer Tracking Hub (WordPress on Li-Four) | `web-shopify` |
| Apex FinServ Group | Financial Services | Multi-Department Salesforce & Power Automate Architecture (120,000+ records migrated) | `crm` |
| Verve Hospitality & Resorts | Travel | Direct Booking Web Platform + 24/7 AI Concierge Agent | `web-shopify ai-automation` |
| Medico Diagnostics Network | Healthcare | Zoho CRM Unification & Automated Patient Follow-Up Workflows | `crm ai-automation` |

Don't add new clients or change result metrics without explicit user-supplied data.

---

## 6. Where Each Fact Lives (Sync Map)

When you change a hosting price or spec, update **all** of these:

1. `/hosting/index.html`: pricing cards (`.pricing-card`), comparison table (`.comparison-table`), FAQ text, and the JSON-LD `OfferCatalog` (`Product.offers.price`).
2. `/contact/index.html`: `<select id="hosting-plan">` option labels and the `#inquiry-budget` hosting range.
3. `/assets/js/main.js`: `HOSTING_PLANS` (summary card) and the `getBotReply()` hosting answer in the AI widget.
4. `/index.html`: home hosting spotlight / mini cards, the "Launch Ready Hosting" tile (`Rs. 3,600/yr`), the service card, and FAQ / JSON-LD.
5. `/services/web-development/index.html`: hosting tip strip (Li-Two / Li-Three prices).
6. `/work/index.html` and `/about/index.html`: any inline hosting mentions.
7. This file.

When you change a service offering, update the `/contact` `<select id="inquiry-service">` option, `SERVICE_INFO` in `main.js`, the relevant service page, and any `FAQPage` / `Service` JSON-LD.
