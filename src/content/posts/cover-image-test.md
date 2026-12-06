---
title: Cover Image Test
description: A test post with a cover image, an inline image and a mix of Markdown elements.
date: 2026-12-06
category: Test
tags: [Test, Markdown]
cover: covers/test-cover.png
coverAlt: Illustration of a moonlit lake with a torii gate
lang: en
translationKey: cover-image-test
tldrEn: "This post checks how the cover image from frontmatter and inline Markdown images flow through the article layout."
tldrVi: "Bài viết này kiểm tra cách ảnh bìa từ frontmatter và ảnh Markdown nội dòng hiển thị trong bố cục bài viết."
vocab:
  - { en: "cover image", vi: "ảnh bìa" }
  - { en: "inline image", vi: "ảnh nội dòng" }
  - { en: "frontmatter", vi: "phần khai báo đầu file" }
  - { en: "layout", vi: "bố cục" }
---

This post exists to test how images flow through the layout: the **cover** above comes from the `cover` frontmatter field, while the image below is a normal Markdown image inside the article.

![Illustration of a moonlit lake with a torii gate](/covers/test-cover.png)

## Inline image

The image above uses the absolute path `/covers/test-cover.png`. If the blog is deployed under a sub-path (`BASE = '/repo'`), content images need that prefix too - frontmatter covers are handled automatically.

## Mixed content

Some text with **bold**, *italic*, `inline code` and a [link](https://astro.build).

```ts
const cover = post.data.cover;
const src = cover ? url(cover) : undefined;
```

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

```mermaid
graph LR
  Frontmatter --> Cover
  Cover --> Card
  Cover --> PostHeader
```

> A short quote to check spacing after an image.
