---
title: "A Letter to My Sixteen-Year-Old Self: If Only Linear Algebra Had Been Taught This Way — Part 4: The Inverse Matrix"
description: "What replaces division for matrices: the inverse, the 2×2 determinant as area scaling, which real-number laws break, and matrix polynomials."
date: 2026-09-28
category: "Linear Algebra"
tags: ["Linear Algebra"]
draft: false
tldr: "The inverse undoes matrix multiplication: A-inverse times A equals the identity. A 2x2 matrix has an inverse exactly when its determinant is nonzero."
---

[Last time](/posts/matrices-and-matrix-operations/#what-dividing-by-a-matrix-means), we left off with a question. With matrices, we had addition, subtraction, and multiplication, yet division was still missing.

For real numbers there is no issue, because every $a\neq0$ has a reciprocal.

For two square matrices of the same size, it is harder. [Last time](/posts/matrices-and-matrix-operations/#matrix-multiplication) we saw that $AB$ and $BA$ both exist yet may differ, so the question "divide $A$ by $B$" has no clear meaning.

So this time we try a different approach. Instead of asking how to divide, we look for something that can **undo** multiplication.

## The identity matrix

If we want a matrix that leaves any matrix unchanged under multiplication, we can try placing $1$ on the main diagonal and $0$ everywhere else. An $n\times n$ matrix like this is called the **identity matrix**, denoted $I_n$.

$$
I_2=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right],\qquad
I_3=\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right].
$$

Multiply it on the left or on the right of a matrix of matching size, and we get back that exact matrix. For instance, take $A=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]$:

$$
I_2A=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A,
$$

$$
AI_3=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]\left[ \begin{array}{rrr} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{array} \right]=\left[ \begin{array}{rrr} 1 & 2 & 4\\ 2 & 6 & 0 \end{array} \right]=A.
$$

The reason lies right in [the row–column rule from last time](/posts/matrices-and-matrix-operations/#matrix-multiplication). Suppose $A$ has $n$ rows. The entry in row $i$, column $j$ of $I_nA$ is row $i$ of $I_n$ times column $j$ of $A$, namely

$$
(I_nA)_{ij}=\sum_{k=1}^{n}(I_n)_{ik}\,a_{kj}.
$$

In row $i$ of $I_n$, we have $(I_n)_{ii}=1$ while $(I_n)_{ik}=0$ for every $k\neq i$. So every term in the sum with $k\neq i$ vanishes, leaving only the $k=i$ term, which equals $1\cdot a_{ij}=a_{ij}$. Hence $(I_nA)_{ij}=a_{ij}$ for all $i$ and $j$; that is, $I_nA=A$. Similarly, whenever $A$ has $n$ columns, the exact same argument shows $AI_n=A$, since column $j$ of $I_n$ also contains a single $1$, at position $j$.

The identity matrix is also unique. Suppose $J$ is an $n\times n$ matrix that also leaves every matrix unchanged when multiplied on the left, that is, $JA=A$ for every $n\times n$ matrix $A$. We determine each entry of $J$.

First the diagonal entries. Let $A$ be the matrix with the number $1$ at position $(i,i)$ and $0$ everywhere else. Entry $(i,i)$ of $JA$ is

$$
(JA)_{ii}=\sum_{k=1}^{n}j_{ik}a_{ki}=j_{ii}\cdot 1=j_{ii},
$$

because in $A$, only $a_{ii}=1$ while every $a_{ki}$ with $k\neq i$ equals $0$. And since $JA=A$, that entry must equal $1$. So $j_{ii}=1$.

Then the off-diagonal entries. Let $A$ be the matrix with the number $1$ at position $(j,j)$, $0$ everywhere else, and consider entry $(i,j)$ with $i\neq j$. That entry of $JA$ is

$$
(JA)_{ij}=\sum_{k=1}^{n}j_{ik}a_{kj}=j_{ij}\cdot 1=j_{ij},
$$

because in $A$ only $a_{jj}=1$ (with all other entries equal to $0$). Meanwhile, entry $(i,j)$ of $A$ itself equals $0$, since $A$ is nonzero only at entry $(j,j)$ and $i\neq j$. Since $JA=A$, we get $j_{ij}=0$.

So $j_{ii}=1$ for every $i$, and $j_{ij}=0$ for every $i\neq j$. Those are exactly the entries of $I_n$, so $J=I_n$. When the size $n$ is clear from context, we often drop the subscript and write simply $I$.

Since $I_n$ plays the role of $1$ for $n\times n$ matrices, we adopt the convention $A^0=I_n$ for every $n\times n$ square matrix $A$, matching the rule $a^0=1$ for nonzero real numbers (and the convention used in polynomials).

## The inverse matrix

**Definition 1.** If $A$ is a square matrix and there exists a matrix $B$ of the same size such that

$$
AB=BA=I, \tag{1}
$$

then $A$ is called an **invertible matrix**, and $B$ is an **inverse** of $A$.

Swap the roles of the two matrices and condition (1) stays the same: $BA=AB=I$. So $A$ is also an inverse of $B$, and we call them inverses of each other.

If $A$ is invertible, then its inverse is unique, and we denote it by $A^{-1}$.

**Theorem 1.** If $B$ and $C$ are both inverses of $A$, then $B=C$.

*Proof.* Since $BA=I$, multiply both sides on the right by $C$.

$$
(BA)C=IC.
$$

Regrouping by the associative law ([proved in a later section](#the-laws-that-survive-and-four-that-do-not)), the left side becomes $B(AC)=BI=B$, while the right side is $C$. So $B=C$. $\square$

Because the inverse is unique, we do not have to worry about which inverse we are using, and we write concisely

$$
AA^{-1}=A^{-1}A=I. \tag{2}
$$

> Warning. The notation $A^{-1}$ does not mean $\frac1A$. Dividing by a matrix is not a defined operation anywhere in linear algebra. This notation is simply shorthand for the matrix satisfying (2), and nothing more.

**Example 1.** With

$$
A=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right],
$$

we compute

$$
AB=\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I,
$$

$$
BA=\left[ \begin{array}{rr} 3 & 5\\ 1 & 2 \end{array} \right]\left[ \begin{array}{rr} 2 & -5\\ -1 & 3 \end{array} \right]=\left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I.
$$

So these two matrices are inverses of each other.

## Which matrices have no inverse

Not every square matrix has a matrix $B$ satisfying (1). Consider

$$
A=\left[ \begin{array}{rrr} 1 & 4 & 0\\ 2 & 5 & 0\\ 3 & 6 & 0 \end{array} \right].
$$

The third column of $A$ is all zeros. Call $\mathbf{c}_1,\mathbf{c}_2,\mathbf{0}$ the three columns of $A$. For every $3\times3$ matrix $B$, [formula (4) from the previous part](/posts/matrices-and-matrix-operations/#three-views-of-the-same-product) gives

$$
BA=B[\,\mathbf{c}_1\ \mathbf{c}_2\ \mathbf{0}\,]=[\,B\mathbf{c}_1\ B\mathbf{c}_2\ \mathbf{0}\,].
$$

The third column of $BA$ is the zero vector, so $BA\neq I$. There is no $B$ satisfying (1).

Such a matrix is called a **singular matrix**.

The argument above used only [the column-wise product formula from the previous part](/posts/matrices-and-matrix-operations/#three-views-of-the-same-product), nothing new. In fact, it works whenever $A$ has a column of all zeros: if column $j$ of $A$ is $\mathbf{0}$, then column $j$ of $BA$ is $B\mathbf{0}=\mathbf{0}$, so $BA\neq I$. By [the row-wise product view from the previous part](/posts/matrices-and-matrix-operations/#three-views-of-the-same-product), if instead row $i$ of $A$ is all zeros, then row $i$ of $AB$ is also all zeros, so $AB\neq I$. Therefore, a square matrix with a row or a column of all zeros is always singular.

## $2\times2$ matrices and the determinant

Consider

$$
A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right].
$$

Instead of accepting a ready-made formula, we derive it ourselves. By (1), we need a matrix $X$ such that $AX=I$, that is,

$$
\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]\left[ \begin{array}{cc} x_{11} & x_{12}\\ x_{21} & x_{22} \end{array} \right]=\left[ \begin{array}{cc} 1 & 0\\ 0 & 1 \end{array} \right].
$$

Multiplying out, we get four equations. They split into two systems of two unknowns, each system giving one column of $X$.

The first system corresponds to the first column.

$$
\begin{cases} ax_{11}+bx_{21}=1\\ cx_{11}+dx_{21}=0. \end{cases}
$$

Multiply the first equation by $d$, the second by $b$, then subtract.

$$
(ad-bc)x_{11}=d.
$$

Similarly, multiply the first equation by $c$, the second by $a$, then subtract in the reverse direction.

$$
(ad-bc)x_{21}=-c.
$$

For the second system, corresponding to the second column, doing exactly the same gives

$$
(ad-bc)x_{12}=-b,\qquad (ad-bc)x_{22}=a.
$$

So if $ad-bc\neq0$, then

$$
X=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]. \tag{3}
$$

The four equations just solved say that all four entries of $AX-I$ equal $0$, so the matrix $X$ in (3) satisfies $AX=I$. To meet Definition 1, we also check $XA=I$ directly:

$$
\begin{aligned}
XA &= \frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]\\[0.5em]
&= \frac{1}{ad-bc}\left[ \begin{array}{cc} ad-bc & bd-bd\\ -ca+ca & ad-bc \end{array} \right]\\[0.5em]
&= \left[ \begin{array}{rr} 1 & 0\\ 0 & 1 \end{array} \right]=I.
\end{aligned}
$$

Both $AX=I$ and $XA=I$ hold, so by Definition 1, $X$ is indeed the inverse of $A$.

Conversely, suppose $ad-bc=0$. If at least one of $a,b,c,d$ is nonzero, then at least one of the four derived equations $(ad-bc)x_{11}=d$, $(ad-bc)x_{21}=-c$, $(ad-bc)x_{12}=-b$, $(ad-bc)x_{22}=a$ has $0$ on the left and a nonzero number on the right, so $AX=I$ has no solution. And if $a=b=c=d=0$, then $A$ is the zero matrix, so $AX=0\neq I$ for every $X$. In every case with $ad-bc=0$, $A$ has no inverse. The next section will show geometrically that such a matrix collapses the plane onto a line, or down to a single point if $A=0$.

The expression $ad-bc$ appears in all four equations, so we give it a name.

**Definition 2.** For $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, we call

$$
\det(A)=ad-bc \tag{4}
$$

the **determinant** of $A$. For an $n\times n$ square matrix, the determinant will be defined in general later; for size two, (4) is everything.

The derivation above gives the conclusion immediately. A $2\times2$ matrix $A$ is invertible if and only if $\det(A)\neq0$, and in that case (3) is the inverse formula.

**Example 2.** (a) With $A=\left[ \begin{array}{rr} 6 & 1\\ 5 & 2 \end{array} \right]$ we have $\det(A)=6\cdot2-1\cdot5=7\neq0$, so

$$
A^{-1}=\frac17\left[ \begin{array}{rr} 2 & -1\\ -5 & 6 \end{array} \right]
=\left[ \begin{array}{rr} \frac27 & -\frac17\\ -\frac57 & \frac67 \end{array} \right].
$$

(b) With $A=\left[ \begin{array}{rr} -1 & 2\\ 3 & -6 \end{array} \right]$ we have $\det(A)=(-1)(-6)-2\cdot3=0$, so $A$ is singular.

## The determinant measures area

The derivation above gave us a formula, and [at the end of the previous part](/posts/matrices-and-matrix-operations/#trace) we already saw the expression $ad-bc$ appear without explanation. To understand why that combination shows up, and what $\det(A)=0$ means geometrically, let us view $A$ as a transformation of the plane and ask: by what factor does it change area?

With $A=\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]$, the two columns of $A$ are $(a,c)^T$ and $(b,d)^T$. By the [column-wise view of matrix–vector multiplication from the previous part](/posts/matrices-and-matrix-operations/#each-column-of-the-product-is-assembled-from-the-columns-of-the-first-matrix), this matrix sends the vector $(x,y)^T$ to $(ax+by,\;cx+dy)^T$, namely

$$
x(a,c)^T+y(b,d)^T.
$$

In particular, $(1,0)^T$ goes to $(a,c)^T$ and $(0,1)^T$ goes to $(b,d)^T$, so the unit square in the first quadrant is transformed into the parallelogram with sides $(a,c)^T$ and $(b,d)^T$.

That parallelogram has area $|ad-bc|$. Taking $(a,c)^T$ as the base (with length $\sqrt{a^2+c^2}$ when nonzero), the height is the component of $(b,d)^T$ perpendicular to $(a,c)^T$, which equals $|ad-bc|/\sqrt{a^2+c^2}$ (the distance from $(b,d)^T$ to the line $cx-ay=0$ along the base; in the special case $c=0$, the base lies on the $Ox$ axis and the height is simply $|d|$ along the $Oy$ axis). Multiplying base by height gives $\sqrt{a^2+c^2}\cdot\frac{|ad-bc|}{\sqrt{a^2+c^2}}=|ad-bc|$ (and when $(a,c)^T=(0,0)^T$, both the area and $|ad-bc|$ are $0$).

![The determinant measures area](/images/inverse-matrix/determinant-area.svg)

With $A=\left[ \begin{array}{rr} 2 & 1\\ 0 & 1 \end{array} \right]$ we have $\det(A)=2$. The parallelogram has sides $(2,0)^T$ and $(1,1)^T$, with area twice that of the unit square.

With $A=\left[ \begin{array}{rr} 1 & 1\\ 1 & 1 \end{array} \right]$ we have $\det(A)=0$, because the two columns are equal. The two sides point in the same direction, so the parallelogram flattens into a line segment, with area $0$.

Thus $\det(A)=0$ has a very concrete meaning, not just an algebraic condition. Such a matrix cannot preserve two dimensions: it collapses the entire plane onto a single line (or, when $A=0$, onto the single point $(0,0)^T$). In the example above, $(x,y)^T$ is sent to $(x+y)(1,1)^T$, so every point along the line $x+y=k$ lands at the exact same point $k(1,1)^T$. Infinitely many distinct points collapse to the same place, and positional information is lost.

It also explains why $\det(A)\neq0$ goes together with $A$ being invertible. When a matrix does not flatten the plane, no distinct inputs collide, so enough information remains to recover every original point and a matrix undoing it can be found.

## Solving systems using the inverse

Consider the two-unknown system

$$
\begin{cases} ax+by=u\\ cx+dy=v, \end{cases}
$$

and suppose $\det(A)=ad-bc\neq0$, so $A$ is invertible. Rewrite the system as $A\mathbf{x}=\mathbf{b}$ with $\mathbf{x}=\left( \begin{array}{c} x\\ y \end{array} \right)$ and $\mathbf{b}=\left( \begin{array}{c} u\\ v \end{array} \right)$, and multiply both sides on the left by $A^{-1}$.

$$
A^{-1}A\mathbf{x}=A^{-1}\mathbf{b},
$$

so $I\mathbf{x}=A^{-1}\mathbf{b}$; that is, $\mathbf{x}=A^{-1}\mathbf{b}$. Substituting (3) gives

$$
\left( \begin{array}{c} x\\ y \end{array} \right)
=\frac{1}{ad-bc}\left[ \begin{array}{rr} d & -b\\ -c & a \end{array} \right]\left( \begin{array}{c} u\\ v \end{array} \right),
$$

or explicitly

$$
x=\frac{du-bv}{ad-bc},\qquad y=\frac{av-cu}{ad-bc}. \tag{5}
$$

We already have [Gauss–Jordan elimination from two parts ago](/posts/gauss-jordan-elimination/#the-ordered-elimination-procedure); do we need to add this method?

For a two-unknown system with concrete numerical coefficients, no: elimination is faster and avoids computing $A^{-1}$ first (only dividing by a pivot when normalizing to $1$, rather than carrying the determinant denominator from the outset). The inverse pays off when the coefficients are letters, as in (5). Running elimination on symbolic coefficients means tracking combinations of $a,b,c,d$ and fractions through every step, which is very error-prone, whereas (5) gives the answer directly.

The greater advantage lies elsewhere. When an $n$-unknown square system has an invertible coefficient matrix $A$, solving $A\mathbf{x}=\mathbf{b}$ reduces to a single multiplication: $\mathbf{x}=A^{-1}\mathbf{b}$. If we need to solve the system for many different right-hand sides $\mathbf{b}$ sharing the same coefficient matrix $A$, that same matrix $A^{-1}$ turns every right-hand side into its solution without repeating elimination from scratch.

## Inverse of a product

Suppose $A$ and $B$ are both invertible. Then the product $AB$ is also invertible, and its inverse is $B^{-1}A^{-1}$.

**Theorem 2.** If $A$ and $B$ are two invertible square matrices of the same size, then $AB$ is invertible and

$$
(AB)^{-1}=B^{-1}A^{-1}. \tag{6}
$$

*Proof.* Just multiply and check in both directions.

$$
(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I.
$$

In the other direction, $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}IB=B^{-1}B=I$. So (6) holds. $\square$

The order has been reversed, just like [the transpose formula from the previous part](/posts/matrices-and-matrix-operations/#the-transpose-matrix). Two invertible matrices in general do not commute, so the order in (6) cannot be swapped.

**Example 3.** With

$$
A=\left[ \begin{array}{rr} 1 & 2\\ 1 & 3 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 3 & 2\\ 2 & 2 \end{array} \right],
$$

we have

$$
\begin{gathered}
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\\[0.6em]
(AB)^{-1}=\frac12\left[ \begin{array}{rr} 8 & -6\\ -9 & 7 \end{array} \right]=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right].
\end{gathered}
$$

On the other hand, $\det(A)=1$ and $\det(B)=2$, so

$$
A^{-1}=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right],\qquad
B^{-1}=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right].
$$

Multiply in the exact order of (6).

$$
B^{-1}A^{-1}
=\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]
=\left[ \begin{array}{rr} 4 & -3\\ -\frac92 & \frac72 \end{array} \right],
$$

exactly $(AB)^{-1}$.

Multiplying in the reverse order gives a different matrix.

$$
A^{-1}B^{-1}
=\left[ \begin{array}{rr} 3 & -2\\ -1 & 1 \end{array} \right]\left[ \begin{array}{rr} 1 & -1\\ -1 & \frac32 \end{array} \right]
=\left[ \begin{array}{rr} 5 & -6\\ -2 & \frac52 \end{array} \right]\neq (AB)^{-1}.
$$

**Theorem 3.** If $A$ and $B$ are square matrices of the same size and $AB$ is singular, then at least one of $A$ or $B$ is singular.

*Proof.* By contradiction. If both $A$ and $B$ were invertible, then by Theorem 2, $AB$ would be invertible, contradicting the hypothesis that $AB$ is singular. $\square$

In other words, multiplying two invertible matrices never yields a singular matrix. If the product is singular, then at least one factor must be singular.

## The laws that survive, and four that do not

[In the previous part](/posts/matrices-and-matrix-operations/#adding-and-subtracting-matrices-and-multiplying-a-matrix-by-a-number), matrix addition and scalar multiplication acted entry by entry, while each entry of a matrix product is a sum of products. Because of that, the laws of arithmetic that depend only on regrouping sums and distributing products **without changing the order of matrix factors** still carry over to matrices.

Textbooks list more than two dozen such laws. They follow the same entry-wise mechanism, so checking a representative case shows how they work. Suppose $A$ has size $m\times r$ and $B,C$ have size $r\times n$. Then

$$
\begin{aligned}
(A(B+C))_{ij} &= \sum_{k=1}^{r}a_{ik}(b_{kj}+c_{kj})\\
              &= \sum_{k=1}^{r}\bigl(a_{ik}b_{kj}+a_{ik}c_{kj}\bigr)\\
              &= (AB)_{ij}+(AC)_{ij},
\end{aligned}
$$

so $A(B+C)=AB+AC$. For the addition, scalar-multiplication, and distributivity laws below—assuming the matrices have compatible sizes so that every sum and product is defined, and $a,b$ are real numbers—the proof works in the same entry-wise or single-sum way:

$$
\begin{gathered}
A+B=B+A,\qquad A+(B+C)=(A+B)+C,\\
(B+C)A=BA+CA,\\
a(B+C)=aB+aC,\qquad (a+b)C=aC+bC,\\
a(bC)=(ab)C,\qquad a(BC)=(aB)C=B(aC).
\end{gathered}
$$

Associativity of matrix multiplication, $A(BC)=(AB)C$, uses the same idea across a double sum. Let $A$ be $m\times r$, $B$ be $r\times p$, and $C$ be $p\times n$. Comparing entry $(i,j)$ on both sides gives

$$
\begin{aligned}
((AB)C)_{ij} &= \sum_{\ell=1}^{p}(AB)_{i\ell}\,c_{\ell j}\\
             &= \sum_{\ell=1}^{p}\left(\sum_{k=1}^{r}a_{ik}b_{k\ell}\right)c_{\ell j}\\
             &= \sum_{\ell=1}^{p}\sum_{k=1}^{r}a_{ik}b_{k\ell}c_{\ell j},
\end{aligned}
$$

$$
\begin{aligned}
(A(BC))_{ij} &= \sum_{k=1}^{r}a_{ik}\,(BC)_{kj}\\
             &= \sum_{k=1}^{r}a_{ik}\left(\sum_{\ell=1}^{p}b_{k\ell}c_{\ell j}\right)\\
             &= \sum_{k=1}^{r}\sum_{\ell=1}^{p}a_{ik}b_{k\ell}c_{\ell j}.
\end{aligned}
$$

Both expressions add the exact same terms $a_{ik}b_{k\ell}c_{\ell j}$ over $1\le k\le r$ and $1\le \ell\le p$, differing only in summation order. Hence $(AB)C=A(BC)$, completing the proof needed in Theorem 1.

There are four laws that no longer hold, each failing in its own way.

**Multiplication does not commute.** [The previous part](/posts/matrices-and-matrix-operations/#matrix-multiplication) already showed this with two concrete matrices.

**The cancellation rule fails.** For real numbers, $ab=ac$ and $a\neq0$ imply $b=c$. For matrices it does not.

$$
A=\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right],\qquad
B=\left[ \begin{array}{rr} 1 & 0\\ 3 & 4 \end{array} \right],\qquad
C=\left[ \begin{array}{rr} 2 & 0\\ 3 & 4 \end{array} \right].
$$

We have

$$
AB=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],\qquad
AC=\left[ \begin{array}{rr} 3 & 4\\ 6 & 8 \end{array} \right],
$$

while $B\neq C$. If we cancelled $A$ on both sides, we would reach a false conclusion.

> Why does cancellation fail? For real numbers, $a\neq0$ suffices because a single nonzero number always has a reciprocal, so multiplying two different numbers by $a$ cannot make them equal. For matrices, $A\neq0$ does not suffice. The matrix $A$ above is nonzero, yet it sends two different matrices $B$ and $C$ to the exact same product.
>
> So for a cancellation law to hold for matrices, we need something much stronger than "nonzero": invertibility (so we can multiply both sides on the left by $A^{-1}$).

**Product zero with both factors nonzero.** For real numbers, $ab=0$ implies $a=0$ or $b=0$. For matrices, the two factors below are both nonzero yet the product equals zero.

$$
\left[ \begin{array}{rr} 0 & 1\\ 0 & 2 \end{array} \right]\left[ \begin{array}{rr} 3 & 7\\ 0 & 0 \end{array} \right]=\left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
$$

Both columns of the right-hand matrix are multiples of $(1,0)^T$, while the first column of the left-hand matrix is $\mathbf{0}=(0,0)^T$. By the column-wise product formula, each column of the product is a multiple of that zero first column, so the whole product is the zero matrix. Theorem 3 tells us this situation is unavoidable: the zero matrix is singular, so at least one factor must be singular (here, in fact, *both* factors are singular—the left matrix has a zero column and the right matrix has a zero row).

**Square of a sum.** For real numbers, $(a+b)^2=a^2+2ab+b^2$, because $ab=ba$. For matrices we can only write

$$
(A+B)^2=A^2+AB+BA+B^2,
$$

and it reduces to $A^2+2AB+B^2$ only when $AB=BA$.

With the two matrices $A$ and $B$ from Example 3, we compute

$$
\begin{gathered}
A^2=\left[ \begin{array}{rr} 3 & 8\\ 4 & 11 \end{array} \right],\qquad
B^2=\left[ \begin{array}{rr} 13 & 10\\ 10 & 8 \end{array} \right],\\[0.6em]
AB=\left[ \begin{array}{rr} 7 & 6\\ 9 & 8 \end{array} \right],\qquad
BA=\left[ \begin{array}{rr} 5 & 12\\ 4 & 10 \end{array} \right].
\end{gathered}
$$

Hence

$$
(A+B)^2=\left[ \begin{array}{rr} 28 & 36\\ 27 & 37 \end{array} \right],\qquad
A^2+2AB+B^2=\left[ \begin{array}{rr} 30 & 30\\ 32 & 35 \end{array} \right].
$$

These two matrices are not equal.

## Powers and matrix polynomials

For an $n\times n$ square matrix $A$, we define the non-negative powers for integers $k\ge 1$ in the familiar way:

$$
\begin{gathered}
A^0=I_n,\qquad A^1=A,\qquad A^2=AA,\\[0.4em]
A^k=\underbrace{AA\cdots A}_{k\text{ matrices}}.
\end{gathered}
$$

And if $A$ is invertible, then for any integer $k\ge 1$ the negative powers are

$$
A^{-2}=A^{-1}A^{-1},\qquad A^{-k}=\left(A^{-1}\right)^k.
$$

For integers $r,s\ge 0$ (and for all integers $r,s\in\mathbb{Z}$ when $A$ is invertible), the familiar power laws still hold:

$$
A^{r}A^{s}=A^{r+s},\qquad (A^{r})^{s}=A^{rs}. \tag{7}
$$

Why? Every non-negative power of $A$ is just repeated multiplication of the same matrix $A$, so order is never an issue: for $r,s\ge 1$, $A^rA^s=AA\cdots A\,AA\cdots A$ regroups by associativity into $r+s$ factors of $A$ (and if $r=0$ or $s=0$, $A^0=I_n$ leaves the other factor unchanged). When $A$ is invertible and an exponent is negative, adjacent factors $AA^{-1}=I_n$ or $A^{-1}A=I_n$ cancel, and using $(A^{-1})^{-1}=A$ together with $(A^k)^{-1}=(A^{-1})^k$ extends both laws to all integers $r,s\in\mathbb{Z}$.

For any polynomials $p$ and $q$, we have $p(A)q(A)=q(A)p(A)$. To understand why, we first need the definition of a matrix polynomial.

With $A$ square and

$$
p(x)=a_0+a_1x+a_2x^2+\cdots+a_mx^m,
$$

we set

$$
p(A)=a_0I+a_1A+a_2A^2+\cdots+a_mA^m. \tag{8}
$$

The constant $a_0$ is replaced by the matrix $a_0I$, because adding a number to a matrix has not been defined. This writing also matches the convention $A^0=I$ for the degree-zero term.

Because all powers of $A$ commute with one another ($A^rA^s=A^{r+s}=A^{s+r}=A^sA^r$) and scalars factor out of products, expanding $p(A)q(A)$ and $q(A)p(A)$ yields the exact same sum of terms. Among polynomials in a single matrix $A$, commutativity is restored—something two arbitrary matrices do not share.

**Example 4.** With $p(x)=x^2-2x-3$ and

$$
A=\left[ \begin{array}{rr} -1 & 2\\ 0 & 3 \end{array} \right],
$$

we have

$$
\begin{aligned}
A^2 &= \left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right],\\[0.6em]
A^2-2A-3I
&= \left[ \begin{array}{rr} 1 & 4\\ 0 & 9 \end{array} \right]-\left[ \begin{array}{rr} -2 & 4\\ 0 & 6 \end{array} \right]-\left[ \begin{array}{rr} 3 & 0\\ 0 & 3 \end{array} \right]\\[0.5em]
&= \left[ \begin{array}{rr} 0 & 0\\ 0 & 0 \end{array} \right].
\end{aligned}
$$

So $p(A)$ equals the zero matrix! Notice the contrast with real numbers: the scalar polynomial $p(x)=x^2-2x-3=(x-3)(x+1)$ vanishes at only two numbers, $x=3$ and $x=-1$. For matrices, $p(A)=(A-3I)(A+I)=0$ can hold even when neither $A-3I$ nor $A+I$ is the zero matrix (a direct consequence of nonzero factors having a zero product, as we saw in the previous section). In fact, replacing the upper-right entry $2$ in $A$ with any real number $t$ still gives $p(A)=0$, so a degree-$2$ polynomial can have infinitely many matrix roots even though a scalar quadratic has at most two.

## Transpose and inverse

In [the transpose section of the previous part](/posts/matrices-and-matrix-operations/#the-transpose-matrix), we had $(AB)^T=B^TA^T$. Combining this with (2) gives one more identity.

**Theorem 4.** If $A$ is invertible, then $A^{T}$ is also invertible, and

$$
\left(A^{-1}\right)^{T}=\left(A^{T}\right)^{-1}. \tag{9}
$$

*Proof.* Transpose both sides of $A^{-1}A=I$, then use $(AB)^T=B^TA^T$.

$$
A^{T}\left(A^{-1}\right)^{T}=\left(A^{-1}A\right)^{T}=I^{T}=I.
$$

Similarly, $\left(A^{-1}\right)^{T}A^{T}=\left(AA^{-1}\right)^{T}=I^{T}=I$. So $\left(A^{T}\right)^{-1}=\left(A^{-1}\right)^{T}$. $\square$

For a $2\times2$ matrix, this can be checked directly:

$$
\left[ \begin{array}{cc} a & b\\ c & d \end{array} \right]^{T}
=\left[ \begin{array}{cc} a & c\\ b & d \end{array} \right].
$$

Both matrices have the same determinant $ad-bc$, and applying formula (3) to $A^T$ simply swaps $-b$ and $-c$, which is the transpose of $A^{-1}$.

## Is a large matrix invertible?

We already have the definition of the inverse, the uniqueness theorem, and an explicit formula for $2\times2$ matrices.

But that formula works only for size two. What about a $10\times10$ matrix? At size two, checking $ad-bc\neq0$ and rearranging four entries gives us everything immediately. For a larger matrix, we need another way to tell whether it is invertible and to compute its inverse.

That way is actually already in our hands, waiting to be used. [In the previous part](/posts/matrices-and-matrix-operations/#systems-of-equations-in-matrix-form), we saw that row $i$ of $A\mathbf{x}$ is the left side of equation $i$ in the system $A\mathbf{x}=\mathbf{b}$. So reducing a system by [elementary row operations](/posts/systems-of-linear-equations/#the-augmented-matrix-and-row-operations) transforms the coefficient matrix $A$ itself.

When we bring $A$ to [reduced row echelon form](/posts/gauss-jordan-elimination/#what-matrix-form-are-we-aiming-for), does it turn into the identity matrix $I$? If it does, each elementary row operation along the way corresponds to a matrix multiplication, so the whole sequence of row operations combines into a single matrix multiplied on the left—and that combined matrix turns out to be $A^{-1}$.

Turning that idea into a proof requires showing how each individual row operation becomes a matrix multiplication, so that an entire sequence collapses into one product on the left. That step is reserved for [the next part](/posts/elementary-matrices/).
