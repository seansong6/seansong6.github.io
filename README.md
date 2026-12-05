# Portfolio

Astro static site. `npm run dev` → http://localhost:4321. `npm run build` → `dist/`.

## Adding things (no page code needed)
| To add | Create |
|---|---|
| A project | `src/content/projects/<slug>.mdx` (frontmatter schema in `src/content.config.ts`). Use `<Decision n title options chose>` blocks for design decisions. |
| A post | Copy `src/content/writing/_template.md` to `<slug>.md` |
| A country | `src/content/travel/<slug>.md` with `id` (ISO numeric), `lat`, `lon`, `impression`, `photos`. Photos go in `public/travel/<slug>/` and are listed as `/travel/<slug>/1.jpg`. |

`draft: true` shows in dev with a banner and never ships.

## Changing the look
All colours, fonts and spacing are in `src/styles/tokens.css`, seeded from the OxideFlow summer results page.

## Deploy
GitHub Pages via `.github/workflows/deploy.yml`. Repo `seansong6/seansong6.github.io` serves at the root (matches `site` in `astro.config.mjs`); set Settings → Pages → Source to "GitHub Actions".
