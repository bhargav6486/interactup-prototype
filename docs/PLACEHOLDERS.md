# Placeholders & Pending Confirmations

Every item below is either an illustrative placeholder or requires confirmation from the InteractUp team before final Round 1 submission.

| File | Location / Section | What Is Needed / Confirmation Required |
| :--- | :--- | :--- |
| `src/components/StreakSimulator.tsx` | `/practice` — Certificate Streak System (Illustrative simulator) | Level names beyond `Newcomer` (`Level 2`–`Level 5`) and the `3 wins` per level threshold are placeholders; confirm official level names and win thresholds with InteractUp. |
| `src/components/StreakSimulator.tsx` | `/practice` — Certificate Preview Card | Uses placeholder `"Your Name"` and example ID `"IU-XXXX-XXXX"`; live verification is not wired. |
| `src/data/matcher.ts` | `/practice` — Find Your Perfect Circle (`resolveCircleMatch`) | Primary Q2 → initiative mapping and Q1/Q2 "Also fits" recommendations were designed from the 13 initiatives; confirm exact mapping with InteractUp. |
| `src/data/campuses.ts` & `src/data/immersion.ts` | `/campuses` & `/campuses/immersion` — `₹3,000 / student / day` | Sourced from live `immersion.html`; confirm with InteractUp that `₹3,000 / student / day`, the `2 to 7 days` duration and the `20+ students` cohort minimum are still current and approved for public display. |
| `src/data/projects.ts` | `/partners` — Six tracks, status tags and hub chips | Track names, statuses ("Past live project" for Mystery/Fixed Asset/Stock Audit; "Pan-India track" for research, activation and collaborations) and the city list come from the live site. Confirm which hubs may be promoted publicly, and whether "Tier-2/3 hubs" should be replaced by named cities. |
| `src/data/partners.ts` | `/partners` — Trust strip, intro, ways to partner, steps, FAQ | Every line is the live site's own wording or its published brand facts. Confirm the "Registered national-level NGO" line and the six-track descriptions are still accurate before publishing. |
| `src/data/impact.ts` | `/partners` — Impact and brand legacy section | `IMPACT_ENTRIES` is empty, so the whole section stays hidden. Supply approved case studies / campaign results (title, date, description, optional photo) — do not publish invented statistics. |
| `src/data/announcements.ts` | `/launchpad` — Community Pulse announcements | Seeded from the three May 2026 posts. Slot counts and "book a slot" actions were removed as stale, and the Fluency post is filed as a community update instead of "Active slots" so it does not imply open seats. Confirm whether any batch is still open and whether a day-level date exists (only the month was published). |
| `src/data/events.ts` | `/launchpad` — Community Pulse events | `COMMUNITY_EVENTS` is empty, so the page shows a "no events published" state. Add confirmed events with real titles, dates and registration links when available. |
| `src/data/committee.ts` | `/launchpad` - National Core Committee rosters | Tenures and members are empty because the live site says rosters are under curation. Add confirmed names, roles, tenure ids and approved photos when the team is ready. |
| `src/data/governance.ts` | `/governance` - Board Share & 20-Year Profit Endowment card | Hidden behind `SHOW_ENDOWMENT_CARD = false` because it reads as an internal charter term. Confirm with InteractUp before showing it publicly. |
| `src/data/site.ts` / `src/data/home.ts` | Home - hero and impact stats (`6,000+`, `45+`, `13`, `100%`) | Figures come from the live site. Confirm they are current before publishing. |
| `src/data/hubs.ts` | `/` and `/campuses` - per-city activity bullets | City-specific claims were replaced with neutral live-project wording. Supply verified city-by-city activity bullets when ready. |
| `src/data/gallery.ts` | `GALLERY_ITEMS` (legacy gallery gate) | The home gallery now renders the illustrative manifest images instead of `GALLERY_ITEMS`. Keep this file for real photography; supply at least six consented photos to replace the illustrations. |
| `src/app/initiatives/page.tsx` | `/initiatives` - hero subline | Confirm wording on free/inclusive community access vs. priced institutional programmes such as the New Delhi Immersion. |
| `src/data/initiatives.ts` | `Mind Nutrients` and `Start-Up Group` CTAs | Confirm both Google Form URLs are still active and that the CTA mapping across all 13 initiatives is accurate. |
| `src/data/chapters.ts` | `CAMPUS_CHAPTERS` | Supply verified college names and cities for the 45+ campus chapters directory. |
| `src/data/events.ts` | `UPCOMING_EVENTS` | Supply verified upcoming event titles, ISO dates, city/online locations and RSVP links. |
| `src/components/CollaborateDrawer.tsx` | Confirmation step - "What happens next" | Replace `[Response time placeholder - to be confirmed by InteractUp]` with the official response-time SLA. |

## AI-generated images (illustrative)

Eleven slots currently use AI-generated illustrations. Each one carries an on-page "Illustrative visual" pill and the footer discloses the set site-wide. Every row below is the replacement checklist: **only replace an illustration with a real InteractUp photograph once the people in it have given written consent** (or are not identifiable), and record the consent with the file.

To replace one: update the entry in `src/data/images.manifest.json` (alt + caption), drop the real file in, and run `npm run images`. Set `illustrative` to `false` and the pill disappears everywhere without component changes.

| Image id | Slot | Replace with |
| :--- | :--- | :--- |
| `gallery-theatre` | Home → gallery tile 1 | Real Theatre Group rehearsal or stage moment (portrait crop). |
| `gallery-immersion` | Home → gallery tile 2 | Real campus immersion session or cohort moment (portrait crop). |
| `gallery-fluency` | Home → gallery tile 3 | Real Fluency / weekend session (portrait crop). |
| `gallery-connect` | Home → gallery tile 4 | Real Connect Circle meetup (portrait crop). |
| `gallery-committee` | Home → gallery tile 5 | Real National Core Committee discussion (portrait crop). |
| `gallery-activation` | Home → gallery tile 6 | Real campus activation or competition stall (portrait crop). |
| `campuses-teaser` | `/campuses` — flagship immersion teaser | Real New Delhi immersion cohort photo, landscape 16:10. |
| `immersion-hero` | `/campuses/immersion` — hero band | Real cohort photo at a Delhi campus entrance, 16:9, with the left third calm enough for the headline and buttons. |
| `immersion-workshops` | `/campuses/immersion` — 02 Workshops & Arenas | Real workshop / Spotlight Arena photo, 16:10. |
| `immersion-market` | `/campuses/immersion` — 03 Market Challenge | Real Delhi Market Challenge field photo, 16:10. |
| `immersion-evening` | `/campuses/immersion` — 04 Evenings & Celebration | Real evening showcase / Grand Finale photo, 16:10. |
| *(reserved, not placed)* | — | `assets-source/ai/Campus_Stories__Friendship_and_Performance.png` cell 0 (students walking on a tree-lined campus path) is intentionally unused. It is the first candidate if a future page needs a campus-life image; do not add it without a slot and a consent check. |

### Known issues in the current AI set

- **Recurring model.** The same young man (curly hair, dark shirt) is the main performer in `gallery-theatre`, `gallery-fluency`, `gallery-committee`, `immersion-workshops` and `immersion-evening`. The home mosaic separates the first three across different columns, and the immersion pair sit three sections apart, but it is still noticeable. Regenerate `gallery-committee` and `immersion-evening` with a different performer, then re-run `npm run images`.
- **Off-palette props.** `gallery-activation` includes blue market tents that do not belong to the Civic Stage palette. Crop tighter or regenerate if it reads as another brand.
- **Soft sources.** The files in `assets-source/ai/` are 1216×1294, 1536×1024 and two at 1672×941, and were re-encoded to JPEG in transit, so gallery cells are only ~365×615 natively. The 800w / 1600w exports rely on Real-ESRGAN ×4 reduced to a 2× base; replacing the sources with the original PNGs and re-running will sharpen every output. The fallback (no Real-ESRGAN) caps exports at 1.5× native and reports it.
- **Licence.** Confirm the generation tool's terms allow commercial and charitable web use before launch. The tool name and generation date are a marked line in `TOOLS_LOG.md`; fill it in.
- **No real people.** None of these images show real InteractUp participants or events. Do not caption them as real sessions, and do not add names, logos or event titles to them.
