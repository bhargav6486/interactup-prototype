# InteractUp Website — Detailed Specification (`interactup-web`)

> **Brand:** InteractUp — *Where Nervous Talkers Become National Leaders*  
> **Status:** Registered National-Level Youth NGO · 100% Free & Inclusive Community  
> **Scale:** 6,000+ active youth members · 45+ official campus chapters · 13 core initiatives

---

## 1. Tech Stack & Dependencies (`package.json`)

- **Framework:** Next.js `16.5.1` (App Router, TypeScript, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI:** React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + CSS custom properties
- **Animation:** `motion` (`motion/react` `^15.0.2`) with lazy-loaded `domMax` via `<LazyMotion strict>` + native CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`)
- **Hero WebGL Shader:** `shaders` (`shaders/react` `^5.0.1`: `Shader`, `Swirl`, `ChromaFlow`, `FlutedGlass`, `FilmGrain`)
- **Icons:** `lucide-react` (`^1.89.0`)
- **Geography:** Pre-built static India SVG paths (`src/data/indiaMapData.ts`; `d3-geo` used at build time only via `scripts/build-map-data.mjs`)

---

## 2. Design System — Civic Stage + Glassmorphism (`src/styles/tokens.css`, `src/app/globals.css`)

### Color Tokens
- **Surfaces:** `--bg-ivory: #FAF8F5`, `--bg-surface: #FFFFFF`, `--bg-stone: #F1EDE6`, `--bg-stage: #111827`
- **Ink:** `--ink-primary: #111827`, `--ink-secondary: #374151`, `--ink-muted: #4B5563`, `--ink-on-dark: #FAF8F5`, `--muted-on-dark: #D1D5DB`
- **Brand Accents:** `--accent-terracotta: #C2410C` (hover `#9A3412`), `--accent-forest: #0F5132`, `--accent-on-dark: #FB923C`
- **Borders & Layout:** `--border-subtle: #E5DFD5`, `--border-strong: #111827`, `--max-width: 76rem`

### Glassmorphism Tokens & Classes
- **Tokens:** `--glass-fill: rgb(255 255 255 / 0.55)`, `--glass-fill-strong: rgb(255 255 255 / 0.78)`, `--glass-fill-dark: rgb(17 24 39 / 0.82)`, `--glass-border: rgb(255 255 255 / 0.7)`, `--glass-edge: rgb(17 24 39 / 0.08)`, `--glass-shadow: 0 8px 32px rgb(17 24 39 / 0.08)`, `--glass-highlight: inset 0 1px 0 rgb(255 255 255 / 0.8)`
- **Fixed Background (`.glass-backdrop`):** Single fixed CSS layer with `--bg-ivory` + 4 soft radial gradients (terracotta, forest, warm amber).
- **Simulated Glass (`.glass`, `.glass-strong`, `.glass-dark`):** Translucency + highlight + hairline border with zero `backdrop-filter` for 60fps scrolling.
- **Real Blur (`.glass-blur`):** `backdrop-filter: blur(8px) saturate(140%)` on mobile and `blur(12px) saturate(140%)` on desktop (`-webkit-` prefixed), used only on `Navbar`, mobile nav sheet, and `CollaborateDrawer`. Falls back to `rgb(255 255 255 / 0.94)` when `backdrop-filter` is unsupported and solid surfaces under `prefers-reduced-transparency` / `prefers-contrast: more`.

### Typography (`src/app/layout.tsx`, `src/app/globals.css`)
- **Display (`Fraunces`):** Normal & italic weights `400–700`; fluid scales `.text-display-hero` (`clamp(3rem, 6.2vw, 5.75rem)`), `.text-display-section` (`clamp(2rem, 3.8vw, 3.25rem)`), `.text-display-card` (`clamp(1.25rem, 1.8vw, 1.5rem)`).
- **Body (`Plus Jakarta Sans`):** Weights `400–700`, `line-height: 1.6`, `tabular-nums` for metrics and indices.

---

## 3. Motion & Performance Architecture

- **Motion Tokens (`globals.css`):** `--motion-fast: 150ms`, `--motion-base: 250ms`, `--motion-slow: 500ms`, `--motion-ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--motion-distance: 12px` (mobile) / `24px` (desktop), `--motion-stagger: 60ms`.
- **Reusable Classes:** `.section-clip`, `.heading-mask`, `.text-rise`, `.card-rise`, `.stagger`, `.line-draw`, `.image-reveal`, `.press`, `.link-underline`, `.page-header-wipe`, `.scroll-progress-bar`, `.nav-scroll-shrink`.
- **Reduced Motion & Cross-Browser:** Scroll-driven rules wrapped in `@supports (animation-timeline: view())` / `scroll()` and `@media (prefers-reduced-motion: no-preference)`, with `1s` duration for Firefox.

---

## 4. Global Shell & Joining Flow

- **`SiteShell.tsx`:** Fixed `.glass-backdrop`, `ScrollProgressBar`, `LazyMotion` (`domMax`, `strict`), `MotionConfig` (`reducedMotion="user"`), `Skip to main content` link, `Navbar`, `Footer`, and persistent `CollaborateDrawer`.
- **`Navbar.tsx`:** Sticky `glass-blur` pill header with `BrandMark`, 6 nav links (`Home`, `Initiatives`, `Practice`, `Campuses`, `Partners`, `Launchpad`) with `aria-current="page"` and spring `layoutId="nav-sliding-pill"`, always-visible **"Join free"** primary CTA, and mobile bottom-sheet menu (`44px+` touch targets).
- **`Footer.tsx`:** `glass-dark` footer with `BrandMark`, NGO mission, WhatsApp (`+91 83838 48516`), LinkedIn, Instagram, `Explore` links, and `Governance & Access` (`/governance`, `/privacy`).
- **`CollaborateDrawer.tsx`:** `glass-blur` 2-step intake dialog (`Step 1 of 2`: Name, Email, Phone; `Step 2 of 2`: path-specific details, Age, conditional under-18 parental consent, Privacy Policy consent) with focus trapping, draft persistence, and `"What happens next"` confirmation.

---

## 5. Routes & Features

- **`/` (`src/app/page.tsx`):**
  1. **Hero:** Interactive `HeroShaderWrapper` (`Swirl`, `ChromaFlow`, `FlutedGlass`, `FilmGrain` deferred via `requestIdleCallback` and paused offscreen/tab-hidden), `MaskTextReveal` H1, `"Join free"` + `"Try practice"` CTAs.
  2. **Key Numbers:** `6,000+`, `45+`, `13`, `100%` (`CountUpMetric`).
  3. **Choose Your Path (`AudienceRouter.tsx`):** 3-path switcher (*Students & Founders*, *Colleges & Chapters*, *Companies & Brands*).
  4. **Featured Initiatives (`FeaturedInitiativesSection.tsx`):** 6 featured initiatives linking to `/initiatives/[slug]`, `"Find my circle"`, and `"View all 13"`.
  5. **Find Your College (`CollegeSearchSection.tsx`):** Instant search over `src/data/chapters.ts` with empty state and `"Start a chapter"` CTA pre-filling the college name.
  6. **Upcoming Events (`UpcomingEventsSection.tsx`):** Reads `src/data/events.ts`, filters past events, renders empty state when unpopulated.
  7. **Manifesto, Chapters Map & Photo Archive:** `ScrollManifesto`, lazy-loaded `HubMap`, and `GalleryArchiveMosaic` inside `glass` frames.
  8. **Closing `"Join free"` (`ClosingJoinSection.tsx`).**
- **`/initiatives` & `/initiatives/[slug]`:** Filterable 13-initiative explorer + static-generated detail pages (`generateStaticParams`).
- **`/practice`:** `ImpromptuChallenge` (IST daily topic, 30s SVG timer, `localStorage` streak, Canvas PNG download), `CircleMatcher` (`#circle-matcher`), `StreakSimulator`, `LinkedInPostStudio`.
- **`/campuses` & `/partners`:** Chapter benefits / live project verticals, 4-step `ProcessTimeline` with scroll-driven progress bar, `PartnerScopeEstimator`.
- **`/launchpad`, `/governance`, `/privacy`:** Venture/community showcase, NCC Charter + sticky contents, Privacy & youth safety policy.
- **`/not-found`, `/error`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`:** Custom error/404 pages, SEO metadata, NGO JSON-LD schema, and security headers (`next.config.ts`).
- **`/api/submit`:** `POST` endpoint with per-IP rate limiting (`429`), honeypot check, name/email/phone/age/consent validation (`400`), and strict `503` if `FORM_WEBHOOK_URL` is unset.

---

## 6. Local Commands

```powershell
cd interactup-prototype
npm install
npm run lint
npm run build
npm run start
```
