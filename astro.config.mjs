// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages user site: repo named seansong6.github.io → served at the root.
// Swap `site` for a custom domain later; nothing else changes.
export default defineConfig({
  site: 'https://seansong6.github.io',
  integrations: [mdx()],
  // Pre-bundle the globe's libraries at dev-server start. Otherwise Vite discovers them on the
  // first /travel/ visit, re-optimizes, and the page gets a 504 "Outdated Optimize Dep".
  vite: { optimizeDeps: { include: ['d3-geo', 'topojson-client'] } },
});
