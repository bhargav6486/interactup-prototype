# Tools & AI Disclosure Log

Running log of all tools, libraries, skills, and AI models used to design, build, verify, and deploy the InteractUp Nexus National Hackathon Round 1 entry.

| Category | Name | License / Tier | Purpose |
| :--- | :--- | :--- | :--- |
| **AI Assistant** | Gemini (via Antigravity IDE) | — | Site audit, architecture proposal, code generation, verification |
| **Framework** | Next.js 16.5.1 (App Router) + React 19.3.1 | MIT | Multi-page routing, static generation, API routes |
| **Language** | TypeScript 5 | Apache-2.0 | Type-safe data models and components |
| **Styling** | Tailwind CSS v4 | MIT | Utility-first styling with CSS custom property tokens |
| **Icons** | `lucide-react` | ISC | Accessible stroke icons (zero emojis) |
| **Motion** | `motion` (Framer Motion) | MIT | Stage-curtain text reveals & reduced-motion-safe layout transitions |
| **Hero Shaders** | `shaders` (`shaders/react` v5.0.1) | MIT | `Swirl`, `ChromaFlow`, `FlutedGlass`, `FilmGrain` interactive hero backdrop |
| **India Map Data** | Natural Earth 10m Admin-0 Countries (India POV: `ne_10m_admin_0_countries_ind`) + `d3-geo` (build-time only) | Public Domain / ISC | Build-time Mercator projection, polygon simplification, and hex-offset dot-matrix generation (`scripts/build-map-data.mjs`); zero runtime map library or network requests |
| **Fonts** | `Fraunces` & `Plus Jakarta Sans` (`next/font/google`) | SIL OFL 1.1 | Editorial display + clean UI body typography |
| **Contrast Audit** | `scripts/check-contrast.py` (Python stdlib) | — | Automated WCAG 2.1 AA/AAA verification of all 21 token pairs |
| **Design Audit** | Hallmark (`v2.0.0`) + `ponytail` skill | MIT | Anti-slop floor checks & minimal diff discipline |
| **Live Content Audit** | `curl` + Python extraction from `interactup.in` & `immersion.html` | — | Sourced verified 13 initiative descriptions, 10 Mind Games, 12 Delhi destinations, 4-day itinerary, and `₹3,000/day` Immersion baseline |
| **Hosting** | Vercel (Free Hobby Tier) | — | Early continuous deployment & preview URLs |
| **AI Assistant** | DeepSeek V4.1 Flash (OpenCode agent) | — | Part A (`/partners`) and Part B (`/launchpad`, `/governance`) rebuild: component architecture, typed data files, accessibility fixes, verification |
| **Agent Skills** | `get-shit-done`, `ponytail`, `ponytail-audit`, `ponytail-review` (adapted from Antigravity) | MIT | Phased plan → build → verify discipline, minimal-diff reviews, lazy-senior defaults |
| **Verification** | Headless Chrome + Chrome DevTools Protocol (Node script, no extra dependency) | — | 375/768/1440 screenshots, horizontal-overflow checks, reduced-motion emulation, keyboard checks, console-error capture |
| **Verification** | Lighthouse 12 (via `npx lighthouse`, headless Chrome) | Apache-2.0 | Before/after Performance + Accessibility scores, LCP, CLS and TBT for `/partners` and `/launchpad` |
