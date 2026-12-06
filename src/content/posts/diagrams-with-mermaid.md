---
title: Drawing diagrams with Mermaid
description: Flowcharts, sequence, state and pie charts - written as text, rendered as pictures in the browser.
date: 2026-12-05
category: Guides
tags: [Mermaid, Markdown]
lang: en
translationKey: diagrams-with-mermaid
tldrEn: "Mermaid turns text descriptions into diagrams rendered in the browser — flowcharts, sequences, states and pies from plain code blocks."
tldrVi: "Mermaid biến mô tả bằng chữ thành sơ đồ hiển thị trên trình duyệt — lưu đồ, trình tự, trạng thái và biểu đồ tròn từ các khối code thuần."
vocab:
  - { en: "flowchart", vi: "lưu đồ" }
  - { en: "sequence diagram", vi: "sơ đồ trình tự" }
  - { en: "state diagram", vi: "sơ đồ trạng thái" }
  - { en: "render", vi: "hiển thị / kết xuất" }
---

Mermaid turns a code block into a diagram: you type a description, it draws the picture. Perfect for technical posts where one image beats three paragraphs.

## Flowchart

A simple process with a branch:

```mermaid
graph TD
  A[Write Markdown] --> B{Has diagrams?}
  B -->|Yes| C[Render Mermaid]
  B -->|No| D[Just KaTeX and Shiki]
  C --> E[Build static HTML]
  D --> E
  E --> F[Deploy to GitHub Pages]
```

## Sequence diagram

Who calls whom, and in what order:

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

## State diagram

The life of a post:

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Review: save
  Review --> Draft: edit
  Review --> Published: publish
  Published --> [*]
```

## Pie chart

Just for fun:

```mermaid
pie title Time spent blogging
  "Writing" : 40
  "Fixing CSS" : 35
  "Debugging the build" : 20
  "Drinking tea" : 5
```

## Small tips

- Diagrams render in the browser (client-side), so the Mermaid bundle only loads when a page actually has one.
- If you hit a syntax error, try wrapping labels with spaces in square brackets or quotes: `A["A label"]`.
- Switching light/dark re-renders the diagrams with the matching theme.
- Keep diagrams small and branches few - Mermaid looks best when you are not trying to fit an entire microservice architecture into one picture.
