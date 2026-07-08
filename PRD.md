# Product Requirements Document (PRD)
## Blackline Business Solutions — Corporate Landing Page

| Field | Detail |
|---|---|
| **Product** | Blackline Business Solutions — marketing / lead-capture landing page |
| **Document owner** | Sreejith R (sreejith.r2000@gmail.com) |
| **Version** | 1.0 (Draft) |
| **Date** | 2026-07-07 |
| **Status** | Approved for build-planning (PRD only; implementation deferred) |
| **Target market** | GCC / Middle East (primary) |
| **Domain** | blacklineme.com (already purchased) |
| **Enquiry inbox** | info@blacklineme.com |

---

## 1. Executive Summary

Blackline Business Solutions is a **diversified B2B company** operating across two divisions:

1. **Technology** — Enterprise IT Solutions, with a focus on **Cybersecurity**.
2. **Supplies** — **Construction Supplies** and **Industrial Supplies**.

This document specifies a **single-page, professional marketing website** whose primary purpose is to (a) establish Blackline as a **credible, trustworthy, diversified** enterprise and (b) **showcase the breadth of its services**, while driving a strong secondary action: **enquiries** from both **buyers** (clients) and **vendors** (suppliers).

The experience is **light, clean, and corporate**, built on the brand's warm **amber + charcoal** palette and **Proxima Nova** typography, with **subtle, professional scroll motion**. A **free, rule-based chatbot** guides visitors and hands off to a **pre-filled enquiry form** that delivers submissions to `info@blacklineme.com`.

---

## 2. Background & Problem Statement

Blackline currently has no web presence that communicates its diversified positioning. Prospective **buyers** cannot quickly understand the range of services, and prospective **vendors** have no clear channel to reach out. Because the offering spans very different domains (cybersecurity vs. physical supplies), the site must make the **"diversified but coherent"** story feel intentional and premium rather than scattered.

**Core problem:** There is no single, credible online destination that (1) legitimizes Blackline, (2) clearly presents its two divisions, and (3) converts interest into structured enquiries.

---

## 3. Goals, Non-Goals & Success Metrics

### 3.1 Primary Goals
1. **Establish brand credibility** — the site must look and feel like an established, professional GCC enterprise.
2. **Showcase service breadth** — communicate the diversified two-division portfolio clearly and attractively.

### 3.2 Secondary Goal
3. **Generate enquiries** — convert both buyers and vendors into structured leads delivered to `info@blacklineme.com`.

### 3.3 Non-Goals (v1)
- E-commerce / online ordering or pricing.
- Customer or vendor login / portal / accounts.
- Full product catalogs or inventory.
- A blog / news / content marketing engine.
- Live human chat or AI/LLM chatbot.
- Testimonials/customer feedback section (explicitly deferred — see §14).
- Arabic content (architecture will be RTL-ready; content is English-only in v1).

### 3.4 Success Metrics
| Metric | Target (first 90 days) |
|---|---|
| Enquiry form submissions | ≥ 15 qualified enquiries/month |
| Chatbot → enquiry handoff rate | ≥ 25% of chatbot sessions reach the form |
| Bounce rate | < 55% |
| Avg. scroll depth | ≥ 70% of visitors reach the "Divisions" section |
| Lighthouse Performance (mobile) | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Enquiry email deliverability | 100% of submissions received at info@blacklineme.com |

---

## 4. Target Users & Personas

The page serves **two equally-weighted** audiences. The enquiry form and chatbot must let each self-identify.

### Persona A — The Buyer (Client)
- **Who:** Procurement lead, IT/security manager, project engineer, or SME owner in the GCC.
- **Wants:** Quickly assess whether Blackline is legitimate and covers their need (cyber, construction, or industrial supplies), then enquire.
- **Fears:** Wasting time on an unserious or unclear vendor.
- **Success:** Understands the offering in < 60 seconds and submits an enquiry with their requirement.

### Persona B — The Vendor (Supplier)
- **Who:** A supplier/manufacturer/distributor wanting to sell to or partner with Blackline.
- **Wants:** A clear channel to introduce themselves and their catalog/capabilities.
- **Success:** Submits a vendor enquiry identifying themselves as a supplier.

---

## 5. Positioning & Tone

- **Positioning statement:** *"Blackline Business Solutions — a diversified partner across enterprise technology and essential supplies, trusted across the GCC."*
- **Tone:** Professional, confident, understated. Corporate and trustworthy — never salesy or flashy.
- **Voice:** Clear, concise, benefit-led. Region-aware (GCC B2B English).

---

## 6. Brand & Visual Identity

> Source of truth: `Logo Reference/1.pdf`. **Note:** the supplied asset is branded **"Blackbox Technologies."** Per stakeholder decision, v1 uses the **company name "Blackline Business Solutions"** paired with the existing **node "B" logomark**, palette, and typeface. Aligning the wordmark to "Blackline" is a tracked follow-up (see §15 Open Items).

### 6.1 Logo
- **Mark:** The geometric "B" formed by connected nodes/lines (a network-graph motif). This mark is reused as-is.
- **Wordmark:** Set the company name **"Blackline Business Solutions"** in Proxima Nova alongside/under the mark. Do **not** display the old "Blackbox Technologies" wordmark.
- **Usage discipline (per stakeholder):** Use the logo **sparingly and purposefully** — header (top-left), footer, and optionally the enquiry confirmation. **Do not** repeat it in every section or as decorative wallpaper.
- The node-network motif **may** be echoed subtly (very low-opacity line art) in the Technology division and section dividers as a brand-consistent texture.

### 6.2 Color Palette
| Role | Color | Hex | CMYK (from brand sheet) |
|---|---|---|---|
| Primary accent | Amber / Ochre gold | `#CE8A2C` | C20 M50 Y100 K0 |
| Primary dark / text | Charcoal | `#404041` | C0 M0 Y0 K90 |
| Surface / background | White | `#FFFFFF` | — |
| Neutral (supporting) | Light grey (derived) | `#F5F5F4` / `#E7E5E4` | — |
| Success / consent tick | Derived green (subtle) | `#3F7A57` | — |

- **Amber `#CE8A2C`** = calls-to-action, links, active nav underline, key numbers/icons, hover states.
- **Charcoal `#404041`** = headings and body text, footer background.
- **White + light grey** = section backgrounds (light corporate aesthetic).
- Maintain **WCAG AA** contrast: amber is used for accents/large text/buttons (with sufficient weight), not small grey-on-white body text.

### 6.3 Typography
- **Primary typeface:** **Proxima Nova** (Light, Regular, Bold) — matching the brand sheet.
- **Licensing note:** Proxima Nova is a commercial webfont (Adobe Fonts / Fontspring). If a license is unavailable at build time, use the closest **free fallback: "Montserrat"** (geometric sans, very similar), with a documented swap. Font stack: `"Proxima Nova", "Montserrat", system-ui, sans-serif`.
- **Type scale (desktop, rem):** H1 3.5 / H2 2.5 / H3 1.75 / H4 1.25 / Body 1.0 / Small 0.875. Fluid/responsive via `clamp()`.
- **Style:** Wide letter-spacing on eyebrow labels and the wordmark (echoing the logo's tracked caps), generous line-height (1.5–1.7 body).

---

## 7. Information Architecture (Single Page)

One continuously scrolling page with anchor-based navigation and smooth scroll. Section order:

1. **Header / Nav** (sticky) — logo (left); nav links: Home · Divisions · Why Us · About · Enquire (right); "Enquire" styled as amber button.
2. **Hero** — company name, positioning line, primary CTA (Enquire) + secondary (Explore divisions).
3. **Divisions Overview** — the two divisions at co-equal weight.
4. **Technology** (detail) — Enterprise IT & Cybersecurity.
5. **Supplies** (detail) — Construction Supplies + Industrial Supplies.
6. **Why Choose Us / Values** — diversification, reliability, quality, GCC reach.
7. **About Us** — brief company narrative + diversified strategy statement.
8. **Enquiry** — form (buyer/vendor aware) with consent checkbox.
9. **Footer** — logo, email (info@blacklineme.com), copyright, back-to-top, legal links.
- **Floating chatbot launcher** — persistent bottom-right bubble across all sections.

---

## 8. Functional Requirements — Section by Section

### 8.1 Header / Navigation
- Sticky, transparent-over-hero → solid white on scroll (subtle transition).
- Smooth-scroll anchor links; active-section highlight (amber underline).
- Mobile: hamburger → slide-in menu.
- "Enquire" CTA persists in nav.
- **Acceptance:** Clicking any nav link scrolls to the correct section with smooth easing; active state updates on scroll.

### 8.2 Hero
- **Content:** Wordmark/name, headline (positioning), one-line subhead, primary CTA "Enquire", secondary CTA "Explore our divisions".
- **Visual:** Clean, light background; a relevant, high-quality hero image or restrained node-line motif; ample whitespace.
- **Motion:** Gentle fade/rise on load (respect `prefers-reduced-motion`).
- **Acceptance:** Above-the-fold on desktop and mobile; CTAs functional; loads within performance budget.

### 8.3 Divisions Overview
- Two co-equal cards/panels: **Technology** and **Supplies**, each with icon, one-liner, and "Learn more" anchor.
- Communicates the diversified structure at a glance.

### 8.4 Technology (Enterprise IT & Cybersecurity)
- Short intro + 3–5 capability items (e.g., Cybersecurity, Network & Infrastructure, Managed IT, Cloud, Security Audits).
- Relevant imagery; subtle node motif permitted here.
- CTA: "Enquire about Technology" (pre-selects Technology division in form).

### 8.5 Supplies (Construction + Industrial)
- Two sub-groups within one section: **Construction Supplies** and **Industrial Supplies**, each with representative categories.
- Relevant imagery.
- CTA: "Enquire about Supplies" (pre-selects Supplies division in form).

### 8.6 Why Choose Us / Values
- 3–4 value pillars (e.g., **Diversified strength**, **Reliability & compliance**, **Quality assurance**, **Regional reach**).
- Icon + short copy each. Reinforces credibility (primary goal).

### 8.7 About Us
- 2–3 short paragraphs: who Blackline is, the diversified strategy rationale, GCC focus.
- Optional compact stats placeholders (years, sectors, regions) — realistic, editable.

### 8.8 Enquiry (see §10)

### 8.9 Footer
- Logo, `info@blacklineme.com` (mailto), copyright "© 2026 Blackline Business Solutions", back-to-top, links to Privacy Policy & Terms (see §13).

---

## 9. Chatbot Specification

**Type:** Free, **rule-based, button-driven** (no LLM, no external paid service, no API keys). Implemented as an in-app React component with a scripted decision tree.

### 9.1 Behavior
- Floating amber launcher bubble, bottom-right, on all sections.
- On open: friendly greeting + preset option buttons (no free-text required to progress).
- **Scripted flow (happy path):**
  1. *"Hi! What brings you to Blackline today?"* → **[I want to buy / hire services]**, **[I'm a supplier / vendor]**, **[Just exploring]**
  2. If buyer → *"Which area?"* → **[Technology (IT & Cybersecurity)]**, **[Supplies (Construction/Industrial)]**
  3. If vendor → *"What do you supply?"* → **[IT / Security]**, **[Construction]**, **[Industrial]**
  4. *"Great — let's get your details."* → **[Open enquiry form]**
- **Handoff:** Selecting "Open enquiry form" **scrolls to / opens the enquiry form pre-filled** with the collected context (role = buyer/vendor, division, sub-area). User completes remaining fields and submits.
- **Escape hatches:** "Talk to us" → jumps to enquiry; "Close" collapses bot; state persists during the session.
- **Accessibility:** Keyboard-navigable, focus-trapped when open, ARIA roles, respects reduced motion.

### 9.2 Non-Requirements
- No message persistence across sessions, no backend, no human agent, no natural-language understanding.

**Acceptance:** A user can reach the enquiry form from the chatbot in ≤ 3 clicks, and the form opens pre-filled with the chatbot's selections.

---

## 10. Enquiry Form Specification

### 10.1 Fields (Standard set + consent)
| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text | Yes | |
| Email | email | Yes | Validated format |
| Company | text | No | |
| Phone | tel | No | International format hint (+GCC) |
| I am a… | select | Yes | Buyer / Vendor (pre-filled by chatbot) |
| Division of interest | select | Yes | Technology / Supplies (pre-filled by chatbot) |
| Sub-area | select | No | Contextual (e.g., Cybersecurity, Construction) |
| Message | textarea | Yes | Requirement details |
| Consent | checkbox | Yes | "I agree to be contacted regarding my enquiry and to the Privacy Policy." |

### 10.2 Validation & UX
- Inline validation; disabled submit until required fields + consent are valid.
- Honeypot field + basic rate-limiting for spam.
- Loading state on submit; clear success and error states.
- On success: inline confirmation ("Thank you — we'll be in touch at [email].") and optional reset.

### 10.3 Delivery (free service)
- **Recommended: Web3Forms** (free tier, no backend, static-friendly) → routes submissions to **info@blacklineme.com**.
  - Alternative: Formspree or EmailJS free tier.
- Access key stored as an environment variable (`NEXT_PUBLIC_WEB3FORMS_KEY`), not hard-coded.
- Include a hidden subject line: "New Blackline enquiry — {Buyer/Vendor} — {Division}".
- **Acceptance:** A test submission arrives at info@blacklineme.com with all fields; failures show a retryable error and never silently drop.

---

## 11. UI / UX Style Preferences (Required)

### 11.1 Overall aesthetic
- **Light, clean, corporate**, trustworthy. Minimalist. Generous whitespace. Content-forward.
- White / light-grey section backgrounds; charcoal text; **amber used sparingly** for emphasis and CTAs.
- **Alternating section rhythm:** white ↔ very-light-grey to separate sections without heavy borders.

### 11.2 Layout
- Max content width ~1200–1280px, centered; comfortable gutters.
- Consistent vertical spacing scale (e.g., 8-pt system: 8/16/24/32/48/64/96).
- Card-based components with soft shadows and subtle rounded corners (~8–12px).
- Icons: thin/line style (consistent set, e.g., Lucide) tinted charcoal, amber on hover/active.

### 11.3 Imagery
- Relevant, professional stock photography per division (data-center/security for Technology; construction sites/materials and industrial equipment for Supplies).
- Consistent treatment (slight desaturation or warm overlay tying to the amber palette).
- Compressed/optimized (WebP/AVIF), lazy-loaded, with meaningful `alt` text.
- **Restraint:** photos support the message; the page is not photo-heavy.

### 11.4 Motion (subtle & professional)
- Fade-in / gentle rise reveals as sections enter viewport (IntersectionObserver, small offsets, ease-out).
- Smooth anchor scrolling; sticky-header state transition.
- Hover micro-interactions on cards/buttons.
- **Constraints:** No parallax overload, no autoplay video, no aggressive animation. **Fully honor `prefers-reduced-motion`** (disable non-essential motion).

### 11.5 Responsive design
- Mobile-first; breakpoints ~ 640 / 768 / 1024 / 1280.
- Nav collapses to hamburger; multi-column sections stack; touch targets ≥ 44px.
- Chatbot and form fully usable on mobile.

### 11.6 Accessibility (target WCAG 2.1 AA)
- Semantic HTML landmarks; logical heading order.
- Keyboard operable (nav, chatbot, form, back-to-top).
- Visible focus states (amber ring).
- AA contrast for text; `alt` text on images; labels on all inputs; ARIA where needed.

---

## 12. Technical Requirements

### 12.1 Stack
- **Framework:** Next.js (React) — App Router, TypeScript.
- **Styling:** Tailwind CSS (with brand tokens for `#CE8A2C`, `#404041`) or CSS Modules; brand colors and type scale defined centrally.
- **Animation:** Framer Motion or lightweight IntersectionObserver utilities (respecting reduced motion).
- **Icons:** Lucide (or similar line icon set).
- **Forms:** React Hook Form + Zod validation; Web3Forms for delivery.
- **Rendering:** Static/SSG (this is a static marketing page); can be static-exported.

### 12.2 Internationalization (Arabic-ready)
- Architect for i18n from the start (e.g., `next-intl` or Next.js i18n routing) with a single **English** locale in v1.
- Use **logical CSS properties** (`margin-inline`, `padding-inline`, `start/end`) and avoid hard-coded left/right so **RTL/Arabic** can be added later with minimal rework.
- Keep copy in a strings file, not inline, to ease future translation.

### 12.3 Hosting & Domain
- **Vercel** (free/hobby tier), connected to the **existing `blacklineme.com`** domain; automatic HTTPS; global CDN.
- Environment variables managed in Vercel project settings.

### 12.4 SEO & Meta
- Descriptive `<title>` and meta description; Open Graph + Twitter cards (logo/hero image).
- `sitemap.xml`, `robots.txt`, canonical URL.
- JSON-LD **Organization** schema (name, logo, email, area served: GCC).
- Semantic headings; descriptive link text.

### 12.5 Performance
- Lighthouse mobile ≥ 90; optimized images (next/image), font preloading, minimal JS.
- Lazy-load below-the-fold imagery and the chatbot component.

### 12.6 Analytics
- Privacy-friendly analytics (e.g., **Vercel Analytics** or Plausible free/self-host).
- Track key events: chatbot opened, chatbot→form handoff, form submit success/fail, division CTA clicks.

---

## 13. Privacy, Security & Compliance

- **Consent checkbox** required on the form (captured/timestamped via the form service).
- **Privacy Policy** and **Terms** pages/sections (simple, GCC-appropriate): what data is collected (name, email, phone, message), purpose (responding to enquiries), retention, and contact.
- No sensitive data stored client-side; no cookies beyond essential + analytics (with notice).
- Spam mitigation: honeypot + service-side rate limiting.
- HTTPS enforced (Vercel default).

---

## 14. Content Plan (Realistic Placeholder)

Copy and imagery will be **drafted as realistic, true-to-service placeholders** for stakeholder review and easy replacement. Draft direction:

- **Hero headline (draft):** *"Diversified strength. Delivered with precision."*
- **Hero subhead (draft):** *"Enterprise technology and essential supplies for businesses across the GCC — cybersecurity, construction, and industrial solutions under one trusted partner."*
- **Technology (draft):** Cybersecurity assessments & managed security, network & infrastructure, managed IT services, cloud enablement.
- **Supplies (draft):** Construction materials & site supplies; industrial equipment, MRO, and consumables.
- **Why Us pillars (draft):** Diversified capability · Reliability & compliance · Quality assurance · Regional reach.
- **About (draft):** Short narrative on Blackline's diversified strategy and GCC focus.
- All figures/stats are placeholders pending real data.

*(Note: Testimonials/customer feedback are intentionally excluded from v1 per stakeholder decision, despite the original brief — deferred to a later release when real quotes are available.)*

---

## 15. Out of Scope / Future Enhancements

- **Testimonials / customer feedback** section (v1.1) — original brief item, deferred.
- **Arabic (RTL) localization** — architecture ready; content later.
- Additional contact channels (phone, WhatsApp, address, LinkedIn) once available.
- Detailed per-service sub-pages / product catalogs.
- Vendor onboarding portal / buyer accounts.
- Blog / insights / case studies.
- CRM integration for leads (currently email delivery only).
- AI/LLM-powered chatbot upgrade.

### Open Items / Risks
| # | Item | Owner | Notes |
|---|---|---|---|
| 1 | **Wordmark mismatch** — logo asset says "Blackbox Technologies"; company is "Blackline Business Solutions" | Stakeholder | v1 reuses node mark + name text; align wordmark asset in follow-up |
| 2 | **Proxima Nova license** for web use | Stakeholder | If unavailable, fall back to Montserrat |
| 3 | Real testimonials, stats, and contact channels | Stakeholder | Needed to replace placeholders |
| 4 | Stock imagery licensing | Build | Use properly licensed/free-commercial sources |

---

## 16. Acceptance Criteria (v1 "Done")

1. Single scrolling page with all sections in §7, responsive across mobile/tablet/desktop.
2. Light, clean, corporate design using amber `#CE8A2C` + charcoal `#404041` and Proxima Nova (or documented fallback), with sparing logo use.
3. Subtle, professional scroll animations that respect `prefers-reduced-motion`.
4. Sticky nav with working smooth-scroll and active-section highlighting.
5. Two co-equal divisions (Technology, Supplies) presented with realistic placeholder copy + imagery.
6. Buyer/vendor-aware enquiry form with standard fields + required consent, delivering test submissions to `info@blacklineme.com`.
7. Free rule-based chatbot that reaches and **pre-fills** the enquiry form in ≤ 3 clicks.
8. i18n-ready (English locale live; RTL-safe styles).
9. Deployed on Vercel to `blacklineme.com` with HTTPS.
10. Lighthouse: Performance (mobile) ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

---

*End of PRD v1.0*
