---
title: "Viết toán trong Markdown với KaTeX"
description: "Từ toán nội dòng đến khối hiển thị, môi trường căn lề và ma trận — tất cả kết xuất lúc build giúp trang nhẹ."
date: 2026-11-22
category: Guides
tags: [Math, Markdown]
lang: vi
translationKey: math-in-markdown
tldrEn: "With remark-math and rehype-katex, LaTeX expressions render to HTML at build time — no JavaScript math in the browser."
tldrVi: "Với remark-math và rehype-katex, biểu thức LaTeX được kết xuất thành HTML lúc build — trình duyệt không cần JavaScript để hiển thị toán."
vocab:
  - { en: "inline math", vi: "toán nội dòng" }
  - { en: "display block", vi: "khối hiển thị" }
  - { en: "aligned environment", vi: "môi trường căn lề" }
  - { en: "render at build time", vi: "kết xuất lúc build" }
---

Markdown thuần không hiểu toán. Bật các plugin `remark-math` và `rehype-katex` là mọi biểu thức LaTeX nằm giữa dấu `$` được KaTeX kết xuất thành HTML ngay lúc build — không cần JavaScript trên trình duyệt.

## Toán nội dòng

Đặt một biểu thức giữa hai dấu `$` để nó nằm cùng dòng với chữ: Pythagore $a^2 + b^2 = c^2$, hay đồng nhất thức Euler $e^{i\pi} + 1 = 0$.

## Khối hiển thị

Dùng `$$...$$` khi công thức xứng đáng có dòng riêng ở giữa trang:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Đó là nghiệm quen thuộc của phương trình bậc hai $ax^2 + bx + c = 0$.

## Nhiều dòng với aligned

Để xếp nhiều hàng thẳng theo dấu `=`, dùng môi trường `aligned`:

$$
\begin{aligned}
e^{i\pi} + 1 &= 0 \\
\int_0^1 x^2 \, dx &= \frac{1}{3} \\
\sum_{n=1}^{\infty} \frac{1}{n^2} &= \frac{\pi^2}{6}
\end{aligned}
$$

## Ma trận

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad \det(A) = 1\cdot4 - 2\cdot3 = -2
$$

## Giới hạn và đạo hàm

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \frac{\partial f}{\partial t} = \nabla^2 f
$$

## Vài lưu ý

- KaTeX chỉ hỗ trợ một tập con của LaTeX. Các lệnh lạ (ví dụ `\begin{tikzpicture}`) sẽ không chạy — hãy dùng macro hoặc ảnh thay thế.
- Dấu đô la nguyên văn trong chữ thường (ví dụ giá tiền) nên được thoát thành `\$`.
- Toán thừa hưởng màu chữ, nên hiển thị đúng trong cả theme sáng lẫn tối.
- Công thức dài cuộn ngang thay vì tràn ra ngoài bài viết.
