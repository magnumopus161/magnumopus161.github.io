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

/** Mark KaTeX formulas and code blocks untranslatable so browser translators preserve math & code. */
function rehypeNoTranslateMath() {
  const protectedClasses = new Set([
    'katex',
    'katex-display',
    'katex-mathml',
    'katex-html',
    'astro-code',
  ]);
  /** @param {any} node */
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element') {
      const props = (node.properties ??= {});
      const rawClass = props.className;
      const classes = Array.isArray(rawClass)
        ? rawClass.map(String)
        : typeof rawClass === 'string'
          ? rawClass.split(/\s+/).filter(Boolean)
          : [];
      const isProtected =
        node.tagName === 'pre' ||
        node.tagName === 'code' ||
        classes.some((c) => protectedClasses.has(c));
      if (isProtected) {
        props.translate = 'no';
        if (!classes.includes('notranslate')) classes.push('notranslate');
        props.className = classes;
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) visit(child);
    }
  };
  return (/** @type {any} */ tree) => {
    visit(tree);
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeNoTranslateMath],
    shikiConfig: {
      themes: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
      wrap: true,
    },
  },
});
