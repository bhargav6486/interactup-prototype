This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment variables

Copy `.env.example` to `.env.local` and fill it in. `.env*` is git-ignored; only `.env.example` is tracked.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | no (defaults to `https://interactup.in`) | Canonical URL for metadata, JSON-LD, sitemap and robots |
| `FORM_WEBHOOK_URL` | no | `/api/submit` webhook. Without it the contact form reports storage as unconfigured |
| `ADMIN_ID` | yes, for `/admin` | Admin sign-in id |
| `ADMIN_PASSWORD_HASH` | yes, for `/admin` | `scrypt$<saltHex>$<hashHex>`. In a local `.env` file escape each `$` as `\$` |
| `ADMIN_PASSWORD` | alternative | Plaintext fallback for secret managers that cannot hold a hash |
| `ADMIN_SESSION_SECRET` | yes, for `/admin` | At least 32 characters. Signs the HttpOnly session cookie (HMAC-SHA256) |
| `ADMIN_DATA_DIR` | no | JSON store for admin overrides. Defaults to `.data/admin`; must not be inside `public/` |
| `KV_REST_API_URL` | no | Upstash Redis REST URL. Together with the token it switches admin content from the local JSON files to Redis |
| `KV_REST_API_TOKEN` | no | Upstash Redis REST token |

Admin content writes go to the local filesystem by default, which is ephemeral on Vercel: edits disappear on the next deployment. To persist them, add an Upstash Redis database from the Vercel Marketplace and connect it to the project; Vercel injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`, and `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are accepted too. Unset them to fall back to files. Either way the public site renders from seed data if storage is unavailable.

### Admin console (`/admin`)

`/admin` requires `ADMIN_ID`, one of `ADMIN_PASSWORD_HASH` or `ADMIN_PASSWORD`, and an `ADMIN_SESSION_SECRET` of 32+ characters. If any is missing, `POST /api/admin/login` answers `503 Admin sign-in is not configured.` — check the environment before assuming a code fault, because the login route never reads storage.

Generate the hash and secret with (the helper requires a password of at least 12 characters):

```bash
npm run hash:admin
```

On Vercel, add those three variables under **Project → Settings → Environment Variables** for **Production and Preview**, then redeploy. Environment changes only reach existing deployments after a new build. Paste the `scrypt$<salt>$<hash>` value exactly as printed: the `\$` escaping is only needed inside a local `.env` file, where Next.js expands `$name`.

Never commit admin credentials. Use a long password and rotate both the hash and the session secret if either has been shared in a public channel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Images (illustrative)

Every photo slot on the home gallery, `/campuses` and `/campuses/immersion` currently shows an AI-generated illustration, labelled "Illustrative visual" on the image and disclosed in the footer. The four source files live in `assets-source/ai/` (about 1.3 MB total, so they stay in git) and are never modified.

```bash
npm run images                      # rebuild every WebP + src/data/images.generated.* + docs/image-preview.png
npm run images -- --no-esrgan       # force the Lanczos fallback (caps exports at 1.5x native)
npm run images -- --only=gallery-theatre  # rebuild a single entry
npm run images -- --force           # ignore the upscale cache
```

- Edit `src/data/images.manifest.json` to change a crop, alt text, caption or slot; `src/data/images.ts` merges it with the generated dimensions.
- The first run fetches Real-ESRGAN ncnn-vulkan (~45 MB) into `.cache/realesrgan/`, which is git-ignored, and caches upscaled crops in `.cache/images/`. The first full run downloads the tool and takes roughly 15–25 minutes on integrated graphics; re-runs with a warm cache take seconds. Without network the pipeline falls back to Lanczos and prints which outputs were capped.
- Note: the files currently in `assets-source/ai/` are JPEG re-encodes received via chat (`.png` names kept), not the original PNG exports. Drop the originals in with the same names and re-run to sharpen everything.
- See `docs/PLACEHOLDERS.md` for the per-image replacement checklist and known issues, and `TOOLS_LOG.md` for the generation-tool line to fill in.
