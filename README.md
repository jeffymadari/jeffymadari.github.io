# jeffymadari.github.io

Personal portfolio of Jeffy Madari, Enterprise, Cloud & AI Architect.

## What is where
- `/` — **v2, the live site.** Dark, minimal React + Motion (Framer Motion) build with the Aurora hero. These files are the production build output (`index.html`, `assets/`, `favicon.svg`).
- `/v1/` — the previous static HTML/CSS/JS site, kept for reference. Marked `noindex` so search engines only list the main site.
- `/v2/` — redirects to `/` (it was the preview address).

## Source code for v2
The root holds built files only. The React source (Vite + Tailwind + Motion) lives on the `source` branch of this repository.

To update the site:
```bash
git checkout source
npm install
npm run dev      # edit and preview at http://localhost:5173
npm run build    # writes the production files to dist/
```
Then copy the contents of `dist/` to the root of the `main` branch and push. GitHub Pages republishes within a minute or two.

All site text lives in `src/data/content.ts` on the `source` branch.
