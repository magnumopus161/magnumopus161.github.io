---
title: Markdown Playground
description: A kitchen-sink post for testing typography, lists, tables, quotes, code, math and diagrams in one place.
date: 2026-12-06
category: Musings
tags: [Markdown]
lang: en
translationKey: markdown-playground
tldrEn: "A kitchen-sink post that exercises every Markdown element the theme supports, handy for spotting what breaks when styles change."
tldrVi: "Bài tổng hợp dùng để kiểm tra mọi phần tử Markdown mà giao diện hỗ trợ — tiện khi đổi màu hay cỡ chữ và muốn xem chỗ nào vỡ."
vocab:
  - { en: "kitchen-sink", vi: "tổng hợp đủ thứ" }
  - { en: "typography", vi: "kiểu chữ" }
  - { en: "blockquote", vi: "trích dẫn" }
  - { en: "playground", vi: "sân chơi thử nghiệm" }
---

Every element the theme supports, in one place. Handy when you change a color or a font size and want to see what breaks.

## Headings

### Third level

#### Fourth level

Paragraphs sit on a comfortable measure, with **bold text**, *italic text*, ~~strikethrough~~, `inline code` and [a link to Astro](https://astro.build).

## Lists

- A first item
- A second item with a nested list
  - Nested item
  - Another nested item
- A third item

1. First step
2. Second step
3. Third step

## Quote

> The rain remembers what the sky forgot to say.
>
> - Hoshi

## Table

| Element | Support | Notes |
| --- | :---: | --- |
| Headings | Yes | h2-h4 get anchors |
| Math | Yes | KaTeX at build time |
| Mermaid | Yes | Client-side |
| Footnotes | No | Not enabled |

## Code

```ts
interface Post {
  title: string;
  tags: string[];
}

const readingTime = (body: string): number => {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
```

```bash
npm run dev
npm run build
```

## Math

Inline: $e^{i\pi} + 1 = 0$.

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

## Diagram

```mermaid
graph LR
  Draft --> Review
  Review --> Published
  Review --> Draft
```

---

That is the whole set. Add more sections as the theme grows.
