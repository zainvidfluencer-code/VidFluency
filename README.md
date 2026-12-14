# Vidfluencer brand website

A responsive Next.js App Router website for Vidfluencer's brand-side UGC campaign service. The main conversion is a 30-minute Calendly booking.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For deployment, run `npm run build` and publish the generated `out/` folder.

## Edit site copy and data

The homepage copy, statistics, campaign details, locations, FAQ answers, footer text and legal-page placeholders live in [`src/content/site-content.ts`](src/content/site-content.ts). The FAQPage JSON-LD is generated from the same FAQ data.

Open Graph and Twitter share cards are statically generated as 1200 × 630 PNGs by `src/app/opengraph-image.tsx` and `src/app/twitter-image.tsx`. They use the same V icon asset as the navigation and favicon.

The navigation, footer, favicon and app icon use the transparent black V in `public/vidfluencer-icon.svg`. The separate `public/favicon.svg` file is an identical copy for direct favicon requests. The icon file was not present among the supplied attachments, so the V path was extracted unchanged from the supplied logo artwork. Replace it with the intended `vidfluencer-icon.svg` if that is a different version.

## Creator videos

The hero creator-card data lives in the `creatorVideoSlots` array at the top of `src/components/video-player.tsx`. The fixed labels are `01 / EN`, `02 / ES`, and `03 / FR - DE`; change each `label` there. The players keep the existing staggered 9:16 cards, start muted only while visible, pause off-screen, and let one video play with sound at a time.

Place approved MP4s in `public/videos/` using these names:

- `alexa-adobe.mp4` — Alexa, Adobe Express ad
- `maheen-ai.mp4` — Maheen, AI video creation
- `lizzy-frezyderm.mp4` — Lizzy, Frezyderm cleanser

Poster files go in `public/videos/posters/`. Temporary dark SVG posters are included; replace each `poster` value in the same array with the generated `.jpg` path when the corresponding video is ready. Full download, compression, poster, and deployment instructions are in [`public/videos/README.md`](public/videos/README.md).

This project is Next.js, not Vite. For a GitHub Pages project site, set `NEXT_PUBLIC_BASE_PATH` to `/<repository-name>` in the build environment. `next.config.ts` uses it as Next's build-time `basePath`, and `publicAsset()` prefixes public poster/video/logo paths. An empty value serves at the domain root. The production build creates the static site in `out/`.

Case studies use text wordmarks; no client logo artwork was supplied.

## Analytics

Booking links send a `Book a call` event to Plausible and a `book_a_call` event to Google Analytics / `dataLayer`, when configured. Copy `.env.example` to `.env.local` and set either or both values:

```text
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=vidfluencer.io
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Every Calendly booking link reports its page location. Analytics are disabled when the variables are empty.

## Before launch

- Replace the creator-video placeholders with approved clips.
- Replace the temporary extracted V icon if the separately attached icon is a different version.
- Decide whether to keep text wordmarks or add approved client logos.
- Confirm the FAQ items marked `TODO: confirm` in the content file, especially paid-ad permissions and content usage terms.
- Replace the privacy and terms placeholders with approved legal copy.
- Set the canonical domain and analytics IDs if they differ from the current defaults.

## Deploy to GitHub Pages

The project is configured for Next.js static export. Build with `npm run build` and publish the resulting `out/` directory. For a repository URL such as `https://USER.github.io/REPOSITORY/`, set `NEXT_PUBLIC_BASE_PATH=/REPOSITORY` before the build. Leave it empty for a root or custom-domain site. The value is compiled into the site, so rebuild after changing it. `public/.nojekyll` is included so Pages can serve Next's `_next` asset folder. The static metadata routes provide `/sitemap.xml` and `/robots.txt`.
