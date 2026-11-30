# Hirely Clone — Frontend UI Replication

Pixel-level replication of the Hirely SaaS Framer template homepage, built for the MinuteHire Full Stack Developer assessment (Task 1).

## Tech Stack

- React 18
- Vite 5
- Plain CSS (no UI library)

## Run Locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # http://localhost:4173
```

## Deploy

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages).

## Live URL

https://installed-poll-mines-sea.trycloudflare.com

## Structure

- `src/App.jsx` — all page sections
- `src/styles.css` — styling, animations, responsive rules
- `public/assets/` — images, svgs, webps
- `public/fonts/` — Creato & Inter woff2
- `scripts/` — audit/capture tooling
- `audit/` — reference vs ours comparison artifacts

## Notes

See `../hirely-clone-notes.ipynb` for interview-prep notes.