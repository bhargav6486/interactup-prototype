/**
 * Placeholders & Unverified Items Log
 *
 * Track any content or assets that need confirmation or real data from the InteractUp team.
 */

# InteractUp Placeholders & Content Verification

| File | Location | What Is Needed |
|---|---|---|
| `src/data/site.ts` / `src/data/home.ts` | Hero & Impact stats (`6,000+`, `45+`, `13`, `100%`) | Confirm with the InteractUp team that these figures from the live site are current. |
| `src/data/campuses.ts` | `NEW_DELHI_IMMERSION` (`2 to 7 days`, `20+ students`, `Starting Rs 3,000 per student per day`) | Confirm current duration, minimum cohort size, and per-day pricing for the New Delhi Immersion Program. |
| `src/data/hubs.ts` | Per-city `activities` bullets (`delhi-ncr`, `mumbai`, `bengaluru`, `pune`, `kolkata`, `overview`) | Replaced unverified city-specific claims and stale meetup references with neutral live-project track wording. Supply verified city-by-city activity bullets when ready. |
| `src/data/gallery.ts` | `GALLERY_ITEMS` | Fewer than 6 verified event photos exist (`0` currently). Supply at least 6 real photos (`src`, `alt`, `category`, `caption`, `width`, `height`) to enable the public gallery grid. |
| `src/app/initiatives/page.tsx` | Hero subline | Confirm wording on free/inclusive community access vs. priced institutional programs (e.g., New Delhi Immersion). |
| `src/data/initiatives.ts` | `Mind Nutrients` (`https://forms.gle/HPDf9FKAobU9k91t7`) & `Start-Up Group` (`https://forms.gle/HYiU5XBBmQqhFTzx6`) | Confirm both Google Form URLs are still active and that the CTA mapping across all 13 initiatives is accurate. |
| `src/data/chapters.ts` | `CAMPUS_CHAPTERS` | Supply verified college names and cities for the 45+ campus chapters directory. |
| `src/data/events.ts` | `UPCOMING_EVENTS` | Supply verified upcoming event titles, ISO dates, city/online locations, and RSVP links. |
| `src/components/CollaborateDrawer.tsx` | Confirmation `"What happens next"` | Replace `[Response time placeholder — to be confirmed by InteractUp]` with the official response-time SLA. |
