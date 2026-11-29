# jeffymadari.github.io

Personal portfolio of Jeffy Madari, Enterprise & AI Architect. Plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as-is.

## Structure
- `index.html`: all page content
- `assets/styles.css`: styles (palette and type scale at the top)
- `assets/main.js`: case-study filter
- `assets/fonts/`: self-hosted Archivo variable font (SIL Open Font License)
- `.nojekyll`: tells GitHub Pages to serve files as-is

## Deploy on GitHub Pages
1. Create a public repository named `<your-github-username>.github.io`.
2. Upload every file in this folder to the root of the repository (keep the `assets` folder).
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then save.
4. After a minute or two the site is live at `https://<your-github-username>.github.io`.

To use a custom domain later, add it under **Settings → Pages → Custom domain** and point your DNS at GitHub Pages.

## Editing
Change text directly in `index.html`. Each case study is a `<details class="case">` block; its `data-tags` attribute (`ea`, `ai`, `ds`, `gov`) controls which filters show it.
