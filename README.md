# MagnusOpus ✦

A static personal blog built with [Astro](https://astro.build) in an anime-blog style (layout inspired by Mizuki) - starry wallpaper, widget sidebar, LaTeX math (KaTeX), highlighted code (Shiki), Mermaid diagrams, Live2D, ready to deploy to GitHub Pages.

## Requirements

- Node.js 20+ (tested with Node 24)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321.

```bash
npm run build    # build into dist/
npm run preview  # preview the production build
npm run check    # strict TypeScript check
```

## Configuration

| File | What it contains |
| --- | --- |
| `src/config/site.ts` | Blog name, author, quote, menu, socials, playlist, Live2D |
| `astro.config.mjs` | `SITE` and `BASE` - edit when deploying |

### Deploying

- **User page / custom domain** (`https://magnumopus161.github.io`): `BASE = '/'`
- **Project page** (`https://magnumopus161.github.io/repo-name`): `BASE = '/repo-name'`

`SITE` and `BASE` must match, otherwise CSS, images and internal links will 404.

## Deploy to GitHub Pages

1. Push the repo to GitHub.
2. Go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. Push to the `main` branch - `.github/workflows/deploy.yml` builds and deploys automatically.

## UI features

- **Starry wallpaper** drawn with inline SVG (moon, stars, hills, lake, torii, cherry branch) - three modes: fullscreen / banner only / hidden. Prefer a real image? Drop it in `public/` and set `WALLPAPER.image` in `src/config/site.ts`.
- **Display settings panel** (next to the theme toggle): theme hue slider, wallpaper mode, list/grid layout, wide layout. Persisted in `localStorage`.
- **Light/dark theme** following the system, with a manual toggle.
- **Search** across posts (index generated at build time as `search.json`).
- **Sidebar**: profile, announcement, post table of contents, stats, categories, music player.
- **Live2D** via the `l2d-widget` package, bottom-left (hidden on mobile and with reduced motion).
- **Post page**: breadcrumb, meta, copy-link button, author card, license, previous/next post, related posts.
- **Archive** with category filtering.

### Live2D

Configure it in `src/config/site.ts`:

```ts
export const LIVE2D = {
  enabled: true,
  models: [
    'live2d/katou/model.json',
    'live2d/mai/model.json',
    'live2d/uiharu/model.json',
  ],
  // ...
};
```

Point `models` at your own `model.json` / `model3.json` files. The widget is loaded dynamically from the `l2d-widget` package, so it does not slow down the first page load.

### Music

`PLAYLIST` in `src/config/site.ts` is a list of `{ title, artist, videoId, url }`, played through the YouTube IFrame API (hidden player, custom controls, auto-advance). The player is a floating panel mounted once in the layout with `transition:persist` + ClientRouter, so playback continues across page changes. Change `videoId`/`url` to swap tracks.

## Writing a post

Create `src/content/posts/my-post.md`:

```md
---
title: My post title
description: Short description shown on the home page, search and RSS.
date: 2026-12-06
category: Guides
tags: [Markdown, Astro]
draft: false
---
```

Frontmatter fields:

- `title`, `description` - required
- `date` - required, `YYYY-MM-DD`
- `category` - defaults to `Musings`
- `tags` - array, defaults to empty (used to pick related posts)
- `draft` - `true` hides the post

### Math

```md
Inline $a^2 + b^2 = c^2$ and display:

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

### Code

Use a fenced code block with a language name: `ts`, `bash`, `css`, `diff`…

### Mermaid

````md
```mermaid
graph TD
  A[Start] --> B[Finish]
```
````

## Structure

```text
src/
├── components/     # Header, Banner, Wallpaper, Sidebar, PostCard, Settings...
├── config/site.ts  # blog settings
├── content/posts/  # Markdown posts
├── layouts/        # BaseLayout
├── lib/            # url(), post helpers
├── pages/          # routes: /, /posts/[slug], /archive, /tags, /search.json...
└── styles/         # tokens, base, components, prose
```

## Credits

- Fonts: Zen Maru Gothic, Quicksand, Be Vietnam Pro, JetBrains Mono (Google Fonts)
- Live2D: `l2d-widget` package
- Avatar, wallpaper and post covers are inline SVG
- Demo post "Markdown Mermaid" is imported from the [Mizuki](https://github.com/LyraVoid/Mizuki) theme repository, licensed under Apache-2.0

Content license: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
