---
title: Writing math in Markdown with KaTeX
description: From inline $...$ to $$...$$ blocks, aligned environments and matrices - all rendered at build time, so the page stays light.
date: 2026-11-22
category: Guides
tags: [Math, Markdown]
lang: en
translationKey: math-in-markdown
tldrEn: "With remark-math and rehype-katex, LaTeX expressions render to HTML at build time — no JavaScript math in the browser."
tldrVi: "Với remark-math và rehype-katex, biểu thức LaTeX được kết xuất thành HTML lúc build — trình duyệt không cần JavaScript để hiển thị toán."
vocab:
  - { en: "inline math", vi: "toán nội dòng" }
  - { en: "display block", vi: "khối hiển thị" }
  - { en: "aligned environment", vi: "môi trường căn lề" }
  - { en: "render at build time", vi: "kết xuất lúc build" }
---

Plain Markdown does not understand math. Enable the `remark-math` and `rehype-katex` plugins and every LaTeX expression between `$` signs is rendered to HTML by KaTeX at build time - no JavaScript in the browser.

## Inline math

Put an expression between two `$` signs so it sits in the same line as the text: Pythagoras $a^2 + b^2 = c^2$, or Euler's identity $e^{i\pi} + 1 = 0$.

## Display blocks

Use `$$...$$` when the formula deserves its own centered line:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

That is the familiar solution of the quadratic $ax^2 + bx + c = 0$.

## Multiple lines with aligned

To line up several rows on the `=` sign, use the `aligned` environment:

$$
\begin{aligned}
e^{i\pi} + 1 &= 0 \\
\int_0^1 x^2 \, dx &= \frac{1}{3} \\
\sum_{n=1}^{\infty} \frac{1}{n^2} &= \frac{\pi^2}{6}
\end{aligned}
$$

## Matrices

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad \det(A) = 1\cdot4 - 2\cdot3 = -2
$$

## Limits and derivatives

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \frac{\partial f}{\partial t} = \nabla^2 f
$$

## A few notes

- KaTeX supports a subset of LaTeX. Unusual commands (say `\begin{tikzpicture}`) will not work - use a macro or an image instead.
- A literal dollar sign in normal text (a price, for example) should be escaped as `\$`.
- Math inherits the text color, so it looks right in both light and dark themes.
- Long formulas scroll horizontally instead of overflowing the article.
