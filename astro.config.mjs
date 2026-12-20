// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from the GitHub Pages user site, so it lives at the root.
export default defineConfig({
  site: 'https://andre-aguirre.github.io',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
