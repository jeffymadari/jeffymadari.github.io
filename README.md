# Jeffy Madari portfolio, v2 (React + Motion)

Dark, minimal rebuild of jeffymadari.github.io with Motion (Framer Motion) animations.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve dist/ locally
```

## Structure
- `src/data/content.ts`: all copy (edit text here)
- `src/data/diagrams.json`: the eight animated case-study diagrams
- `src/components/`: Nav, Hero, Practice, Work, and the remaining sections
- `src/index.css`: design tokens (colours, font) and global styles

## Deploy to GitHub Pages
The build uses relative paths, so `dist/` works at the site root or in a subfolder.
Copy the contents of `dist/` to the repository (or a `v2/` folder for a preview) and push.
