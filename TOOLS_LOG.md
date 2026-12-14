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
| **AI Image Generation** | `[FILL IN: generation tool + model, e.g. Gemini 3.1 Pro / Midjourney v7 / DALL·E 3]` | — | Four illustrative source images, generated `[FILL IN: date]`, for the home gallery, `/campuses` and `/campuses/immersion`. No real people, logos or events are depicted |
| **Image Pipeline** | `sharp` 0.35.6 (libvips) | Apache-2.0 | Ivory-gutter detection, anchored 4:5 / 16:10 / 16:9 crops, Lanczos resampling, WebP q78–82 encoding (q82 default, lower only when a size budget needs it; the 1200w hero uses a Mitchell downsample at q80) and the `docs/image-preview.png` contact sheet (`scripts/build-images.mjs`, `npm run images`) |
| **Upscaling** | Real-ESRGAN ncnn-vulkan `realesrgan-x4plus` (v0.2.5.0, downloaded once into `.cache/`, git-ignored) | BSD-3-Clause | ×4 upscale per crop, reduced to a 2× native base before export (total scale ≤ 2.5× native); plain Lanczos fallback with a 1.5× cap when the tool is unavailable |
| **AI Image Disclosure** | Footer line, site-wide | — | "Images on this site are AI-generated illustrations until real event photography is available." Originals stay in `assets-source/ai/`; no watermark or C2PA metadata was removed |
