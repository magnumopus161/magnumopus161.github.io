---
title: "Code block đẹp hơn với Shiki"
description: "Tô màu hai theme, nhãn ngôn ngữ và nút sao chép — tất cả xử lý lúc build, không cần JavaScript nặng."
date: 2026-11-30
category: Guides
tags: [Code, Astro]
lang: vi
translationKey: code-blocks-with-shiki
tldrEn: "Shiki highlights code at build time into static HTML, so the browser runs no JavaScript just to color syntax."
tldrVi: "Shiki tô màu code ngay lúc build thành HTML tĩnh, để trình duyệt không cần chạy JavaScript chỉ để tô màu cú pháp."
vocab:
  - { en: "syntax highlighting", vi: "tô màu cú pháp" }
  - { en: "at build time", vi: "lúc build (biên dịch)" }
  - { en: "token", vi: "token (đơn vị cú pháp)" }
  - { en: "copy button", vi: "nút sao chép" }
---

Shiki là bộ tô màu cú pháp mà Astro dùng sẵn: nó phân tích code bằng ngữ pháp TextMate (đúng loại VS Code dùng) và xuất ra HTML với mọi token đã được tô màu sẵn. Không có JavaScript nào chạy trên trình duyệt để tô màu cả.

## Một đoạn TypeScript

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

## Hai theme, một lần build

Blog dùng `catppuccin-latte` (sáng) và `catppuccin-mocha` (tối). Shiki nhúng cả hai bảng màu dưới dạng biến CSS, nên chuyển theme chỉ là đổi biến — không có gì phải kết xuất lại.

```css
.post-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}
```

## Nhãn ngôn ngữ và nút sao chép

Mỗi khối code đều hiển thị ngôn ngữ ở góc. Nút **Copy** dùng Clipboard API và chuyển thành *Copied ✓* trong một giây rưỡi rồi trở lại bình thường.

```bash
npm install
npm run dev     # runs on localhost:4321
npm run build   # outputs to dist/
```

## Diff cũng hoạt động

```diff
- const theme = 'light';
+ const theme = matchMedia('(prefers-color-scheme: dark)'.matches ? 'dark' : 'light';
```

## Sao không dùng bộ tô màu bằng JS?

- **Nhanh**: HTML đã được tô màu sẵn, trình duyệt chỉ việc vẽ ra.
- **Vững**: không phụ thuộc JS, tắt JS vẫn hiển thị đúng.
- **Thân thiện với SEO**: code nằm trong HTML như văn bản thường.

Đổi lại là build chậm hơn một chút và cần bundle Shiki ở phía server. Với một blog cá nhân, đó là cái đổi đáng giá.
