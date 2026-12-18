# Elodie O'Sullivan

Single-page site for Elodie O'Sullivan: parallax hero, sponsors, highlight reels, contact and baseball resume. Built with Next.js (static export).

## Edit the content
Everything on the page — words, stats, timeline, videos, press links — is in `app/content.js`. Replace the `[placeholder]` values.

- **Hero photo:** `public/images/hero.jpg` (swap the file to change it).
- **Sponsor logos:** put files in `public/images/sponsors/` and list them in `sponsors`.
- **Videos:** set `embed` to a YouTube embed link, e.g. `https://www.youtube.com/embed/VIDEO_ID`.

## Run locally
```bash
npm install
npm run dev
```

## Build
`npm run build` writes the finished site to `out/`, ready for Vercel or GitHub Pages.
