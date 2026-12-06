---
title: "Kiểm tra ảnh bìa"
description: "Bài thử nghiệm gồm ảnh bìa, ảnh nội dòng và nhiều phần tử Markdown khác nhau."
date: 2026-12-06
category: Test
tags: [Test, Markdown]
cover: covers/test-cover.png
coverAlt: "Ảnh minh họa hồ nước dưới ánh trăng với cổng torii"
lang: vi
translationKey: cover-image-test
tldrEn: "This post checks how the cover image from frontmatter and inline Markdown images flow through the article layout."
tldrVi: "Bài viết này kiểm tra cách ảnh bìa từ frontmatter và ảnh Markdown nội dòng hiển thị trong bố cục bài viết."
vocab:
  - { en: "cover image", vi: "ảnh bìa" }
  - { en: "inline image", vi: "ảnh nội dòng" }
  - { en: "frontmatter", vi: "phần khai báo đầu file" }
  - { en: "layout", vi: "bố cục" }
---

Bài viết này tồn tại để kiểm tra cách ảnh chảy qua bố cục: **ảnh bìa** phía trên đến từ trường `cover` trong frontmatter, còn ảnh phía dưới là một ảnh Markdown bình thường trong bài viết.

![Ảnh minh họa hồ nước dưới ánh trăng với cổng torii](/covers/test-cover.png)

## Ảnh nội dòng

Ảnh phía trên dùng đường dẫn tuyệt đối `/covers/test-cover.png`. Nếu blog được deploy dưới một đường dẫn con (`BASE = '/repo'`), ảnh trong nội dung cũng cần tiền tố đó — còn ảnh bìa từ frontmatter được xử lý tự động.

## Nội dung hỗn hợp

Một đoạn chữ với **đậm**, *nghiêng*, `code nội dòng` và một [liên kết](https://astro.build).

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

> Một câu trích dẫn ngắn để kiểm tra khoảng cách sau ảnh.
