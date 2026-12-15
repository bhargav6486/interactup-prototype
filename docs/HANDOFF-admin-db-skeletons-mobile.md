# Handoff — Admin login, content database, skeleton loading, mobile hero glow

**Audience:** the coding agent (and the teammate driving it) on the other machine.
**Repo:** `bhargav6486/interactup-prototype` · branch target `main` (this is the deploy branch).
**Status of this document:** every task below is unimplemented. Nothing in this guide has been coded yet.

Read `AGENTS.md` first. This is a Next.js 16 project (`next@16.5.1`, App Router, `cacheComponents: true`, PPR) — APIs differ from older Next. Before writing route or loading files, read the bundled docs:

- `node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md`
- `node_modules/next/dist/docs/app/api-reference/functions/cacheLife.md`
- `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md`
- `node_modules/next/dist/docs/app/getting-started/deploying.md`

---

## 0. Rules the agent must follow

1. **Never commit secrets.** `.env*` is git-ignored (only `.env.example` is tracked). Admin credentials go into the Vercel dashboard, not into code, not into `.env.example`, not into a commit message.
2. **Never add a `skills/` or `.opencode/` directory to this repo.** Skills live outside the repo on the maintainer's machine. If a skill is installed on your machine, use it locally; do not copy it in.
3. **Do not force-push `main`** and do not rewrite existing commits.
4. Work on a branch, one commit per task, open a PR. Details in §7.
5. Keep existing behaviour: public pages must still render with seed data if the database is down or unconfigured, and `npm run build` must stay green.
6. `npm run build` is the only build you need to run more than once per task. Do not run repeated Lighthouse/Chrome sweeps.

**Skills:** the original machine had these installed globally (outside the repo): `get-shit-done` (plan → small verified phases → atomic commits), `ponytail` (smallest change that fully works), `ponytail-review` (review the diff). If your agent has them, load `get-shit-done` + `ponytail`. If not, follow the same discipline manually: plan, one phase at a time, typecheck after each, commit after each, no opportunistic refactors.

---

## 1. Current state (what the teammate is walking into)

| Area | State |
|---|---|
| `/admin` login | Returns **503 `Admin sign-in is not configured.`** on Vercel |
| Admin content writes | JSON file store in `.data/admin/*.json` — **ephemeral on Vercel** |
| Loading UI | **No `loading.tsx` anywhere**; 3 Suspense boundaries; admin fallback is the text "Checking your session…" |
| Hero effect | WebGL `ChromaFlow` follows the pointer on desktop, **not mounted below 768px** |
| Security pass | Done and uncommitted/committed separately: CSP+HSTS headers, origin checks, JSON-LD escaping, `/api/submit` hardening |

### Why login fails — and why it is *not* the database

`getAdminConfig()` in `src/lib/admin/auth.ts` returns `null` unless **all** of these exist in the runtime environment:

```
ADMIN_ID
ADMIN_PASSWORD_HASH   (or ADMIN_PASSWORD)
ADMIN_SESSION_SECRET  (32+ chars)
```

`POST /api/admin/login` answers `503 Admin sign-in is not configured.` when it gets `null`. The login code never touches storage. Adding a database will **not** fix login — the env vars will.

Separately, content writes **do** need a database on Vercel: `src/lib/admin/store.ts` writes to `.data/admin/<collection>.json` on the local filesystem. On Vercel that filesystem is read-only except `/tmp`, and `/tmp` is per-instance and ephemeral, so admin edits disappear on the next deployment/instance recycle.

---

## 2. Task 1 — Fix admin login on Vercel (≈15 min, no code)

### 2.1 Generate the two values

The provided credentials are `vit-admin-0823` / `vit@0823`. The supplied helper (`npm run hash:admin`) **rejects passwords shorter than 12 characters**, so use this one-off instead. Run it locally, in the repo:

```bash
node -e "const {randomBytes,scryptSync}=require('node:crypto');const salt=randomBytes(16);const hash=scryptSync(process.argv[1],salt,64);console.log('scrypt$'+salt.toString('hex')+'$'+hash.toString('hex'))" "vit@0823"
```

It prints one line like `scrypt$<32 hex chars>$<128 hex chars>`. That is `ADMIN_PASSWORD_HASH`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

That is `ADMIN_SESSION_SECRET` (64 hex chars).

> **Security note to pass on:** `vit@0823` is 8 characters. It is acceptable for a hackathon demo, not for a public admin console. If the maintainer agrees, use a longer password and keep `vit-admin-0823` as the ID only. Also rotate both values if they were ever pasted into a public channel.

### 2.2 Set them in Vercel

Vercel → Project → **Settings → Environment Variables**. Add these for **Production and Preview**:

| Name | Value |
|---|---|
| `ADMIN_ID` | `vit-admin-0823` |
| `ADMIN_PASSWORD_HASH` | the `scrypt$…$…` line |
| `ADMIN_SESSION_SECRET` | the 64-char hex string |

Paste the hash **exactly as printed** — no quoting, no `\$` escaping. The `\$` escaping mentioned in `.env.example` only applies when the value lives in a local `.env` file (Next expands `$name` there); the Vercel dashboard does not.

### 2.3 Redeploy

Environment variable changes only apply to **new** deployments: Deployments → latest → **Redeploy**. Skipping this is the #1 reason it still says "not configured".

### 2.4 Verify

- `/admin` shows the sign-in form, not the orange "Admin sign-in is not configured" box.
- Wrong password → `401 Invalid credentials.`
- Correct credentials → session cookie `interactup_admin_session` (HttpOnly, Secure, SameSite=Strict) and the console renders.
- The 6th wrong attempt inside 15 minutes → `429` with `Retry-After`.

### 2.5 Document it

Append the three variable names to `.env.example` (names only, empty values) if they are not already obvious, and note in `README.md` that they are required for `/admin`.

**Acceptance:** a fresh browser can sign in to `/admin` on the deployed URL.

---

## 3. Task 2 — Small database for admin content (≈2–3 h)

### 3.1 Recommendation: Upstash Redis over its REST API (Vercel Marketplace)

Why this and not Postgres: the store is five small JSON documents (one per collection), the schema is already validated in code, and Upstash works from serverless with plain `fetch` — **no new dependency, no connection pool, no migration**. Postgres/Neon is a fine alternative later; the interface below does not change.

### 3.2 Set it up

1. Vercel → **Storage** (or Marketplace) → **Upstash Redis** → create a database → connect it to the project for Production + Preview.
2. Vercel injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`. If the integration uses Upstash's own names instead, accept `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` too.
3. Redeploy.

### 3.3 What to change — `src/lib/admin/store.ts` only

Do **not** touch the HTTP routes, `http.ts`, `validation.ts`, `registry.ts`, `types.ts`, or `revalidate.ts`. Everything routes through `store.ts`.

Keep the existing `StoredFile` envelope and all existing validation. Replace only the byte I/O with three small helpers, selected at runtime:

```ts
// --- new: backend selection -------------------------------------------------
const KV_PREFIX = "interactup:content:v1";

function kvConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

function kvKey(collection: CollectionName): string {
  return `${KV_PREFIX}:${collection}`;
}

async function kvCommand(command: (string | number)[]): Promise<unknown> {
  const config = kvConfig();
  if (!config) throw new Error("KV is not configured.");
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV request failed with ${res.status}.`);
  const payload = (await res.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}
```

Then refactor the three I/O points into backend-agnostic `readRaw` / `writeRaw` / `removeRaw`:

```ts
async function readRaw(collection: CollectionName): Promise<string | null> {
  if (kvConfig()) {
    const value = await kvCommand(["GET", kvKey(collection)]);
    return typeof value === "string" ? value : null;
  }
  try {
    return await fs.readFile(collectionFilePath(collection), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function writeRaw(collection: CollectionName, text: string): Promise<void> {
  if (kvConfig()) {
    await kvCommand(["SET", kvKey(collection), text]);
    return;
  }
  // keep the existing mkdir + temp file + rename logic here
}

async function removeRaw(collection: CollectionName): Promise<void> {
  if (kvConfig()) {
    await kvCommand(["DEL", kvKey(collection)]);
    return;
  }
  await fs.rm(collectionFilePath(collection), { force: true });
}
```

Usage:

- `readStoredFile()` — replace `fs.readFile(...)` with `const raw = await readRaw(collection)`; keep the existing JSON parse, `asAdminRecord`, version/collection checks, `validateStoredItems()`, and `sanitizeAudit()` **exactly as they are**. Those checks are the reason the public site never renders unvalidated data.
- `writeStoredFile()` — keep the file backend's atomic temp+rename; for KV write `JSON.stringify(data, null, 2)`.
- `resetCollection()` — `await removeRaw(collection)`.
- `getDataDir()` — only reached by the file backend now. Leave the `public/` guard in place.
- `withCollectionLock()` — keeps local writes serialised. Add a comment that cross-instance races are not prevented; there is a single admin user, so read-modify-write is acceptable. Do not build optimistic locking.

**Error behaviour is unchanged on purpose:** admin reads use `strict: true` and surface a `storeErrorResponse`; public reads (`getSnapshot` with `strict: false`) fall back to seed data and log. Keep that split.

### 3.4 Latency note for `src/proxy.ts`

`proxy.ts` calls `getItems("initiatives")` on every `/initiatives/:slug` request to decide the 404. That was a local file read; now it is a network hop. Add a tiny module-level cache **inside `store.ts`** and expose it only for this path:

```ts
// 30-second memo for repeated reads (proxy hits this on every initiative page).
const memo = new Map<string, { at: number; value: unknown }>();
export async function getItemsCached<T>(collection: CollectionName, ttlMs = 30_000): Promise<T[]> {
  const hit = memo.get(collection);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T[];
  const items = await getItems<T>(collection);
  memo.set(collection, { at: Date.now(), value: items });
  return items;
}
```

Then use `getItemsCached` in `src/proxy.ts` only. Leave `src/lib/content.ts` untouched — it already uses `"use cache"` + `cacheTag`, and `revalidateCollection` invalidates it after every write. Invalidate the memo too: clear `memo.delete(collection)` inside `writeRaw`/`removeRaw` so a fresh edit is visible immediately.

### 3.5 `.env.example` + README

Add:

```
# Admin content database (Vercel Marketplace → Upstash Redis).
# Optional in local dev: without these the JSON file store in /.data is used.
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

### 3.6 Verify

- Local, no KV vars → everything works exactly as today via `.data/admin/*.json`.
- Local with KV vars → `GET /api/admin/content/faq` returns the same payload shape; edit a record, restart the server, the edit survives.
- Deployed: sign in, edit an FAQ answer → it appears on `/`; **redeploy**, then check again — the edit must still be there. That last step is the whole point of this task.
- Import (≤1 MB) and reset still work; invalid records are still rejected with `400` + `fieldErrors`.
- `npm run build` passes; `/`, `/initiatives`, `/initiatives/<slug>`, `/campuses`, `/partners`, `/practice`, `/launchpad` all return 200.

**Acceptance:** an admin edit survives a Vercel redeploy, and the public site still falls back to seed data when KV is unavailable.

---

## 4. Task 3 — Skeleton loading skin (≈2 h)

### 4.1 What "done" looks like

No spinner, no blank flash, no layout shift: each slow route paints a grey approximation of its real layout at the correct heights.

### 4.2 Shared primitives — `src/components/Skeleton.tsx`

```tsx
import React from "react";

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />;
}

export function SkeletonText({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={`h-3.5 ${index === lines - 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
  );
}
```

Add the shimmer to `src/app/globals.css` (CSS only — no JS timers):

```css
.skeleton {
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--bg-stone) 70%, transparent);
  background-image: linear-gradient(
    100deg,
    transparent 20%,
    color-mix(in oklab, var(--bg-ivory) 80%, transparent) 50%,
    transparent 80%
  );
  background-size: 220% 100%;
  animation: skeleton-sheen 1.4s ease-in-out infinite;
}

@keyframes skeleton-sheen {
  from { background-position: 180% 0; }
  to   { background-position: -80% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton { animation: none; background-image: none; }
}
```

Use the project's existing tokens (`--bg-stone`, `--bg-ivory`, `--bg-surface`). Check `src/styles/tokens.css` for the exact names before writing.

### 4.3 Route skeletons

Create these files. Each one must reproduce the real page's top-of-page rhythm: `PageHeader` block (title + description), then the actual grid/card count. Wrap the page in `aria-busy="true"` and keep it `role="status"`-free (decorative), plus one visually hidden "Loading…" line for screen readers.

| File | Shape to imitate |
|---|---|
| `src/app/(site)/loading.tsx` | generic: page header + text/card grid |
| `src/app/(site)/initiatives/loading.tsx` | header + filter pill row + 13-card grid |
| `src/app/(site)/campuses/loading.tsx` | header + timeline rows |
| `src/app/(site)/practice/loading.tsx` | header + 4 tool cards (Impromptu, Circle, Streak, LinkedIn) |
| `src/app/(site)/partners/loading.tsx` | header + 3-step row + FAQ list |
| `src/app/(site)/launchpad/loading.tsx` | header + event cards |
| `src/app/admin/loading.tsx` | console chrome: collection tabs + table header + 6 skeleton rows |

`/admin` sits **outside** the `(site)` group, so it needs its own file. Its `page.tsx` already streams behind `<Suspense>`; replace the `AdminPageFallback` wordmark with the same skeleton so the flash is consistent. Keep the `await io()` + `getAdminSession()` logic untouched.

### 4.4 Image skeletons (CSS only)

`src/components/PhotoSlot.tsx` and `src/components/GalleryArchiveMosaic.tsx` render plain `<img>` inside a fixed-aspect box. Add the shimmer **behind** the image; when the image decodes it covers the shimmer, so no JS state is needed:

```tsx
<div className={`relative w-full ${finalAspect} skeleton overflow-hidden`}>
  <img ... className="relative h-full w-full object-cover" />
```

Do the same in `GalleryArchiveMosaic`'s `PhotoTileCard`. Do **not** add `"use client"` to `PhotoSlot` — it is used by server components and the CSS approach avoids shipping JS.

### 4.5 Verify

- `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Dev server, throttled network (Chrome DevTools → Slow 4G): navigate to each route — skeleton appears, no jump when content lands (CLS stays 0).
- `prefers-reduced-motion: reduce` → no shimmer animation.
- Screen reader: page announces a loading status once, not 20 decorative divs.

**Acceptance:** every listed route shows a layout-shaped skeleton on a slow connection; CLS does not regress.

---

## 5. Task 4 — Mobile hero pointer glow (≈1–2 h)

### 5.1 What the effect actually is

`src/components/HeroShaderBackground.tsx` renders `ChromaFlow` from the `shaders` npm package, which tracks the real pointer and drags an orange/terracotta band toward it. `HeroShaderWrapper.tsx` only mounts it when:

```ts
!prefers-reduced-motion && min-width: 768px && hardwareConcurrency > 4
```

So on phones the hero is the static CSS gradient (`.hero-static-backdrop`) and there is no pointer response at all. **Do not enable the WebGL shader on phones** — desktop home already measures a 4.7 s LCP from it, while mobile home is 1.1 s. Replacing that with WebGL would wreck the one good number.

### 5.2 Do this instead — a CSS glow that follows the finger

New client component `src/components/HeroPointerGlow.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";

/**
 * Touch/mobile counterpart to the desktop ChromaFlow shader: an orange radial
 * glow that follows the finger, with a slow idle drift when untouched.
 * Desktop keeps the WebGL shader, so this is hidden from `md` upward.
 */
export function HeroPointerGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let idleTimer: number | undefined;

    const place = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--glow-x", `${x}%`);
        el.style.setProperty("--glow-y", `${y}%`);
        el.dataset.active = "true";
      });
    };

    const onPointerMove = (event: PointerEvent) => place(event.clientX, event.clientY);
    const onPointerDown = (event: PointerEvent) => {
      place(event.clientX, event.clientY);
      window.clearTimeout(idleTimer);
    };
    const onPointerUp = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (el) el.dataset.active = "false";
      }, 1200);
    };

    // Listen on the hero section, not the window: no work while the user scrolls elsewhere.
    const host = el.parentElement ?? el;
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerdown", onPointerDown, { passive: true });
    host.addEventListener("pointerup", onPointerUp, { passive: true });
    host.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-active="false"
      className="hero-pointer-glow pointer-events-none absolute inset-0 z-0 md:hidden"
    />
  );
}
```

CSS in `src/app/globals.css`:

```css
.hero-pointer-glow {
  --glow-x: 30%;
  --glow-y: 40%;
  opacity: 0.55;
  background:
    radial-gradient(
      42vmax 42vmax at var(--glow-x) var(--glow-y),
      rgb(194 65 12 / 0.22) 0%,
      rgb(251 146 60 / 0.1) 38%,
      transparent 70%
    );
  transition: opacity 400ms ease;
}

.hero-pointer-glow[data-active="false"] {
  opacity: 0.35;
  animation: hero-glow-drift 14s ease-in-out infinite alternate;
}

@keyframes hero-glow-drift {
  from { --glow-x: 22%; --glow-y: 34%; }
  to   { --glow-x: 68%; --glow-y: 58%; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-pointer-glow { animation: none; }
}
```

> `@keyframes` animating custom properties only works reliably in Chromium/Safari 16.4+; Firefox will simply hold the first frame. That is an acceptable degradation for a decorative layer. If you want cross-browser drift, animate `transform: translate3d()` on an inner wrapper instead.

### 5.3 Wire it in

In `src/app/(site)/page.tsx`, inside the hero `<section>` (it is already `relative overflow-x-clip`), render it **after** `<HeroShaderWrapper />` and **before** the `z-10` content div:

```tsx
<HeroShaderWrapper />
<HeroPointerGlow />
```

Desktop is unaffected (`md:hidden`), and the glow paints below the text (`z-0` vs `z-10`).

### 5.4 Guardrails

- No new dependency, no `motion` import, no scroll listeners.
- `requestAnimationFrame`-throttle; passive listeners; listeners attached to the hero section, removed on unmount.
- No `touch-action` overrides — vertical scrolling must stay untouched.
- Opacity capped around 0.22 so body text keeps its contrast in both themes. Check `--accent-terracotta` in `src/styles/tokens.css`; the RGB above is the light-theme value.

### 5.5 Verify

- Phone emulation (Chrome DevTools → Pixel 7, and a real phone if available): dragging a finger across the hero moves the orange glow, and it fades out ~1 s after release.
- Scrolling the page is not blocked and stays smooth (no jank, no `preventDefault` warnings).
- Desktop ≥768px: the WebGL shader is unchanged and no CSS glow is visible.
- `prefers-reduced-motion: reduce`: glow is static, no drift.
- `npx tsc --noEmit && npm run lint && npm run build`.

**Acceptance:** on a phone, moving a finger over the hero produces the same orange follow-the-pointer feel as desktop, with no measurable LCP regression on mobile.

---

## 6. Verification matrix (run before the PR)

| Check | Command / action | Expected |
|---|---|---|
| Types | `npx tsc --noEmit` | no output |
| Lint | `npm run lint` | 0 errors, 0 warnings |
| Build | `npm run build` | all routes compile |
| Public routes | `/`, `/initiatives`, `/campuses`, `/campuses/immersion`, `/partners`, `/launchpad`, `/practice`, `/governance` | 200 |
| Admin gate | `/admin` logged out | login form |
| Admin login | correct creds on the deployed URL | console loads |
| Admin persistence | edit → redeploy → reload | edit still present |
| Seed fallback | unset the KV vars, restart | site renders from seed data |
| Security headers | `curl -I https://<deploy>/` | CSP, HSTS, `X-Frame-Options: DENY`, no `X-Powered-By` |
| Mobile glow | DevTools device mode | glow follows drag, scroll smooth |
| Skeletons | DevTools Slow 4G | skeleton per route, no jump |
| Reduced motion | OS setting or DevTools emulation | no shimmer, no drift |

---

## 7. Git workflow

```bash
git switch -c feat/admin-db-skeletons-mobile-glow
```

One commit per task, conventional messages:

1. `chore(admin): document required Vercel env vars` (or skip if §2.5 is already covered)
2. `feat(admin): store content over Upstash Redis with local file fallback`
3. `feat(ui): add route, image and admin skeleton loading states`
4. `feat(home): touch-following hero glow for mobile`

Then:

```bash
git push -u origin feat/admin-db-skeletons-mobile-glow
```

Open a PR into `main` (do not merge it yourself unless asked). PR body: what changed, the env vars the reviewer must set, how it was verified, and a screenshot/GIF of the mobile glow and one skeleton.

**Never commit:** `.env.local`, anything under `.data/`, `smooth-motion-implementation-prompt.md`, `node_modules`, `.next`, `*.tsbuildinfo`, any `skills/` folder.

Check before pushing:

```bash
git status --short
git diff --stat main...HEAD
```

---

## 8. Out of scope (do not touch)

- The legal/compliance pass (address, grievance officer, About/Contact/Pricing pages) — deferred.
- The general "screen rendering" pass (mobile hero height, font swap, pill overflow) — deferred.
- Visual restyling, animation rewrites, dependency upgrades.
- Enabling the WebGL shader on mobile.
- The duplicate `(02)` eyebrow on the home page (`AudienceRouter` and `ScrollManifesto` both render `02`) — noted, not part of this work.

---

## 9. Rollback

- Task 1: revert = remove the env vars and redeploy. No code involved.
- Task 2: unset `KV_REST_API_*` and redeploy → the file store takes over again. Data written while KV was active stays in KV; export it from `/api/admin/content/<collection>/export` before switching back if it matters.
- Tasks 3–4: pure additive components; revert the commit.

---

## 10. Agent checklist

Copy this into the task tracker and tick as you go:

- [ ] Read `AGENTS.md` + the Next 16 `loading.md` and `cacheComponents.md` docs
- [ ] Confirm the repo is on a clean `main` before branching
- [ ] Task 1: env vars generated, set in Vercel for Production + Preview, redeployed, login verified
- [ ] Task 2: `store.ts` backend switch implemented, KV configured, `.env.example` updated
- [ ] Task 2: edit survives a redeploy; seed fallback verified with KV unset
- [ ] Task 2: `proxy.ts` uses the memoised reader
- [ ] Task 3: `Skeleton.tsx` + shimmer CSS + 6 route skeletons + admin skeleton + image shimmer
- [ ] Task 4: `HeroPointerGlow` component, CSS, wired into the hero, `md:hidden`
- [ ] `npx tsc --noEmit` clean
- [ ] `npm run lint` clean
- [ ] `npm run build` green
- [ ] All public routes 200; headers intact
- [ ] No secrets, `.data`, or skills in the diff
- [ ] Branch pushed, PR opened with the verification note
