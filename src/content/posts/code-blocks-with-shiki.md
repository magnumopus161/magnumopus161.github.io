---
title: Prettier code blocks with Shiki
description: Dual-theme highlighting, a language label and a copy button - all at build time, with no heavy JS.
date: 2026-11-30
category: Guides
tags: [Code, Astro]
lang: en
translationKey: code-blocks-with-shiki
tldrEn: "Shiki highlights code at build time into static HTML, so the browser runs no JavaScript just to color syntax."
tldrVi: "Shiki tô màu code ngay lúc build thành HTML tĩnh, để trình duyệt không cần chạy JavaScript chỉ để tô màu cú pháp."
vocab:
  - { en: "syntax highlighting", vi: "tô màu cú pháp" }
  - { en: "at build time", vi: "lúc build (biên dịch)" }
  - { en: "token", vi: "token (đơn vị cú pháp)" }
  - { en: "copy button", vi: "nút sao chép" }
---

Shiki is the highlighter Astro uses out of the box: it parses code with TextMate grammars (the same ones VS Code uses) and emits HTML with every token already colored. No JavaScript runs in the browser to color anything.

## A TypeScript snippet

```ts
interface Post {
  title: string;
  tags: string[];
  date: Date;
}

const readingTime = (body: string): number => {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

const post: Post = { title: 'Hello', tags: ['Blog'], date: new Date() };
console.log(`${post.title} - ${readingTime('one two three')} min read`);
```

## Two themes, one build

The blog uses `catppuccin-latte` (light) and `catppuccin-mocha` (dark). Shiki embeds both palettes as CSS variables, so switching themes is just swapping variables - nothing is re-rendered.

```css
.post-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}
```

## Language label and copy button

Each block shows its language in the corner. The **Copy** button uses the Clipboard API and changes to *Copied ✓* for a second and a half before returning to normal.

```bash
npm install
npm run dev     # runs on localhost:4321
npm run build   # outputs to dist/
```

## Diffs work too

```diff
- const theme = 'light';
+ const theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
```

## Why not a JS highlighter?

- **Fast**: the HTML is already colored, the browser just paints it.
- **Robust**: no JS dependency, it still looks right with JS disabled.
- **SEO friendly**: code is in the HTML like normal text.

The tradeoff is a slightly slower build and a Shiki bundle on the server. For a personal blog, that is a trade worth making.
