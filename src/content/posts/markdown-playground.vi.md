---
title: "Sân chơi Markdown"
description: "Bài tổng hợp kiểm tra kiểu chữ, danh sách, bảng, trích dẫn, code, toán và sơ đồ trong một nơi duy nhất."
date: 2026-12-06
category: Musings
tags: [Markdown]
lang: vi
translationKey: markdown-playground
tldrEn: "A kitchen-sink post that exercises every Markdown element the theme supports, handy for spotting what breaks when styles change."
tldrVi: "Bài tổng hợp dùng để kiểm tra mọi phần tử Markdown mà giao diện hỗ trợ — tiện khi đổi màu hay cỡ chữ và muốn xem chỗ nào vỡ."
vocab:
  - { en: "kitchen-sink", vi: "tổng hợp đủ thứ" }
  - { en: "typography", vi: "kiểu chữ" }
  - { en: "blockquote", vi: "trích dẫn" }
  - { en: "playground", vi: "sân chơi thử nghiệm" }
---

Mọi phần tử mà giao diện hỗ trợ, gom trong một nơi. Tiện khi bạn đổi màu hay cỡ chữ và muốn xem chỗ nào vỡ.

## Tiêu đề

### Cấp ba

#### Cấp bốn

Đoạn văn nằm trong một bề rộng dễ đọc, với **chữ đậm**, *chữ nghiêng*, ~~gạch ngang~~, `code nội dòng` và [một liên kết tới Astro](https://astro.build).

## Danh sách

- Mục đầu tiên
- Mục thứ hai với danh sách lồng nhau
  - Mục lồng nhau
  - Một mục lồng nhau nữa
- Mục thứ ba

1. Bước một
2. Bước hai
3. Bước ba

## Trích dẫn

> The rain remembers what the sky forgot to say.
>
> - Hoshi

## Bảng

| Phần tử | Hỗ trợ | Ghi chú |
| --- | :---: | --- |
| Tiêu đề | Có | h2-h4 có neo liên kết |
| Toán | Có | KaTeX lúc build |
| Mermaid | Có | Phía client |
| Chú thích chân trang | Không | Chưa bật |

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

## Toán

Nội dòng: $e^{i\pi} + 1 = 0$.

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

## Sơ đồ

```mermaid
graph LR
  Draft --> Review
  Review --> Published
  Review --> Draft
```

---

Đó là toàn bộ tập hợp. Thêm mục khi giao diện lớn lên.
