/**
 * Builds an internal URL that respects Astro's `base`.
 * GitHub Pages project pages live under /<repo>/, so every internal
 * link must go through this helper instead of hardcoding "/archive".
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL; // always ends with "/"
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}
