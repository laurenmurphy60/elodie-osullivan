# Elodie O'Sullivan

Single-page site for Elodie O'Sullivan: parallax hero, highlight reels and baseball resume. Built with Next.js (static export).

## Edit the content
Everything on the page — words, stats, timeline, videos, press links — is in `app/content.js`. Replace the `[placeholder]` values.

- **Hero photo:** put the image in `public/images/` (e.g. `hero.jpg`) and set `heroImage: "/images/hero.jpg"`.
- **Videos:** set `embed` to a YouTube embed link, e.g. `https://www.youtube.com/embed/VIDEO_ID`.

## Run locally
```bash
npm install
npm run dev
```

## Build
`npm run build` writes the finished site to `out/`, ready for Vercel or GitHub Pages.
