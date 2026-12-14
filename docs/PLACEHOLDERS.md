# Placeholders & Pending Confirmations

Every item below is either an illustrative placeholder or requires confirmation from the InteractUp team before final Round 1 submission.

| File | Location / Section | What Is Needed / Confirmation Required |
| :--- | :--- | :--- |
| `src/components/StreakSimulator.tsx` | `/practice` — Certificate Streak System (Illustrative simulator) | Level names beyond `Newcomer` (`Level 2`–`Level 5`) and the `3 wins` per level threshold are placeholders; confirm official level names and win thresholds with InteractUp. |
| `src/components/StreakSimulator.tsx` | `/practice` — Certificate Preview Card | Uses placeholder `"Your Name"` and example ID `"IU-XXXX-XXXX"`; live verification is not wired. |
| `src/data/matcher.ts` | `/practice` — Find Your Perfect Circle (`resolveCircleMatch`) | Primary Q2 → initiative mapping and Q1/Q2 "Also fits" recommendations were designed from the 13 initiatives; confirm exact mapping with InteractUp. |
| `src/app/campuses/page.tsx` | `/campuses` — Flagship Immersion Teaser (`PhotoSlot`) | Supply real New Delhi University Immersion Program cohort photograph (`src` prop). |
| `src/app/campuses/immersion/page.tsx` | `/campuses/immersion` — Hero (`PhotoSlot`) | Supply real New Delhi Immersion hero photograph (`src` prop). |
| `src/app/campuses/immersion/page.tsx` | `/campuses/immersion` — 02 Workshops & Arenas (`PhotoSlot`) | Supply real workshop / Spotlight Arena photograph (`src` prop). |
| `src/app/campuses/immersion/page.tsx` | `/campuses/immersion` — 03 Market Challenge (`PhotoSlot`) | Supply real Delhi Market Challenge field photograph (`src` prop). |
| `src/app/campuses/immersion/page.tsx` | `/campuses/immersion` — 04 Evenings & Celebration (`PhotoSlot`) | Supply real evening showcase / Grand Finale photograph (`src` prop). |
| `src/data/campuses.ts` & `src/data/immersion.ts` | `/campuses` & `/campuses/immersion` — `₹3,000 / student / day` | Sourced from live `immersion.html`; confirm with InteractUp that `₹3,000 / student / day` is still current and approved for public display. |
| `src/data/projects.ts` | `/partners` — Six tracks, status tags and hub chips | Track names, statuses ("Past live project" for Mystery/Fixed Asset/Stock Audit; "Pan-India track" for research, activation and collaborations) and the city list come from the live site. Confirm which hubs may be promoted publicly, and whether "Tier-2/3 hubs" should be replaced by named cities. |
| `src/data/partners.ts` | `/partners` — Trust strip, intro, ways to partner, steps, FAQ | Every line is the live site's own wording or its published brand facts. Confirm the "Registered national-level NGO" line and the six-track descriptions are still accurate before publishing. |
| `src/data/impact.ts` | `/partners` — Impact and brand legacy section | `IMPACT_ENTRIES` is empty, so the whole section stays hidden. Supply approved case studies / campaign results (title, date, description, optional photo) — do not publish invented statistics. |
| `src/data/announcements.ts` | `/launchpad` — Community Pulse announcements | Seeded from the three May 2026 posts. Slot counts and "book a slot" actions were removed as stale, and the Fluency post is filed as a community update instead of "Active slots" so it does not imply open seats. Confirm whether any batch is still open and whether a day-level date exists (only the month was published). |
| `src/data/events.ts` | `/launchpad` — Community Pulse events | `COMMUNITY_EVENTS` is empty, so the page shows a "no events published" state. Add confirmed events with real titles, dates and registration links when available. |
| `src/data/committee.ts` | `/launchpad` — National Core Committee rosters | Tenures and members are empty because the live site says rosters are under curation. Add confirmed names, roles, tenure ids and approved photos when the team is ready. |
| `src/data/governance.ts` | `/governance` — Board Share & 20-Year Profit Endowment card | Hidden behind `SHOW_ENDOWMENT_CARD = false` because it reads as an internal charter term. Confirm with InteractUp before showing it publicly. |
