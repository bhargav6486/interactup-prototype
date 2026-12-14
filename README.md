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
