// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// ── Deploy configuration ───────────────────────────────────────
// User page    (https://magnumopus161.github.io)      -> BASE = '/'
// Project page (https://magnumopus161.github.io/repo) -> BASE = '/repo'
// Keep SITE and BASE in sync with src/config/site.ts.
const SITE = 'https://magnumopus161.github.io';
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
      wrap: true,
    },
  },
});
