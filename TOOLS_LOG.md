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
| **Hosting** | Vercel (Free Hobby Tier) | — | Early continuous deployment & preview URLs |
