---
title: "Vẽ sơ đồ với Mermaid"
description: "Lưu đồ, sơ đồ trình tự, trạng thái và sơ đồ tròn — viết bằng chữ, hiển thị thành hình ngay trên trình duyệt."
date: 2026-12-05
category: Guides
tags: [Mermaid, Markdown]
lang: vi
translationKey: diagrams-with-mermaid
tldrEn: "Mermaid turns text descriptions into diagrams rendered in the browser — flowcharts, sequences, states and pies from plain code blocks."
tldrVi: "Mermaid biến mô tả bằng chữ thành sơ đồ hiển thị trên trình duyệt — lưu đồ, trình tự, trạng thái và biểu đồ tròn từ các khối code thuần."
vocab:
  - { en: "flowchart", vi: "lưu đồ" }
  - { en: "sequence diagram", vi: "sơ đồ trình tự" }
  - { en: "state diagram", vi: "sơ đồ trạng thái" }
  - { en: "render", vi: "hiển thị / kết xuất" }
---

Mermaid biến một khối code thành một sơ đồ: bạn gõ mô tả, nó vẽ thành hình. Hoàn hảo cho các bài kỹ thuật, nơi một hình ảnh thắng ba đoạn văn.

## Lưu đồ

Một quy trình đơn giản có nhánh:

```mermaid
graph TD
  A[Write Markdown] --> B{Has diagrams?}
  B -->|Yes| C[Render Mermaid]
  B -->|No| D[Just KaTeX and Shiki]
  C --> E[Build static HTML]
  D --> E
  E --> F[Deploy to GitHub Pages]
```

## Sơ đồ trình tự

Ai gọi ai, và theo thứ tự nào:

```mermaid
sequenceDiagram
  participant B as Blogger
  participant A as Astro
  participant P as Browser
  B->>A: git push
  A->>A: build static HTML
  A-->>P: send the page
  P->>P: render math + code
  P->>P: mermaid.run() if needed
```

## Sơ đồ trạng thái

Vòng đời của một bài viết:

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Review: save
  Review --> Draft: edit
  Review --> Published: publish
  Published --> [*]
```

## Biểu đồ tròn

Chỉ để cho vui:

```mermaid
pie title Time spent blogging
  "Writing" : 40
  "Fixing CSS" : 35
  "Debugging the build" : 20
  "Drinking tea" : 5
```

## Vài mẹo nhỏ

- Sơ đồ được hiển thị trên trình duyệt (client-side), nên bundle Mermaid chỉ tải khi một trang thực sự có sơ đồ.
- Nếu gặp lỗi cú pháp, hãy thử bọc nhãn có khoảng trắng trong ngoặc vuông hoặc dấu ngoặc kép: `A["A label"]`.
- Chuyển sáng/tối sẽ hiển thị lại sơ đồ với theme tương ứng.
- Giữ sơ đồ nhỏ và ít nhánh — Mermaid trông đẹp nhất khi bạn không cố nhét toàn bộ kiến trúc microservice vào một bức hình.
