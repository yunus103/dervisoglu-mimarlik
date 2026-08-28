<div align="right">
  <img src="https://img.shields.io/badge/English_EN-2563EB?style=for-the-badge" alt="English" />
  <a href="./README.tr.md">
    <img src="https://img.shields.io/badge/Türkçe_TR-374151?style=for-the-badge" alt="Türkçe" />
  </a>
</div>

# Dervişoğlu Mimarlık — Architectural Platform & Headless CMS

A high-performance, production-grade enterprise web application and headless content platform engineered for **Dervişoğlu Mimarlık**, a premier architectural design, urban transformation, and project consultancy practice based in Istanbul.

Built with **Next.js 16 (App Router)**, **Sanity CMS v3**, **Tailwind CSS v4**, and **TypeScript**, the platform delivers an editorial-grade digital identity, real-time architectural project showcases, an automated preliminary feasibility inquiry system, and instant tag-based Incremental Static Regeneration (ISR).

---

## 🏛️ System Architecture & Tech Stack

The application is architected around a server-first Next.js paradigm, decoupling content editing from client rendering while guaranteeing sub-second page loads and zero layout shifts.

| Layer | Technology | Version / Spec | Purpose & Implementation Details |
| :--- | :--- | :--- | :--- |
| **Core Framework** | Next.js | `16.1.7` (App Router) | Server Components (RSC), Client Boundary isolation, Streaming SSR |
| **Runtime & UI** | React | `19.2.3` | Modern concurrency, server-side data streaming, hooks |
| **Headless CMS** | Sanity CMS | `v3 (v5.16.0)` | Structured content modeling, embedded Studio at `/studio`, localized desk structure |
| **Type Safety** | TypeScript | `5.x` | Strict type validation across queries, components, and schemas; zero-`any` policy |
| **Environment Engine**| `@t3-oss/env-nextjs` + Zod | `v0.13.10` / `v4.3.6` | Runtime & build-time environment variable parsing and validation |
| **Styling & Design** | Tailwind CSS | `v4` | Modern `@theme` CSS token system, typography plugin, atomic design tokens |
| **Motion & Micro-UX** | Framer Motion | `v12.37.0` | Fluid accordion height animations, modal reveals, layout transitions |
| **Data Fetching & ISR**| Next.js Cache & `@sanity/webhook`| Tag-based Cache | Tagged GROQ queries, cryptographic HMAC-SHA256 signature verification |
| **Structured SEO** | Custom Schema Pipeline | Schema.org / JSON-LD | Automated `Organization`, `WebSite`, `Article`, `Service`, `CreativeWork`, `FAQPage` |
| **Email Pipeline** | Nodemailer | `v8.0.2` | Transactional email delivery, client auto-responder, rate-limited endpoint |
| **Media Delivery** | Sanity CDN + `<SanityImage>` | Custom Image Loader | Hotspot/crop preservation, LQIP blur placeholders, zero Vercel quota burn |

---

## 💎 Core Modules & Functional Capabilities

### 1. Preliminary Feasibility & Lead Acquisition Engine (`QuickQuoteModal`)
- **Interactive Scope Estimation**: Allows property owners, plot investors, and contractors to submit zoning queries, plot/parcel information, building status (new build, urban transformation, renovation), and approximate land area.
- **Conversion-Optimized Modal UX**: Accessible modal with background scroll lock, keyboard navigation (`Escape`), and multi-state feedback (idle, loading, success, error).
- **Automated Dual-Dispatch Notification**: Dispatches an instant formatted architectural inquiry email to the studio team while sending a branded confirmation to the client.

### 2. Architectural Portfolio & Project Showcase (`/projeler`, `/projeler/[slug]`)
- **Rich Project Metadata**: Displays key architectural parameters including project location, completion year, total construction area ($m^2$), category, and project scope.
- **Interactive Visual Gallery**: Integrated responsive lightbox module loaded dynamically on user interaction to preserve initial page bundle size.
- **Related Projects Engine**: Dynamic querying of complementary architectural projects based on category classification.

### 3. Services Hub & Urban Transformation Consulting (`/hizmetler`, `/hizmetler/[slug]`)
- **Categorized Service Taxonomy**: Architecture design, building licenses and permits, structural engineering coordination, urban renewal consulting, and interior architectural services.
- **Rich Portable Text Content**: Structured typographic rendering with bespoke callouts, process milestones, and responsive architectural imagery.

### 4. Transparent 6-Step Architectural Process Flow (`/surec`)
- **End-to-End Workflow Transparency**: Guides clients through the comprehensive project lifecycle:
  1. *Discovery & Needs Analysis (Keşif ve İhtiyaç Analizi)*
  2. *Zoning & Permit Investigation (İmar ve Ruhsat Araştırması)*
  3. *Concept & Architectural Design (Konsept ve Mimari Tasarım)*
  4. *Permit & Application Projects (Ruhsat ve Uygulama Projeleri)*
  5. *Construction & Manufacturing Supervision (Şantiye ve İmalat Takibi)*
  6. *Delivery & Occupancy Permit (Teslim ve İskan)*
- **Interactive FAQ Accordion**: Fully accessible accordion built with pure CSS/Framer Motion height animations to ensure $100\%$ DOM indexability for search engine spiders.

### 5. Editorial Engine & Insights Hub (`/blog`, `/blog/[slug]`)
- **Category Filter System**: Client-side category switching synchronized with URL search params (`/blog?category=slug`) without page reloads.
- **Dynamic Reading Metrics**: Formatted publication dates, category attribution, and automated `Article` structured data injection.

### 6. Zero-Layout-Shift Splash Curtain (`SplashScreen`)
- **Instant Brand Experience**: Minimalist splash curtain executed via a blocking inline script on `<html data-splash="active">` before DOM parsing.
- **Session-Aware Re-entry**: Stored in `sessionStorage` to run only once per session and suppressed automatically when reduced-motion preferences or repeat visits are detected.

---

## 🔀 Routing & CMS Architecture

```
Public Traffic              API Endpoints               Headless Studio
     │                            │                            │
     ▼                            ▼                            ▼
src/app/(site)/              src/app/api/               src/app/studio/
 ├── / (Home)                 ├── /contact (Nodemailer)   └── [[...tool]]
 ├── /hakkimizda (About)      └── /revalidate (Webhook)        (Sanity Studio v3)
 ├── /hizmetler (Services)
 ├── /projeler (Projects)
 ├── /surec (Process)
 ├── /blog (Insights)
 └── /iletisim (Contact)
```

- **Route Group Segregation**: The `(site)` route group encapsulates public client pages with shared layouts, headers, and footers, isolating them cleanly from the embedded studio route (`/studio/[[...tool]]`).
- **Desk Structure Singletons**: Global settings (`siteSettings`, `navigation`) and dedicated landing pages (`homePage`, `aboutPage`, `servicesPage`, etc.) are managed as distinct singletons, preventing duplicate page creation.
- **Collection Documents**: Reusable entities (`project`, `service`, `blogPost`, `blogCategory`, `faq`) utilize automatic slugification with Turkish character normalization.

---

## ⚡ Caching, ISR & Instant Content Revalidation

The platform implements an automated, on-demand revalidation workflow powered by Sanity Webhooks and Next.js Tagged Cache:

```mermaid
sequenceDiagram
    autonumber
    actor Editor as Sanity Studio Editor
    participant Sanity as Sanity CDN / Webhook
    participant Route as /api/revalidate
    participant Cache as Next.js Tagged Cache

    Editor->>Sanity: Publishes / Updates Document
    Sanity->>Route: POST Webhook Payload with HMAC Signature
    Route->>Route: Verify Signature (HMAC-SHA256)
    Route->>Route: Evaluate Changed Fields & Operation
    Route->>Cache: revalidateTag("project:detail:slug")
    Route->>Cache: revalidateTag("project:list")
    Route->>Cache: revalidateTag("sitemap")
    Cache-->>Route: Invalidation Acknowledged
    Route-->>Sanity: 200 OK (revalidated: true)
```

### Granular Tag Invalidation Mapping
| Document Type | Operation / Trigger | Invalidation Tags Triggered |
| :--- | :--- | :--- |
| **`project`** | Update / Create / Delete | `project:detail:[slug]`, `project:list`, `home:featured`, `sitemap` |
| **`service`** | Update / Create / Delete | `service:detail:[slug]`, `service:list`, `home:featured`, `sitemap` |
| **`blogPost`** | Update / Create / Delete | `blog:detail:[slug]`, `blog:list`, `blog:related:[categoryId]`, `home:featured`, `sitemap` |
| **`siteSettings` / `navigation`** | Any Modification | `layout` |
| **`homePage` / `aboutPage` / `surecPage`** | Any Modification | `home`, `about`, `surec`, `sitemap` |

---

## 🎯 Search Engine Optimization (SEO) & Structured Data

1. **Dynamic Metadata Builder (`buildMetadata`)**:
   - Generates page-specific titles with fallback hierarchy: `[Page Title] | [Studio Name]` and `[Studio Name] | [Tagline]`.
   - Automated canonical path calculation with edge-case protection against protocol or trailing slash anomalies.
   - Dynamic OpenGraph and Twitter card generation with CDN-optimized $1200\times630\text{px}$ aspect ratios.
2. **Schema.org Structured Data Injection (`JsonLd`)**:
   - `Organization` & `WebSite`: Injected globally via root layout with address, geo-data, and social profiles.
   - `Service` & `CreativeWork`: Embedded in service and project detail pages.
   - `Article`: Embedded in blog posts with author, publisher, and image object specifications.
   - `BreadcrumbList`: Dynamic path hierarchy injected on all inner routes.
   - `FAQPage`: Injected with question/answer pairs on process and service views.
3. **Dynamic Sitemap (`sitemap.ts`) & Robots**:
   - Automatically gathers all published projects, services, and blog articles while respecting individual `noIndex` settings.
   - Edge CDN cached for 24 hours (`revalidate = 86400`) and invalidated on inventory shifts.

---

## 🛡️ Security & Engineering Standards

- **Zero-`any` TypeScript Policy**: Strict interface mapping across Sanity GROQ responses, component props, and API handlers.
- **Type-Safe Environment Variables**: All server and client variables validated at startup via `@t3-oss/env-nextjs` and `zod`.
- **API Endpoint Defense**:
  - **In-Memory IP Rate Limiting**: Sliding window rate-limiting ($5\text{ requests} / 10\text{ minutes} / \text{IP}$) on contact and quote forms.
  - **Honeypot Anti-Spam Trap**: Hidden form fields to intercept automated bot submissions without requiring friction-heavy CAPTCHAs.
  - **Payload Size Capping & Content-Type Enforcement**: Rejection of requests exceeding $50\text{KB}$ or lacking `application/json`.
  - **HTML Output Sanitization**: XSS escape filters applied to all dynamic user inputs before composing email templates.
- **Image Optimization & Core Web Vitals**: Custom `<SanityImage>` utilizes Sanity CDN format conversion (`auto=format`) and sizing, passing LQIP blur placeholders to eliminate Cumulative Layout Shift (CLS).
- **SEO-Friendly DOM Preservation**: Accordion components retain answer text in the DOM at all times rather than unmounting conditionally, ensuring uninterrupted crawling by search engine indexers.

---

## 📂 Project Directory Structure

```
dervisoglu-mimarlik/
├── src/
│   ├── app/
│   │   ├── (site)/                       # Public customer-facing routes
│   │   │   ├── blog/                     # Blog listing & [slug] article views
│   │   │   ├── hakkimizda/               # About the studio & ethos
│   │   │   ├── hizmetler/                # Services catalog & [slug] details
│   │   │   ├── iletisim/                 # Contact page & map integration
│   │   │   ├── projeler/                 # Portfolio showcase & [slug] details
│   │   │   ├── surec/                    # 6-step workflow & FAQ page
│   │   │   ├── layout.tsx                # Public site shell (Header, Footer, Splash)
│   │   │   └── page.tsx                  # Home landing page
│   │   ├── api/
│   │   │   ├── contact/route.ts          # Contact & quote form mail handler
│   │   │   └── revalidate/route.ts       # Sanity webhook ISR handler
│   │   ├── studio/[[...tool]]/           # Embedded Sanity Studio CMS
│   │   ├── globals.css                   # Tailwind v4 theme tokens & styles
│   │   ├── layout.tsx                    # Root layout with fonts & global JSON-LD
│   │   ├── not-found.tsx                 # Custom 404 page
│   │   ├── robots.ts                     # Search engine crawl directives
│   │   └── sitemap.ts                    # Dynamic sitemap generator
│   ├── components/
│   │   ├── blog/                         # BlogFilter & article cards
│   │   ├── forms/                        # ContactForm & QuickQuoteModal
│   │   ├── home/                         # Landing page modular sections
│   │   ├── layout/                       # Header, Footer, Splash, WhatsAppButton
│   │   ├── seo/                          # JsonLd helper & Schema generators
│   │   └── ui/                           # SanityImage, RichText, FAQ, Lightbox, etc.
│   ├── lib/
│   │   ├── env.ts                        # Type-safe environment validation
│   │   ├── home-fallback.ts              # Fallback datasets for zero-downtime render
│   │   ├── seo.ts                        # buildMetadata & SEO helpers
│   │   ├── services.ts                   # Service utility definitions
│   │   ├── social-icons.ts               # Brand icon mappings
│   │   └── utils.ts                      # cn(), getSiteUrl(), formatDate()
│   ├── sanity/
│   │   ├── components/                   # Custom studio input components
│   │   ├── lib/                          # Sanity client, image builder, GROQ queries
│   │   ├── plugins/                      # Singleton desk plugin
│   │   ├── schemaTypes/                  # Document, singleton & object schemas
│   │   └── structure.ts                  # Sanity Studio navigation hierarchy
│   └── types/
│       └── index.ts                      # Centralized TypeScript definitions
├── .gitignore                            # Comprehensive environment & build ignore rules
├── package.json                          # Project dependencies & scripts
└── tsconfig.json                         # Strict TypeScript configuration
```

---

## 📄 License & Attribution

Developed for **Dervişoğlu Mimarlık**. All rights reserved. Private commercial project.
