# Hirely Clone — Frontend UI Replication

Responsive recreation of the Hirely SaaS homepage, built for the MinuteHire Full Stack Developer assessment (Task 1).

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

Run `npm run build`, then deploy the generated `dist/` folder to a static host.
The local reference snapshot is intentionally excluded from the production build.

For Vercel, run these commands from this project directory and complete the browser
login prompt if asked:

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

When linking, select the existing project for `hirely-saas-ui-replica`. The included
`vercel.json` configures the Vite build and `dist/` output directory.

## Live URL

https://hirely-saas-ui-replica-a1e7.vercel.app/

The current Vercel deployment predates the latest local fixes. Redeploy after building
to publish them and remove the copied reference snapshot from the live site.

## Structure

- `src/App.jsx` — all page sections
- `src/styles.css` — styling, animations, responsive rules
- `public/assets/` — images, svgs, webps
- `public/fonts/` — Creato & Inter woff2
## Notes

See `../hirely-clone-notes.ipynb` for interview-prep notes.