# Blackline Business Solutions — Website

Next.js (App Router, TypeScript) marketing landing page for Blackline Business
Solutions. Single scrolling page: Hero → Services (3 pillars) → Approach →
About → Region band → Enquiry, plus a rule-based chatbot that hands off to the
enquiry form.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then paste your Web3Forms key
npm run dev                        # http://localhost:3000
```

## Enquiry form (leads → info@blacklineme.com)

The form posts to [Web3Forms](https://web3forms.com) — a free service, no backend.

1. Go to web3forms.com and enter **info@blacklineme.com**.
2. They email you an **access key**.
3. Put it in `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
   ```
4. In Vercel, add the same variable under **Project → Settings → Environment Variables**.

Until a key is set, the form shows a friendly "not connected yet" message and
points visitors to the email address (it never silently drops a submission).

## Deploy to Vercel

1. Push this repo to GitHub (the site lives in `blackline-site/`).
2. In Vercel: **New Project → import the repo**.
3. Set **Root Directory** to `blackline-site`.
4. Add the `NEXT_PUBLIC_WEB3FORMS_KEY` environment variable.
5. Deploy, then add the custom domain **blacklineme.com** under Settings → Domains.

## Notes / follow-ups before launch

- **Photos** are Unsplash placeholders (`Services`, `RegionBand`). Replace with
  licensed/owned images in `public/` and switch `<img>` to `next/image` for
  optimization. `next.config.mjs` currently allow-lists `images.unsplash.com`.
- **Fonts:** Metropolis loads from CDNFonts with a Montserrat fallback. For a
  self-hosted, offline-safe build, add Metropolis `.woff2` files and load via
  `next/font/local`.
- **Logo:** `public/assets/blackline-mark.png` was extracted from the brand
  sheet. Wordmark realignment ("Blackline" vs the old "Blackbox" mark) is a
  tracked follow-up.
- **Privacy / Terms** footer links are placeholders — add real pages.
- Architecture keeps copy in `lib/content.ts` and uses no hard-coded left/right,
  so Arabic (RTL) can be added later with minimal rework.
