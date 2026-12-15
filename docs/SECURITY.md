# Production security standard

Status of the 20-point pre-deploy checklist for this repo. Re-check with
`npm run lint`, `npx tsc --noEmit`, `npm run build`, and `npm audit` before any
deploy.

## 01 — Injection & input

| # | Control | Status | Where |
|---|---------|--------|-------|
| 01 | SQL injection | N/A | No database. Content is a JSON file store with allowlisted collection names (`src/lib/admin/registry.ts`) and allowlisted record keys (`src/lib/admin/types.ts`). No query strings are built from user input. |
| 02 | XSS | Done | No `innerHTML`/`eval`. Structured data goes through `serializeJsonLd()` (`src/lib/json-ld.ts`), which escapes `<`, `>`, `&`, U+2028/9. The only raw HTML injection left is the static theme bootstrap in `src/app/layout.tsx`. |
| 03 | CSRF | Done | Admin session cookie is `HttpOnly; SameSite=Strict; Secure` in production. Every state-changing admin route also calls `requireSameOrigin()` (`src/lib/admin/http.ts`) → 403 on `Sec-Fetch-Site: cross-site` or a mismatched `Origin` host. |
| 04 | SSRF | Done | The only outbound request is `FORM_WEBHOOK_URL` (`src/app/api/submit/route.ts`), which is read from the server environment — never from the request — and must parse as `http(s)`. |
| 05 | Command injection | Done | No `child_process`, `exec`, or shell use in application code. Build scripts run manually only. |
| 06 | Path traversal | Done | Store paths come from the collection allowlist, and `ADMIN_DATA_DIR` is rejected if it resolves inside `public/` (`src/lib/admin/store.ts`). Import filenames are not user-controlled. |

## 02 — Auth & access control

| # | Control | Status | Where |
|---|---------|--------|-------|
| 07 | Password storage | Done | scrypt hash (`ADMIN_PASSWORD_HASH`), constant-time compare, min 12 chars enforced by `npm run hash:admin`. The plaintext fallback logs a warning. |
| 08 | Session security | Done | HMAC-SHA256 signed, 8 h TTL, `HttpOnly`, `SameSite=Strict`, `Secure` in production. Payload is validated on every read (`verifySessionToken`). |
| 09 | Auth rate limiting | Done | 5 failed logins / 15 min per IP (`src/lib/admin/login-rate-limit.ts`), `429` with `Retry-After`. |
| 10 | Default credentials | Done | No defaults. Auth returns `503 Admin sign-in is not configured` until `ADMIN_ID`, a password, and a 32+ char `ADMIN_SESSION_SECRET` are set. |
| 11 | Server-side authorization | Done | Every admin page and API route re-checks the session server-side (`getAdminSession()` / `requireAdminSession()`); the `/admin` page streams behind `AdminGate`. Admin is excluded from `robots.txt`, the sitemap, and carries `X-Robots-Tag: noindex`. |
| 12 | Least privilege | Partial | Single-role admin by design. Every write records the acting `adminId` in the per-collection audit map. |

## 03 — Transport & browser

| # | Control | Status | Where |
|---|---------|--------|-------|
| 13 | Security headers | Done | CSP, HSTS (production), `nosniff`, `DENY` framing, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, and `X-Powered-By` disabled (`next.config.ts`). CSP is `'self'` plus the consent-gated Google Analytics hosts. |
| 14 | CORS | Done | No `Access-Control-Allow-*` headers are set, so browser cross-origin reads are denied by default. |
| 15 | Cookie policy | Done | Admin session cookie only, `SameSite=Strict`; GA loads only after explicit consent (`src/components/SiteShell.tsx`). |
| 16 | Error leakage | Done | API responses return generic messages; stack traces and store errors are logged server-side only (`storeErrorResponse`). |

## 04 — Data & operations

| # | Control | Status | Where |
|---|---------|--------|-------|
| 17 | Input limits | Done | JSON content type required, 100 KB body cap on admin writes, 1 MB on import, 16 KB on the public form, per-field length caps, and a sanitized `context` allowlist (`src/app/api/submit/route.ts`). |
| 18 | Abuse protection | Done | Public form: 5 submissions/min/IP with bounded in-memory maps; admin login throttled as in #09. |
| 19 | Secrets & logs | Done | `.env*` (except `.env.example`) and `/.data/` are git-ignored. No `console.log` of request data; webhook failures log the error class and status only, never submitted PII. |
| 20 | Dependencies & build | Done | `package-lock.json` committed, `npm audit` clean (0 vulnerabilities), production source maps off (default), `poweredByHeader: false`. |

## Known limits

- Login throttling and the submission limiter are **per instance** in memory; a
  multi-instance deploy needs a shared store (Upstash/Redis) for real limits.
- `getClientIp()` trusts the first `X-Forwarded-For` hop; make sure the edge/proxy
  rewrites that header.
- CSP keeps `'unsafe-inline'` for scripts because Next inlines hydration data. A
  nonce-based CSP would require forcing dynamic rendering, which costs the
  static/PPR behaviour this site relies on.
- No admin 2FA, no per-user accounts, no session revocation list (tokens expire in 8 h).

## Re-run the audit

Ask an agent: *"Audit this repo against `docs/SECURITY.md` — check for new
`dangerouslySetInnerHTML`, unauthenticated route handlers, missing body caps,
secrets in tracked files, and run `npm audit`."*
